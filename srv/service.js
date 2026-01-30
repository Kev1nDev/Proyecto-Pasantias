/**
 * Implementación del servicio MyService
 * Archivo principal que registra todos los handlers del sistema
 */

const cds = require('@sap/cds');

// Importar handlers por entidad
const productHandlers = require('./handlers/productos');
const userHandlers = require('./handlers/usuarios');
const { UPDATE, SELECT } = require('@sap/cds/lib/ql/cds-ql');

/**
 * @description Inicializa el servicio `MyService` registrando los handlers de
 * Productos, Categorías y Usuarios. Punto de entrada de la lógica del dominio.
 * @param {import('@sap/cds').Service} srv Servicio CAP en ejecución
 * @returns {Promise<void>} Registro completado
 */
module.exports = cds.service.impl(async (srv) => {
  // Registrar handlers de productos
  productHandlers.registerProductHandlers(srv);

  const { Stocks } = srv.entities;

  const isDraftRequest = (req, data) => {
    if (data && Object.prototype.hasOwnProperty.call(data, 'IsActiveEntity')) {
      return data.IsActiveEntity === false || data.IsActiveEntity === 'false';
    }
    return false;
  };

  const getStockWhere = (stockId, draft) => {
    return draft ? { ID: stockId, IsActiveEntity: false } : { ID: stockId };
  };

  const validateMovement = async (req) => {
    const data = req.data || {};
    const movementType = String(data.movementType || '').toUpperCase();
    if (!['IN', 'OUT'].includes(movementType)) {
      req.reject(400, 'movementType inválido (IN/OUT)');
    }

    const change = Number(data.change);
    if (!Number.isFinite(change) || change <= 0) {
      req.reject(400, 'change debe ser un número > 0');
    }

    const stockId = data.stock_ID || data.stock?.ID;
    if (!stockId) {
      req.reject(400, 'stock_ID es requerido');
    }

    const draft = isDraftRequest(req, data);

    if (movementType === 'OUT') {
      const stock = await cds.tx(req).run(
        SELECT.one.from(Stocks).columns('quantity').where(getStockWhere(stockId, draft))
      );
      if (!stock) {
        req.reject(404, 'Stock no encontrado');
      }
      if (change > stock.quantity) {
        req.reject(400, 'Cantidad insuficiente en stock');
      }
    }

    // Timestamp automático si no viene
    if (!data.timestamp) {
      data.timestamp = new Date().toISOString();
    }

    data.movementType = movementType;
    data.change = change;
  };

  const applyMovement = async (data, req) => {
    const delta = data.movementType === 'OUT' ? -data.change : data.change;
    const stockId = data.stock_ID || data.stock?.ID;
    if (!stockId) return;

    const draft = isDraftRequest(req, data);
    const where = getStockWhere(stockId, draft);
    const tx = cds.tx(req);

    await tx.run(
      UPDATE(Stocks).set({ quantity: { '+=': delta } }).where(where)
    );

    const updated = await tx.run(
      SELECT.one.from(Stocks).columns('quantity').where(where)
    );

    if (updated) {
      await tx.run(
        UPDATE(Stocks).set({ active: updated.quantity > 0 }).where(where)
      );
    }
  };

  // Validación
  srv.before('CREATE', 'StockMovements', validateMovement);
  srv.before('CREATE', 'StockMovements.drafts', validateMovement);

  // Actualizar stock
  srv.after('CREATE', 'StockMovements', applyMovement);
  srv.after('CREATE', 'StockMovements.drafts', applyMovement);

  // Registrar handlers de usuarios
  userHandlers.registerUserHandlers(srv);
});
