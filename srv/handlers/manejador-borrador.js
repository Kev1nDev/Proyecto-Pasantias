/**
 * Handlers para gestión de drafts
 * Centraliza lógica de publicación de productos desde draft
 */

const path = require('path');
const Database = require('better-sqlite3');
const CONSTANTS = require('../config/constantes');

const DB_PATH = path.join(__dirname, '..', '..', 'db', 'pasantias.db');

/**
 * Obtiene una conexión a la base de datos
 * @returns {Database} Instancia de better-sqlite3
 */
function getDatabase() {
  return new Database(DB_PATH);
}

/**
 * Cierra una conexión de base de datos de forma segura
 * @param {Database} db - Instancia de base de datos
 */
function closeDatabase(db) {
  if (db && typeof db.close === 'function') {
    try {
      db.close();
    } catch (error) {
      // Ignorar errores al cerrar
    }
  }
}

/**
 * Ejecuta una operación con la base de datos y cierra automáticamente
 * @param {Function} operation - Función que recibe la DB y retorna el resultado
 * @returns {*} Resultado de la operación
 */
function withDatabase(operation) {
  const db = getDatabase();
  try {
    return operation(db);
  } finally {
    closeDatabase(db);
  }
}

/**
 * Obtiene un producto desde la tabla de draft
 * @param {string} productId - ID del producto
 * @returns {Object|null} Producto en draft o null
 */
function getDraftProduct(productId) {
  return withDatabase((db) => {
    return db.prepare('SELECT * FROM MyService_Products_drafts WHERE ID = ?').get(productId);
  });
}

/**
 * Obtiene todos los productos en draft para una categoría
 * @param {string} categoryId - ID de la categoría
 * @returns {Array} Lista de productos en draft
 */
function getDraftProductsByCategory(categoryId) {
  return withDatabase((db) => {
    return db.prepare('SELECT * FROM MyService_Products_drafts WHERE category_ID = ?').all(categoryId);
  });
}

/**
 * Verifica si un producto existe en la tabla activa
 * @param {string} productId - ID del producto
 * @returns {boolean} true si existe, false si no
 */
function productExistsInActive(productId) {
  return withDatabase((db) => {
    const result = db.prepare('SELECT ID FROM my_pasantias_Products WHERE ID = ?').get(productId);
    return !!result;
  });
}

/**
 * Inserta un producto en la tabla activa
 * @param {Object} productData - Datos del producto
 * @returns {void}
 */
function insertProductToActive(productData) {
  return withDatabase((db) => {
    const insert = db.prepare(`
      INSERT INTO my_pasantias_Products 
      (ID, code, name, description, price, currency, imageUrl, category_ID, active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    insert.run(
      productData.ID,
      productData.code,
      productData.name,
      productData.description || null,
      productData.price,
      productData.currency || 'USD',
      productData.imageUrl || null,
      productData.category_ID,
      productData.active !== undefined && productData.active !== null 
        ? (productData.active ? 1 : 0) 
        : 1
    );
  });
}

/**
 * Elimina un producto de la tabla de draft
 * @param {string} productId - ID del producto
 * @returns {void}
 */
function deleteDraftProduct(productId) {
  return withDatabase((db) => {
    db.prepare('DELETE FROM MyService_Products_drafts WHERE ID = ?').run(productId);
  });
}

/**
 * Publica un producto desde draft a la tabla activa
 * @param {string} productId - ID del producto a publicar
 * @returns {Promise<boolean>} true si se publicó, false si no
 */
async function publishProductFromDraft(productId) {
  if (!productId) {
    console.warn('Intento de publicar producto sin ID');
    return false;
  }

  try {
    const draftProduct = getDraftProduct(productId);
    
    if (!draftProduct) {
      console.log(`Producto ${productId} no está en draft`);
      return false;
    }

    // Validar que el producto tenga categoría asignada
    if (!draftProduct.category_ID) {
      console.error(`ERROR: ${CONSTANTS.ERRORS.PRODUCT_NO_CATEGORY}`, {
        productId,
        code: draftProduct.code
      });
      return false;
    }

    // Verificar si ya existe en activo
    if (productExistsInActive(productId)) {
      console.log(`Producto ${productId} ya existe en tabla activa`);
    } else {
      // Insertar en tabla activa
      insertProductToActive(draftProduct);
      console.log(`Producto ${draftProduct.code} (${productId}) publicado automáticamente con categoría ${draftProduct.category_ID}`);
    }

    // Eliminar el draft
    deleteDraftProduct(productId);
    return true;

  } catch (error) {
    console.error('Error al publicar producto desde draft:', error.message);
    return false;
  }
}

/**
 * Publica todos los productos en draft asociados a una categoría
 * @param {string} categoryId - ID de la categoría
 * @returns {Promise<number>} Número de productos publicados
 */
async function publishProductsByCategory(categoryId) {
  if (!categoryId) {
    console.warn('Intento de publicar productos sin categoryId');
    return 0;
  }

  try {
    const draftProducts = getDraftProductsByCategory(categoryId);
    
    if (!draftProducts || draftProducts.length === 0) {
      console.log(`No hay productos en draft para categoría ${categoryId}`);
      return 0;
    }

    console.log(`Activando ${draftProducts.length} productos desde draft para categoría ${categoryId}`);

    let publishedCount = 0;
    
    for (const draft of draftProducts) {
      // Verificar si ya existe en activo
      if (!productExistsInActive(draft.ID)) {
        // Insertar en tabla activa
        insertProductToActive(draft);
        console.log(`Producto ${draft.code} (${draft.ID}) activado`);
        publishedCount++;
      }
      
      // Eliminar el draft
      deleteDraftProduct(draft.ID);
    }

    return publishedCount;

  } catch (error) {
    console.error('Error al activar productos desde draft:', error.message);
    return 0;
  }
}

module.exports = {
  publishProductFromDraft,
  publishProductsByCategory
};
