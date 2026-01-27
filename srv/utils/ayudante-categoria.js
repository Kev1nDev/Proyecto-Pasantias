/**
 * Utilidades para trabajar con categorías
 * Centraliza lógica común para obtener category_ID desde diferentes contextos
 */

/**
 * Obtiene el ID de categoría desde múltiples fuentes del request
 * @param {Object} req - Request object de CAP
 * @returns {string|null} ID de la categoría o null si no se encuentra
 */
function getCategoryIdFromContext(req) {
  // Forma 1: Desde req.params (composición Categories/<ID>/products)
  if (req.params && req.params.length > 0) {
    const categoryId = req.params[0]?.ID || req.params[0]?.id;
    if (categoryId) return categoryId;
  }

  // Forma 2: Desde req.target.keys
  if (req.target?.keys) {
    const categoryId = req.target.keys.ID || req.target.keys.id;
    if (categoryId) return categoryId;
  }

  // Forma 3: Desde req.data.category_ID (si ya viene en el payload)
  if (req.data?.category_ID) {
    return req.data.category_ID;
  }

  // Forma 4: Desde la URL si está disponible
  if (req._?.req?.url) {
    const urlMatch = req._.req.url.match(/Categories\(([^,)]+)/);
    if (urlMatch) {
      // Puede venir como ID='...' o solo el valor
      const idMatch = urlMatch[1].match(/ID=['"]?([^'"]+)['"]?/);
      if (idMatch) {
        return idMatch[1];
      } else {
        return urlMatch[1].trim();
      }
    }
  }

  return null;
}

/**
 * Valida que la categoría del producto coincida con la categoría del contexto
 * @param {string} contextCategoryId - ID de categoría del contexto
 * @param {string} productCategoryId - ID de categoría del producto
 * @throws {Error} Si las categorías no coinciden
 */
function validateCategoryMatch(contextCategoryId, productCategoryId) {
  if (productCategoryId && productCategoryId !== contextCategoryId) {
    throw new Error('No se puede crear un producto con una categoría diferente. Este producto debe pertenecer a la categoría desde donde se está creando.');
  }
}

module.exports = {
  getCategoryIdFromContext,
  validateCategoryMatch
};
