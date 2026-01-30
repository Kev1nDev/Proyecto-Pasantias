// Productos con código SKU único (persistido como sku)
using { cuid } from '@sap/cds/common';
using { my.pasantias.Categories } from '../Categorias/schema-categories.cds';
using { my.pasantias.Stocks } from '../Stock/schema-stock.cds';

namespace my.pasantias;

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
