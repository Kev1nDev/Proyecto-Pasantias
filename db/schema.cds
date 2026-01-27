// Modelo de datos principal para Pasantias Store
using { cuid } from '@sap/cds/common';

namespace my.pasantias;

 
// Tiendas (sucursales físicas) con relación a usuarios
entity Shop : cuid {
    name : String;
    description : String;
    address : String;
    toUsers : Association to many Users on toUsers.shop = $self;
}

// Usuarios pertenecientes a una tienda
entity Users : cuid {
    name :  String;
    email : String;
    ci    : String;
    address : String;
    phone   : String;
    shop    : Association to Shop;
}

// Stock por tienda/producto (combinación única garantizada por assert.unique)
@assert.unique: { byShopProduct: [shop, product] }
entity Stocks : cuid {
    quantity    : Integer;
    shop        : Association to Shop not null;
    product     : Association to Products not null;

}

// Dominio E-Commerce

// Categorías de productos (jerarquía auto-referenciada)
entity Categories : cuid {
    name        : String;
    description : String;
    parent      : Association to Categories;
    products    : Composition of  many Products on products.category = $self;
}

// Productos con código SKU único (persistido como sku)
@assert.unique: { code: [code] }
entity Products : cuid {
    code         : String @cds.persistence.name: 'sku';
    name        : String;
    description : String;
    price       : Decimal(10,2);
    currency    : String(3);
    imageUrl    : String;
    category    : Association to Categories;
    active      : Boolean default true;
    stocks      : Association to many Stocks on stocks.product = $self;
}

