// Anotaciones UI para Fiori Elements (configuración centralizada)
using { MyService as S } from '../service';
// -----------------------------------------------------------------------------
// Inventario: configuración de lista y página de objeto + ayudas de valores
// -----------------------------------------------------------------------------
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
    { position: 40, Value: shop.name, Label: 'Tienda' }
  ],
  SelectionFields: [ product_ID, shop_ID ],
  Identification: [
    { position: 10, Value: product.name, Label: 'Producto' },
    { position: 20, Value: quantity, Label: 'Cantidad' },
    { position: 30, Value: shop.name, Label: 'Tienda' }
  ],
  Facets: [
    { $Type: 'UI.ReferenceFacet', Target: '@UI.Identification', Label: 'Detalle de inventario', position: 10 },
    { $Type: 'UI.ReferenceFacet', Target: 'movements/@UI.LineItem', Label: 'Movimientos de Inventario', position: 20 }
  ]
};
annotate S.Stocks with @Common.SideEffects: {
  TargetProperties: ['quantity'],
  TargetEntities: ['movements']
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

annotate S.StockMovements with @UI.LineItem: [
  { position: 10, Value: ID, Label: 'ID De Movimiento' },
  { position: 20, Value: stock.product.name, Label: 'Producto' },
  { position: 30, Value: stock.shop.name, Label: 'Tienda' },
  { position: 40, Value: change, Label: 'Cambio de Cantidad' },
  { position: 50, Value: movementType, Label: 'Tipo de Movimiento' },
  { position: 60, Value: timestamp, Label: 'Fecha y Hora' }
];

annotate S.Stocks:movements with @UI.LineItem: [
  { position: 10, Value: ID, Label: 'ID De Movimiento' },
  { position: 20, Value: stock.product.name, Label: 'Producto' },
  { position: 30, Value: stock.shop.name, Label: 'Tienda' },
  { position: 40, Value: change, Label: 'Cambio de Cantidad' },
  { position: 50, Value: movementType, Label: 'Tipo de Movimiento' },
  { position: 60, Value: timestamp, Label: 'Fecha y Hora' }
];

annotate S.StockMovements with @Capabilities: {
  InsertRestrictions: { Insertable: true },
  UpdateRestrictions: { Updatable: false },
  DeleteRestrictions: { Deletable: false }
};

annotate S.Stocks:movements with @Capabilities: {
  InsertRestrictions: { Insertable: true },
  UpdateRestrictions: { Updatable: false },
  DeleteRestrictions: { Deletable: false }
};

annotate S.Stocks:movements with @odata.contained;