/**
 * Handlers específicos de productos
 * Lógica de negocio relacionada con la entidad Products
 */

const cds = require('@sap/cds');
const { SELECT, INSERT } = cds.ql;
const categoryHelper = require('../utils/ayudante-categoria');
const codeGenerator = require('../utils/generador-codigo');
const CONSTANTS = require('../config/constantes');

/**
 * Registra los handlers de productos en el servicio
 * @param {Object} srv - Servicio CAP
 */
function registerProductHandlers(srv) {
  const { Products, Categories, Stocks } = srv.entities;

  /**
   * Handler 'on CREATE': Captura creación desde composiciones y asigna categoría
   * Se ejecuta antes que 'before CREATE'
   */
  srv.on('CREATE', 'Products', async (req, next) => {
    console.log('Handler on CREATE Products ejecutado', {
      params: req.params,
      data: req.data
    });

    // Obtener categoría desde el contexto usando función centralizada
    const parentCategory = categoryHelper.getCategoryIdFromContext(req);

    if (parentCategory && !req.data.category_ID) {
      req.data.category_ID = parentCategory;
      console.log('Categoría asignada desde contexto', { categoryId: parentCategory });
    } else if (req.data.category_ID) {
      console.log('Categoría ya presente en request', { categoryId: req.data.category_ID });
    } else {
      console.warn('No se pudo determinar category_ID desde el contexto');
    }

    // Continuar con la creación normal (ejecutará también el handler 'before')
    return await next();
  });

  /**
   * Handler 'before CREATE': Valida y prepara datos antes de crear producto
   */
  srv.before('CREATE', 'Products', async (req) => {
    console.log('Handler before CREATE Products ejecutado');

    // Obtener categoría desde contexto (puede haber sido asignada en 'on CREATE')
    let parentCategory = categoryHelper.getCategoryIdFromContext(req);

    // Si no se encontró en contexto pero ya viene en data, usarla
    if (!parentCategory && req.data.category_ID) {
      parentCategory = req.data.category_ID;
    }

    // Asignar y validar categoría
    if (parentCategory) {
      try {
        categoryHelper.validateCategoryMatch(parentCategory, req.data.category_ID);
        req.data.category_ID = parentCategory;
        console.log('Categoría padre detectada y asignada', { categoryId: parentCategory });
      } catch (error) {
        return req.reject(400, error.message);
      }
    }

    // Validar que la categoría sea obligatoria
    if (!req.data.category_ID) {
      console.error('No se pudo determinar category_ID', {
        params: req.params,
        data: req.data
      });
      return req.reject(400, CONSTANTS.ERRORS.CATEGORY_REQUIRED);
    }

    // Establecer valores por defecto
    if (req.data.active === undefined || req.data.active === null) {
      req.data.active = CONSTANTS.PRODUCT.DEFAULT_ACTIVE;
    }

    if (!req.data.currency) {
      req.data.currency = CONSTANTS.PRODUCT.DEFAULT_CURRENCY;
    }

    // Generar código secuencial
    const tx = cds.transaction(req);
    req.data.code = await codeGenerator.generateProductCode(tx, Products);
    console.log('Código de producto generado', { code: req.data.code });
  });

  /**
   * Handler 'before UPDATE': Valida que no se cambie categoría desde contexto anidado
   */
  srv.before('UPDATE', 'Products', async (req) => {
    const parentCategoryId = categoryHelper.getCategoryIdFromContext(req);

    if (!parentCategoryId) return; // No hay contexto de categoría, permitir edición normal

    const productId = req.data.ID || (req.params && req.params.length > 1 ? req.params[1]?.ID : null);
    if (!productId) return;

    const tx = cds.transaction(req);
    const currentProduct = await tx.run(
      SELECT.one.from(Products).where({ ID: productId }).columns('category_ID')
    );

    // Validar que el producto pertenezca a la categoría del contexto
    if (currentProduct && currentProduct.category_ID !== parentCategoryId) {
      return req.reject(400, CONSTANTS.ERRORS.CATEGORY_EDIT_FORBIDDEN);
    }

    // Validar que no se intente cambiar la categoría
    if (req.data.category_ID && req.data.category_ID !== parentCategoryId) {
      return req.reject(400, CONSTANTS.ERRORS.CATEGORY_CHANGE_FORBIDDEN);
    }

    // Forzar que la categoría sea la misma que la categoría padre
    req.data.category_ID = parentCategoryId;
    console.log('Categoría forzada desde contexto de categoría', { categoryId: parentCategoryId });
  });

  /**
   * Handler 'after CREATE': Crea Stock en todas las tiendas para el nuevo producto
   * y publica automáticamente si fue creado en draft.
   */
  srv.after('CREATE', 'Products', async (req) => {
    const productId = req.data.ID;
    if (!productId) {
      console.log('No hay productId, saliendo del handler after CREATE');
      return;
    }

    const { Shops } = srv.entities;
    const tx = cds.tx(req);
    const shops = await tx.run(SELECT.from(Shops).columns('ID'));
    for (const shop of shops) {
      await tx.run(
        INSERT.into(Stocks).entries({
          product_ID: productId,
          shop_ID: shop.ID,
          quantity: 0,
          active: true
        })
      );
    }
    console.log('Stock creado en todas las tiendas para producto', { productId, tiendas: shops.length });

    // Importar draftHandler dinámicamente para evitar dependencia circular
    const draftHandler = require('./manejador-borrador');

    // Ejecutar después de que la transacción se complete
    setImmediate(async () => {
      const published = await draftHandler.publishProductFromDraft(productId);
      if (published) {
        console.log('Producto publicado automáticamente desde draft', { productId });
      }
    });
  });

  /**
   * Handler 'before READ Products': Filtro jerárquico para incluir descendientes
   */
  srv.before('READ', 'Products', async (req) => {
    const { SELECT } = req.query;
    if (!SELECT || !SELECT.where) return;

    const where = SELECT.where;
    let catIdx = -1;

    // Buscar filtro por category_ID
    for (let i = 0; i < where.length - 2; i++) {
      if (where[i].ref && where[i].ref[0] === 'category_ID' && where[i + 1] === '=') {
        catIdx = i;
        break;
      }
    }

    if (catIdx === -1) return; // No hay filtro por categoría

    // Obtener ID de categoría del filtro
    const valNode = where[catIdx + 2];
    const parentId = valNode.val || valNode;

    // Obtener todas las categorías para construir el árbol
    const allCats = await cds.transaction(req).run(
      SELECT.from(Categories).columns('ID', 'parent_ID')
    );

    // Función recursiva para obtener descendientes
    /**
     * @description Obtiene IDs de categorías descendientes para aplicar filtro jerárquico.
     * @param {string} pid ID de la categoría padre
     * @returns {string[]} Lista de IDs descendientes
     */
    const getDescendants = (pid) => {
      const children = allCats.filter(c => c.parent_ID === pid).map(c => c.ID);
      return children.reduce((acc, child) => 
        acc.concat(child, getDescendants(child)), []
      );
    };

    // Obtener IDs de descendientes y modificar el filtro
    const descendantIds = getDescendants(parentId);
    if (descendantIds.length > 0) {
      const allIds = [parentId, ...descendantIds];
      where[catIdx + 1] = 'in';
      where[catIdx + 2] = { list: allIds.map(id => ({ val: id })) };
      console.log('Filtro jerárquico aplicado', {
        parentId,
        descendantCount: descendantIds.length
      });
    }
  });

  /**
   * Handler 'before READ Products': Excluye totalStock del SELECT para evitar error SQL
   */
  srv.before('READ', 'Products', async (req) => {
    const query = req.query;
    if (!query || !query.SELECT) return;

    // Función recursiva para limpiar totalStock de las columnas
    const removeTotalStock = (cols) => {
      if (!cols) return cols;
      if (Array.isArray(cols)) {
        return cols.filter(col => {
          if (!col) return true;
          // Si es un objeto con ref
          if (col.ref) {
            const lastRef = Array.isArray(col.ref) ? col.ref[col.ref.length - 1] : col.ref;
            if (lastRef === 'totalStock') return false;
          }
          // Si es un objeto con as
          if (col.as === 'totalStock') return false;
          // Si es string
          if (typeof col === 'string' && col === 'totalStock') return false;
          // Si tiene columns anidados, limpiarlos también
          if (col.columns) {
            col.columns = removeTotalStock(col.columns);
          }
          return true;
        });
      }
      return cols;
    };

    // Limpiar totalStock de las columnas principales
    if (query.SELECT.columns) {
      query.SELECT.columns = removeTotalStock(query.SELECT.columns);
    }
    
    // Si no hay columnas después de filtrar, usar * (todas las columnas excepto totalStock)
    if (query.SELECT.columns && query.SELECT.columns.length === 0) {
      query.SELECT.columns = [{ ref: ['*'] }];
    }
  });

  /**
   * Handler 'after READ Products': Calcula stock total para cada producto
   */
  srv.after('READ', 'Products', async (products, req) => {
    if (!products || (Array.isArray(products) && products.length === 0)) {
      return products;
    }

    const productArray = Array.isArray(products) ? products : [products];
    const productIds = productArray.map(p => p.ID);

    if (productIds.length === 0) return products;

    // Obtener stock total por producto
    const tx = cds.transaction(req);
    const stockResults = await tx.run(
      SELECT.from(Stocks)
        .columns('product_ID', 'quantity')
        .where({ product_ID: { in: productIds } })
    );

    // Calcular stock total por producto
    const stockByProduct = {};
    stockResults.forEach(stock => {
      if (!stockByProduct[stock.product_ID]) {
        stockByProduct[stock.product_ID] = 0;
      }
      stockByProduct[stock.product_ID] += stock.quantity || 0;
    });

    // Agregar campo totalStock a cada producto
    productArray.forEach(product => {
      product.totalStock = stockByProduct[product.ID] || 0;
    });

    return Array.isArray(products) ? productArray : productArray[0];
  });
}

module.exports = {
  registerProductHandlers
};
