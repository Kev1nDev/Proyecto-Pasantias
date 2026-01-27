/**
 * Constantes del sistema
 * Centraliza valores configurables y evita "magic numbers/strings"
 */

module.exports = {
  // Códigos de producto
  PRODUCT: {
    CODE_PREFIX: 'PROD-',
    CODE_PADDING: 4,
    DEFAULT_CURRENCY: 'USD',
    DEFAULT_ACTIVE: true
  },

  // Rutas de base de datos
  DATABASE: {
    PATH: 'db/pasantias.db',
    DRAFT_TABLES: {
      PRODUCTS: 'MyService_Products_drafts',
      ADMINISTRATIVE: 'DRAFT_DraftAdministrativeData'
    },
    ACTIVE_TABLES: {
      PRODUCTS: 'my_pasantias_Products',
      CATEGORIES: 'my_pasantias_Categories'
    }
  },

  // Mensajes de error
  ERRORS: {
    CATEGORY_REQUIRED: 'category_ID es obligatorio para crear un producto',
    CATEGORY_MISMATCH: 'No se puede crear un producto con una categoría diferente. Este producto debe pertenecer a la categoría desde donde se está creando.',
    CATEGORY_EDIT_FORBIDDEN: 'No se puede editar este producto desde esta categoría. El producto pertenece a otra categoría.',
    CATEGORY_CHANGE_FORBIDDEN: 'No se puede cambiar la categoría del producto. Este producto pertenece a la categoría actual y no puede ser movido a otra categoría.',
    PRODUCT_NO_CATEGORY: 'Producto creado sin category_ID. No se puede publicar.'
  },

  // Nombres de entidades
  ENTITIES: {
    PRODUCTS: 'my.pasantias.Products',
    CATEGORIES: 'my.pasantias.Categories'
  }
};
