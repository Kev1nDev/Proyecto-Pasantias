// Categorías de productos (jerarquía auto-referenciada)
using { cuid } from '@sap/cds/common';
using { my.pasantias.Products } from '../Products/schema-products.cds';

namespace my.pasantias;

entity Categories : cuid {
    name        : String;
    description : String;
    parent      : Association to Categories;
    products    : Composition of  many Products on products.category = $self;
}
