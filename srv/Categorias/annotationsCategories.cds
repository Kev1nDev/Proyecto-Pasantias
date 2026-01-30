using { MyService as S } from '../service';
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
