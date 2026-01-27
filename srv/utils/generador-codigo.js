/**
 * Generador de códigos secuenciales para productos
 */

const cds = require('@sap/cds');
const { SELECT } = cds.ql;
const CONSTANTS = require('../config/constantes');

/**
 * Genera el siguiente código secuencial para un producto
 * @param {Object} tx - Transacción de CAP
 * @param {Object} Products - Entidad Products del servicio
 * @returns {Promise<string>} Código generado (ej: PROD-0001)
 */
async function generateProductCode(tx, Products) {
  // Obtener el último producto ordenado por código descendente
  const lastProduct = await tx.run(
    SELECT.one.from(Products).orderBy({ code: 'desc' })
  );

  let nextNumber = 1;
  
  if (lastProduct?.code) {
    // Extraer el número del último código (ej: PROD-0001 -> 1)
    const match = lastProduct.code.match(/(\d+)$/);
    if (match) {
      nextNumber = parseInt(match[1], 10) + 1;
    }
  }

  // Generar código con formato PROD-XXXX
  return `${CONSTANTS.PRODUCT.CODE_PREFIX}${nextNumber.toString().padStart(CONSTANTS.PRODUCT.CODE_PADDING, '0')}`;
}

module.exports = {
  generateProductCode
};
