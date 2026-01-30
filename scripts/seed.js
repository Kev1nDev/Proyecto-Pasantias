const cds = require('@sap/cds');
const { UPSERT, SELECT } = cds.ql;

async function run() {
  const model = await cds.load('*');
  cds.model = model;
  const db = await cds.connect.to('db', { model });
  const { uuid } = cds.utils;

  const ensure = async (entity, where, entry) => {
    const existing = await db.run(SELECT.one.from(entity).columns('ID').where(where));
    const ID = existing?.ID || entry.ID || uuid();
    await db.run(UPSERT.into(entity).entries({ ID, ...entry }));
    return ID;
  };

  console.log('Iniciando carga de datos de prueba...');

  // Tiendas
  const shopCentralId = await ensure('my.pasantias.Shop', { name: 'Tienda Central' }, {
    name: 'Tienda Central', description: 'Sucursal principal', address: 'Av. Siempre Viva 123'
  });
  const shopNorteId = await ensure('my.pasantias.Shop', { name: 'Tienda Norte' }, {
    name: 'Tienda Norte', description: 'Sucursal norte', address: 'Calle Rio 456'
  });
  const shopSurId = await ensure('my.pasantias.Shop', { name: 'Tienda Sur' }, {
    name: 'Tienda Sur', description: 'Sucursal sur', address: 'Av. Industrias 789'
  });

  // Categorías (5 top-level)
  const categories = [
    { name: 'Electrónica', description: 'Dispositivos y gadgets' },
    { name: 'Hogar',       description: 'Casa y cocina' },
    { name: 'Moda',        description: 'Ropa y accesorios' },
    { name: 'Deportes',    description: 'Fitness y outdoor' },
    { name: 'Libros',      description: 'Lectura y estudio' }
  ];

  const categoryIds = {};
  for (const c of categories) {
    categoryIds[c.name] = await ensure('my.pasantias.Categories', { name: c.name }, c);
  }

  // Usuarios (corto)
  const users = [
    { name: 'Maria Perez', email: 'maria@example.com', ci: '12345678', address: 'Calle 1', phone: '555-111', shop_ID: shopCentralId },
    { name: 'Juan Lopez',  email: 'juan@example.com',  ci: '22334455', address: 'Calle 2', phone: '555-222', shop_ID: shopNorteId },
    { name: 'Ana Torres',  email: 'ana@example.com',   ci: '33445566', address: 'Calle 3', phone: '555-333', shop_ID: shopSurId }
  ];
  for (const u of users) await ensure('my.pasantias.Users', { email: u.email }, u);

  // Productos de prueba
  const products = [
    { code: 'SKU-EL-001', name: 'Laptop Pro 14',   price: 1299.00, currency: 'USD', category_ID: categoryIds['Electrónica'] },
    { code: 'SKU-EL-002', name: 'Smartphone X',     price: 899.00,  currency: 'USD', category_ID: categoryIds['Electrónica'] },
    { code: 'SKU-HO-001', name: 'Cafetera Compact', price: 149.00,  currency: 'USD', category_ID: categoryIds['Hogar'] },
    { code: 'SKU-HO-002', name: 'Set Sartenes 3pcs',price: 79.00,   currency: 'USD', category_ID: categoryIds['Hogar'] },
    { code: 'SKU-MO-001', name: 'Camiseta Básica',  price: 25.00,   currency: 'USD', category_ID: categoryIds['Moda'] },
    { code: 'SKU-DE-001', name: 'Mancuernas 10kg',  price: 60.00,   currency: 'USD', category_ID: categoryIds['Deportes'] },
    { code: 'SKU-LI-001', name: 'Libro CAP Básico', price: 35.00,   currency: 'USD', category_ID: categoryIds['Libros'] }
  ];

  const productIds = [];
  for (const p of products) {
    const imageUrl = `https://picsum.photos/seed/${p.code}/400/300`;
    const id = await ensure('my.pasantias.Products', { code: p.code }, { ...p, imageUrl, active: true });
    productIds.push(id);
  }

  // Stocks en tienda central
  for (const pid of productIds) {
    const stockId = await ensure('my.pasantias.Stocks', { shop_ID: shopCentralId, product_ID: pid }, {
      shop_ID: shopCentralId,
      product_ID: pid,
      quantity: 50
    });

    await ensure('my.pasantias.StockMovements', { stock_ID: stockId, reason: 'Carga inicial' }, {
      stock_ID: stockId,
      movementType: 'IN',
      timestamp: new Date().toISOString(),
      change: 50,
      reason: 'Carga inicial'
    });
  }

  console.log('Seed completo (5 categorías, productos y stock).');
}

run().then(() => process.exit(0)).catch((err) => {
  console.error(err);
  process.exit(1);
});
