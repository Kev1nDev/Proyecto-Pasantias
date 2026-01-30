using { MyService as S } from '../service';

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