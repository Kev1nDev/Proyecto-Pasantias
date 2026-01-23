using { cuid } from '@sap/cds/common';

namespace my.pasantias;

 
entity Shop : cuid {
    name : String;
    description : String;
    address : String;
    toUsers : Association to many Users on toUsers.shop = $self;
}

entity Users : cuid {
    name :  String;
    email : String;
    ci    : String;
    address : String;
    phone   : String;
    shop    : Association to Shop;
}

@assert.unique: { byShopProduct: [shop, product] }
entity Stocks : cuid {
    quantity    : Integer;
    shop        : Association to Shop not null;
    product     : Association to Products not null;

}

// Lado E-Commerce 

entity Categories : cuid {
    name        : String;
    description : String;
    parent      : Association to Categories;
    products    : Association to many Products on products.category = $self;
}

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
}

