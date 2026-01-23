using { MyService as S } from './service';
annotate S.Users with @Capabilities: {
  InsertRestrictions: { Insertable: false },
  UpdateRestrictions: { Updatable: false },
  DeleteRestrictions: { Deletable: false }
};

annotate S.Users with @UI: {
  CreateHidden: true,
  UpdateHidden: true,
  DeleteHidden: true,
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
    { position: 60, Value: shop_ID, Label: 'Tienda' }
  ],
  SelectionFields: [ name, email, ci, shop_ID ],
  Identification: [
    { position: 10, Value: name, Label: 'Nombre' },
    { position: 20, Value: email, Label: 'Correo' },
    { position: 30, Value: ci, Label: 'CI' },
    { position: 40, Value: phone, Label: 'Teléfono' },
    { position: 50, Value: address, Label: 'Dirección' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos del usuario', position: 10 }
  ]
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

annotate S.Stocks with @Capabilities: {
  InsertRestrictions: { Insertable: false },
  UpdateRestrictions: { Updatable: false },
  DeleteRestrictions: { Deletable: false }
};

annotate S.Stocks with @UI: {
  CreateHidden: true,
  UpdateHidden: true,
  DeleteHidden: true,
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
    { position: 40, Value: shop_ID, Label: 'Tienda' }
  ],
  SelectionFields: [ product_ID, shop_ID ],
  Identification: [
    { position: 10, Value: product.name, Label: 'Producto' },
    { position: 20, Value: quantity, Label: 'Cantidad' },
    { position: 30, Value: shop_ID, Label: 'Tienda' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Detalle de inventario', position: 10 }
  ]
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

annotate S.Categories with @Capabilities : {
 InsertRestrictions : { Insertable : true },
 UpdateRestrictions : { Updatable : true },
 DeleteRestrictions : { Deletable : true }
};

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


annotate S.Categories with {
    ID @(
        Common.Text: name,
        Common.TextArrangement: #TextOnly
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

  annotate S.Products with @Capabilities: {
    InsertRestrictions: { Insertable: true },
    UpdateRestrictions: { Updatable: true },
    DeleteRestrictions: { Deletable: true }
  };
  
// annotate S.Products with @UI: { CreateHidden: true, UpdateHidden: true, DeleteHidden: true };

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
    { position: 50, Value: category.name, Label: 'Categoria' },
    { position: 60, Value: active, Label: 'Activo' }
  ],
  SelectionFields: [ code, name, category_ID ],
  Identification: [
    { position: 10, Value: code, Label: 'Codigo' },
    { position: 15, Value: imageUrl, Label: 'Imagen' },
    { position: 20, Value: name, Label: 'Nombre' },
    { position: 30, Value: description, Label: 'Descripcion' },
    { position: 40, Value: price, Label: 'Precio' },
    { position: 50, Value: currency, Label: 'Moneda' },
    { position: 60, Value: category_ID, Label: 'Categoria' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Datos del producto', position: 10 }
  ]
};
annotate S.Products with {
  category @Common.Text: category.name @Common.TextArrangement: #TextOnly;
  imageUrl @UI.IsImageURL: true;
};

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
