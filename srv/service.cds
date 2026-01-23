using { my.pasantias as call } from '../db/schema';



service MyService @(path : '/MyService') {
    @Capabilities : { Insertable : false, Updatable : false, Deletable : false }
    entity  Shops as projection on call.Shop;

    @Capabilities : { Insertable : false, Updatable : false, Deletable : false }
    entity  Users as projection on call.Users;

    @Capabilities : { Insertable : false, Updatable : false, Deletable : false }
    entity  Stocks as projection on call.Stocks;

    @Capabilities : { Insertable : false, Updatable : false, Deletable : false }
    entity  Products as projection on call.Products;

    @Capabilities : { Insertable : false, Updatable : false, Deletable : false }
    @cds.redirection.target
    entity  Categories as projection on call.Categories;

    @Capabilities : { Insertable : true, Updatable : true, Deletable : true }
    @readonly: false
    entity  TopLevelCategories as projection on call.Categories where parent is null;
}
