// Usuarios pertenecientes a una tienda
using { cuid } from '@sap/cds/common';
using { my.pasantias.Shop } from '../Shop/schema-shop.cds';


namespace my.pasantias;

entity Users : cuid {
    name :  String;
    email : String;
    ci    : String;
    address : String;
    phone   : String;
    shop    : Association to Shop;
}
