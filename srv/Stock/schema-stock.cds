// Stock por tienda/producto y movimientos
using { cuid } from '@sap/cds/common';
using { my.pasantias.Shop } from '../Shop/schema-shop.cds';
using { my.pasantias.Products } from '../Products/schema-products.cds';

namespace my.pasantias;

@assert.unique: { byShopProduct: [shop, product] }
entity Stocks : cuid {
    quantity    : Integer;
    active      : Boolean default true;
    shop        : Association to Shop not null;
    product     : Association to Products not null;
    movements   : Composition of many StockMovements on movements.stock = $self @odata.contained;
}

// Historico de movientas de stock (auditoría simple)
entity StockMovements : cuid {
    movementType: String; // 'IN' o 'OUT'
    timestamp   : DateTime;
    change      : Integer;
    reason      : String;
    stock       : Association to Stocks;
}
