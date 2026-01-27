/**
 * Implementación del servicio MyService
 * Archivo principal que registra todos los handlers del sistema
 */

const cds = require('@sap/cds');

// Importar handlers por entidad
const productHandlers = require('./handlers/productos');
const categoryHandlers = require('./handlers/categorias');
const userHandlers = require('./handlers/usuarios');

/**
 * @description Inicializa el servicio `MyService` registrando los handlers de
 * Productos, Categorías y Usuarios. Punto de entrada de la lógica del dominio.
 * @param {import('@sap/cds').Service} srv Servicio CAP en ejecución
 * @returns {Promise<void>} Registro completado
 */
module.exports = cds.service.impl(async (srv) => {
  // Registrar handlers de productos
  productHandlers.registerProductHandlers(srv);

  // Registrar handlers de categorías
  categoryHandlers.registerCategoryHandlers(srv);

  // Registrar handlers de usuarios
  userHandlers.registerUserHandlers(srv);
});
