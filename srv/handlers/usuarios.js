/**
 * Handlers específicos de usuarios
 * Lógica de negocio relacionada con la entidad Users
 */

const cds = require('@sap/cds');
const { SELECT } = cds.ql;

/**
 * Registra los handlers de usuarios en el servicio
 * @param {Object} srv - Servicio CAP
 */
function registerUserHandlers(srv) {
  const { Users } = srv.entities;

  // Handlers de usuarios se registrarán aquí cuando sea necesario
  // Por ahora, Users funciona con CRUD básico de CAP sin lógica adicional
}

module.exports = {
  registerUserHandlers
};
