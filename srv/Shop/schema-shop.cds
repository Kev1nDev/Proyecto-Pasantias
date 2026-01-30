// Tiendas (sucursales físicas) con relación a usuarios
using { cuid } from '@sap/cds/common';
using { my.pasantias.Users } from '../Users/schema-users.cds';

namespace my.pasantias;

entity Shop : cuid {
    name : String;
    description : String;
    address : String;
    toUsers : Association to many Users on toUsers.shop = $self;
}
