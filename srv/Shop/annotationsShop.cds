// Anotaciones UI para Fiori Elements (configuración centralizada)
using { MyService as S } from '../service';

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