// Capa de servicio exponiendo proyecciones del modelo de datos
using { my.pasantias as call } from '../db/schema';



// Servicio OData raíz (usado por apps Fiori Elements)
service MyService @(path : '/MyService') {
  // Tiendas: solo consulta
  @Capabilities : { Insertable : false, Updatable : false, Deletable : false }
  entity  Shops as projection on call.Shop;

  // Usuarios: CRUD habilitado
  @Capabilities : { Insertable : true, Updatable : true, Deletable : true }
  entity  Users as projection on call.Users;

  // Stocks: solo lectura (se deriva de productos)
  @Capabilities : { Insertable : true, Updatable : false, Deletable : false }
  entity  Stocks as projection on call.Stocks;

  // Movimientos de inventario: insertar solo desde subtabla (Stocks/movements), no editar/borrar
  @Capabilities : { Insertable : true, Updatable : false, Deletable : false }
  entity  StockMovements as projection on call.StockMovements;

  // Productos: CRUD con redirect target para Fiori Elements y campos derivados
  @Capabilities : { Insertable : true, Updatable : true, Deletable : true }
  @cds.redirection.target
  entity  Products as projection on call.Products {
    *,
    category.name as categoryName
  };

  // Categorías: CRUD + drafts para componer productos desde la jerarquía
  @Capabilities : { Insertable : true, Updatable : true, Deletable : true }
  @cds.redirection.target
  @odata.draft.enabled
  entity  Categories as projection on call.Categories;

  // Vista editable solo para categorías de primer nivel (parent null)
  @Capabilities : { Insertable : true, Updatable : true, Deletable : true }
  @readonly: false
  entity  TopLevelCategories as projection on call.Categories where parent is null;
}
