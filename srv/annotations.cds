// Anotaciones UI para Fiori Elements (configuración centralizada)
using { MyService as S } from './service';

// -----------------------------------------------------------------------------
// Usuarios: lista, filtros, identificación y ayuda de valores para Tienda
// -----------------------------------------------------------------------------

annotate S.Users with @UI: {
  HeaderInfo: {
    TypeName: 'Usuario',
    TypeNamePlural: 'Usuarios',
    Title: { Value: name },
    Description: { Value: email }
  },
  LineItem: [
    { position: 10, Value: ID, Label: 'ID' },
    { position: 20, Value: name, Label: 'Nombre' },
    { position: 30, Value: email, Label: 'Correo' },
    { position: 40, Value: ci, Label: 'CI' },
    { position: 50, Value: phone, Label: 'Teléfono' },
    { position: 60, Value: shop.name, Label: 'Tienda' }
  ],
  SelectionFields: [ name, email, ci, shop_ID ],
  Identification: [
    { position: 10, Value: name, Label: 'Nombre' },
    { position: 20, Value: email, Label: 'Correo' },
    { position: 30, Value: ci, Label: 'CI' },
    { position: 40, Value: phone, Label: 'Teléfono' },
    { position: 50, Value: address, Label: 'Dirección' },
    { position: 60, Value: shop.name, Label: 'Tienda' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos del usuario', position: 10 }
  ]
};
annotate S.Users with @Capabilities: {
  InsertRestrictions: { Insertable: true },
  UpdateRestrictions: { Updatable: true },
  DeleteRestrictions: { Deletable: true }
};

// Ocultar el campo ID en el formulario de creación/edición (se genera automáticamente)
annotate S.Users with {
  ID @(
    Core.Computed: true,
    UI.Hidden: true,
    UI.HiddenFilter: true
  );
  shop @Common.Text: shop.name; // Mostrar nombre de la tienda pero permitir edición
};

annotate S.Users:shop with @Common: {
  ValueList: {
    Label: 'Tiendas',
    CollectionPath: 'Shops',
    Parameters: [
      { $Type: 'Common.ValueListParameterInOut', ValueListProperty: 'ID', LocalDataProperty: shop_ID },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'name' }
    ]
  }
};

// -----------------------------------------------------------------------------
// Tiendas: configuración de lista y página de objeto
// -----------------------------------------------------------------------------
annotate S.Shops with @Capabilities: {
  InsertRestrictions: { Insertable: false },
  UpdateRestrictions: { Updatable: false },
  DeleteRestrictions: { Deletable: false }
};

annotate S.Shops with @UI: {
  CreateHidden: true,
  UpdateHidden: true,
  DeleteHidden: true,
  HeaderInfo: {
    TypeName: 'Tienda',
    TypeNamePlural: 'Tiendas',
    Title: { Value: name },
    Description: { Value: description }
  },
  LineItem: [
    { position: 10, Value: ID, Label: 'ID' },
    { position: 20, Value: name, Label: 'Nombre' },
    { position: 30, Value: description, Label: 'Descripción' },
    { position: 40, Value: address, Label: 'Dirección' }
  ],
  SelectionFields: [ name, description ],
  Identification: [
    { position: 10, Value: name, Label: 'Nombre' },
    { position: 20, Value: description, Label: 'Descripción' },
    { position: 30, Value: address, Label: 'Dirección' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos de la tienda', position: 10 }
  ]
};

// -----------------------------------------------------------------------------
// Inventario: configuración de lista y página de objeto + ayudas de valores
// -----------------------------------------------------------------------------
annotate S.Stocks with @Capabilities: {
  InsertRestrictions: { Insertable: true },
  UpdateRestrictions: { Updatable: true },
  DeleteRestrictions: { Deletable: true }
};

annotate S.Stocks with @UI: {
  HeaderInfo: {
    TypeName: 'Inventario',
    TypeNamePlural: 'Inventarios',
    Title: { Value: product.name },
    Description: { Value: quantity }
  },
  LineItem: [
    { position: 10, Value: ID, Label: 'ID' },
    { position: 20, Value: product.name, Label: 'Producto' },
    { position: 30, Value: quantity, Label: 'Cantidad' },
    { position: 40, Value: shop.name, Label: 'Tienda' }
  ],
  SelectionFields: [ product_ID, shop_ID ],
  Identification: [
    { position: 10, Value: product.name, Label: 'Producto' },
    { position: 20, Value: quantity, Label: 'Cantidad' },
    { position: 30, Value: shop.name, Label: 'Tienda' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Detalle de inventario', position: 10 }
  ]
};

annotate S.Stocks with {
  shop @Common.Text: shop.name; // Mostrar nombre de la tienda pero permitir edición
};

annotate S.Stocks:shop with @Common: {
  ValueList: {
    Label: 'Tiendas',
    CollectionPath: 'Shops',
    Parameters: [
      { $Type: 'Common.ValueListParameterInOut', ValueListProperty: 'ID', LocalDataProperty: shop_ID },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'name' }
    ]
  }
};

annotate S.Stocks:product with @Common: {
  ValueList: {
    Label: 'Productos',
    CollectionPath: 'Products',
    Parameters: [
      { $Type: 'Common.ValueListParameterInOut', ValueListProperty: 'ID', LocalDataProperty: product_ID },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'code' },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'name' }
    ]
  }
};

// -----------------------------------------------------------------------------
// Categorías: capacidades CRUD
// -----------------------------------------------------------------------------
annotate S.Categories with @Capabilities : {
 InsertRestrictions : { Insertable : true },
 UpdateRestrictions : { Updatable : true },
 DeleteRestrictions : { Deletable : true }
};

// -----------------------------------------------------------------------------
// Categorías de primer nivel: lista de categorías raíz
// -----------------------------------------------------------------------------
annotate S.TopLevelCategories with @UI: {
  HeaderInfo: {
    TypeName: 'Categoría Principal',
    TypeNamePlural: 'Categorías Principales',
    Title: { Value: name },
    Description: { Value: description }
  },
  LineItem: [
    { position: 10, Value: name, Label: 'Nombre' },
    { position: 20, Value: description, Label: 'Descripción' }
  ],
  SelectionFields: [ name ],
  Identification: [
    { position: 10, Value: name, Label: 'Nombre' },
    { position: 20, Value: description, Label: 'Descripción' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos de la categoría', position: 10 },
    { $Type: 'UI.ReferenceFacet', Target: 'products/@UI.LineItem', Label: 'Productos Asignados', position: 20 }
  ]
};


// -----------------------------------------------------------------------------
// Categorías: formato de texto y layout de UI
// -----------------------------------------------------------------------------
annotate S.Categories with {
    ID @(
        Core.Computed: true,  // ID generado automáticamente por CAP
        Common.Text: name,
        Common.TextArrangement: #TextOnly,
        Common.FieldControl: #ReadOnly  // ID generado automáticamente, solo lectura
    )
};

annotate S.Categories with @UI: {
  HeaderInfo: {
    TypeName: 'Categoría',
    TypeNamePlural: 'Categorías',
    Title: { Value: name },
    Description: { Value: description }
  },
  LineItem: [
    { position: 10, Value: ID, Label: 'ID' },
    { position: 20, Value: name, Label: 'Nombre' },
    { position: 30, Value: description, Label: 'Descripción' },
    { position: 40, Value: parent.name, Label: 'Principal' }
  ],
  SelectionFields: [ name, parent_ID ],
  Identification: [
    { position: 10, Value: name, Label: 'Nombre' },
    { position: 20, Value: description, Label: 'Descripción' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos de la categoría', position: 10 },
    { $Type: 'UI.ReferenceFacet', Target: 'products/@UI.LineItem', Label: 'Productos', position: 20 }
  ]
};

// Ocultar el campo ID en el formulario de creación/edición
annotate S.Categories with {
  ID @UI.Hidden: true @UI.HiddenFilter: true;  // Ocultar ID en formularios y diálogos (se genera automáticamente)
};

// Anotaciones para la tabla de productos en Categories
annotate S.Categories:products with @UI.LineItem: [
  { position: 10, Value: code, Label: 'Codigo' },
  { position: 15, Value: imageUrl, Label: 'Imagen' },
  { position: 20, Value: name, Label: 'Nombre' },
  { position: 30, Value: price, Label: 'Precio' },
  { position: 40, Value: currency, Label: 'Moneda' },
  { position: 50, Value: categoryName, Label: 'Categoria' },
  { position: 60, Value: active, Label: 'Activo' }
];

annotate S.Categories:products with @Capabilities: {
  InsertRestrictions: { Insertable: true },
  UpdateRestrictions: { Updatable: true },
  DeleteRestrictions: { Deletable: true }
};

annotate S.Categories:parent with @Common: {
  ValueList: {
    Label: 'Categorias',
    CollectionPath: 'Categories',
    Parameters: [
      { $Type: 'Common.ValueListParameterInOut', ValueListProperty: 'ID', LocalDataProperty: parent_ID },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'name' },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'description' }
    ]
  }
};


// -----------------------------------------------------------------------------
// Productos: capacidades CRUD y layout de UI
// -----------------------------------------------------------------------------
annotate S.Products with @Capabilities: {
  InsertRestrictions: { Insertable: true },
  UpdateRestrictions: { Updatable: true },
  DeleteRestrictions: { Deletable: true }
};

// Bloquear edición manual de código en UI, pero permitir edición de categoría
annotate S.Products with {
  code @Core.Computed: true @Common.FieldControl: #ReadOnly;
  category @Common.FieldControl: #Mandatory @UI.FieldGroup: #Default; // Visible y editable, obligatorio
  categoryName @Common.FieldControl: #ReadOnly; // Solo lectura porque es calculado
};

annotate S.Products with @UI: {
  HeaderInfo: {
    TypeName: 'Producto',
    TypeNamePlural: 'Productos',
    Title: { Value: name },
    Description: { Value: code }
  },
  LineItem: [
    { position: 10, Value: code, Label: 'Codigo' },
    { position: 15, Value: imageUrl, Label: 'Imagen' },
    { position: 20, Value: name, Label: 'Nombre' },
    { position: 30, Value: price, Label: 'Precio' },
    { position: 40, Value: currency, Label: 'Moneda' },
    { position: 50, Value: category, Label: 'Categoria' },
    { position: 60, Value: active, Label: 'Activo' },
    { position: 70, Value: totalStock, Label: 'Stock Total' }
  ],
  SelectionFields: [ code, name ],
  Identification: [
    { position: 10, Value: code, Label: 'Codigo' },
    { position: 15, Value: imageUrl, Label: 'Imagen' },
    { position: 20, Value: name, Label: 'Nombre' },
    { position: 30, Value: description, Label: 'Descripcion' },
    { position: 40, Value: price, Label: 'Precio' },
    { position: 50, Value: currency, Label: 'Moneda' },
    { position: 60, Value: category, Label: 'Categoria' },
    { position: 70, Value: categoryName, Label: 'Nombre de Categoria' },
    { position: 80, Value: totalStock, Label: 'Stock Total' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos del producto', position: 10 }
  ]
};
annotate S.Products with {
  category @Common.Text: category.name; // Mostrar nombre pero permitir edición
  imageUrl @UI.IsImageURL: true;
};

// Ayuda de valores para el campo category en Products
annotate S.Products:category with @Common: {
  ValueList: {
    Label: 'Categorias',
    CollectionPath: 'Categories',
    Parameters: [
      { $Type: 'Common.ValueListParameterInOut', ValueListProperty: 'ID', LocalDataProperty: category_ID },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'name' },
      { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'description' }
    ]
  }
};
