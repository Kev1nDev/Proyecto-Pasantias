// Anotaciones UI para Fiori Elements (configuración centralizada)
using { MyService as S } from '../service';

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
