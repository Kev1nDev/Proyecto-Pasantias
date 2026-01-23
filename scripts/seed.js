const cds = require('@sap/cds');
const { UPSERT, SELECT } = cds.ql;

async function run() {
  const model = await cds.load('*');
  cds.model = model;

  const Shop = 'my.pasantias.Shop';
  const Categories = 'my.pasantias.Categories';
  const Users = 'my.pasantias.Users';
  const Products = 'my.pasantias.Products';
  const Stocks = 'my.pasantias.Stocks';

  const db = await cds.connect.to('db', { model });

  const ensure = async (entity, where, entry) => {
    const existing = await db.run(SELECT.one.from(entity).columns('ID').where(where));
    const ID = existing?.ID || entry.ID || cds.utils.uuid();
    await db.run(UPSERT.into(entity).entries({ ID, ...entry }));
    return ID;
  };

  console.log('Iniciando carga de datos de prueba...');

  // --- SHOPS ---
  const shopCentralId = await ensure(Shop, { name: 'Tienda Central' }, {
    name: 'Tienda Central',
    description: 'Sucursal principal - Centro de distribución',
    address: 'Av. Siempre Viva 123, Centro'
  });

  const shopNorteId = await ensure(Shop, { name: 'Tienda Norte' }, {
    name: 'Tienda Norte',
    description: 'Sucursal zona norte residencial',
    address: 'Calle Rio 456, Zona Norte'
  });

  const shopSurId = await ensure(Shop, { name: 'Tienda Sur' }, {
    name: 'Tienda Sur',
    description: 'Sucursal zona sur industrial',
    address: 'Av. Las Industrias 789, Zona Sur'
  });

  console.log('Shops cargadas.');

  // --- CATEGORIES ---
  console.log('Cargando categorías...');

  // 1. Electrónica
  const catElectroId = await ensure(Categories, { name: 'Electrónica' }, {
    name: 'Electrónica',
    description: 'Dispositivos electrónicos y gadgets'
  });
  const catComputacionId = await ensure(Categories, { name: 'Computación' }, {
    name: 'Computación',
    description: 'Laptops, Desktops y componentes',
    parent_ID: catElectroId
  });
  await ensure(Categories, { name: 'Laptops' }, { name: 'Laptops', description: 'Portátiles de trabajo y gaming', parent_ID: catComputacionId });
  await ensure(Categories, { name: 'Periféricos' }, { name: 'Periféricos', description: 'Teclados, mouse, monitores', parent_ID: catComputacionId });

  const catTelefoniaId = await ensure(Categories, { name: 'Telefonía' }, {
    name: 'Telefonía',
    description: 'Smartphones y accesorios',
    parent_ID: catElectroId
  });
  await ensure(Categories, { name: 'Smartphones' }, { name: 'Smartphones', description: 'Teléfonos inteligentes', parent_ID: catTelefoniaId });
  await ensure(Categories, { name: 'Accesorios Celular' }, { name: 'Accesorios Celular', description: 'Fundas, cargadores, cables', parent_ID: catTelefoniaId });

  const catAudioTVId = await ensure(Categories, { name: 'Audio y TV' }, {
    name: 'Audio y TV',
    description: 'Televisores y sistemas de sonido',
    parent_ID: catElectroId
  });

  // 2. Hogar
  const catHogarId = await ensure(Categories, { name: 'Hogar' }, {
    name: 'Hogar',
    description: 'Artículos para el hogar y cocina'
  });
  const catCocinaId = await ensure(Categories, { name: 'Cocina' }, {
    name: 'Cocina',
    description: 'Electrodomésticos pequeños',
    parent_ID: null // Forzar nulo para desvincular de Hogar
  });
  await ensure(Categories, { name: 'Batidoras' }, { name: 'Batidoras', description: 'De mano y pedestal', parent_ID: catCocinaId });
  await ensure(Categories, { name: 'Cafeteras' }, { name: 'Cafeteras', description: 'Espresso y filtro', parent_ID: catCocinaId });

  const catMueblesId = await ensure(Categories, { name: 'Muebles' }, {
    name: 'Muebles',
    description: 'Mobiliario para sala y dormitorio',
    parent_ID: null // Forzar nulo para desvincular de Hogar
  });

  // 3. Moda
  const catModaId = await ensure(Categories, { name: 'Moda' }, {
    name: 'Moda',
    description: 'Ropa y accesorios'
  });
  await ensure(Categories, { name: 'Hombre' }, { name: 'Hombre', description: 'Ropa para caballeros', parent_ID: catModaId });
  await ensure(Categories, { name: 'Mujer' }, { name: 'Mujer', description: 'Ropa para damas', parent_ID: catModaId });
  await ensure(Categories, { name: 'Niños' }, { name: 'Niños', description: 'Ropa infantil', parent_ID: catModaId });

  // 4. Deportes
  const catDeportesId = await ensure(Categories, { name: 'Deportes' }, {
    name: 'Deportes',
    description: 'Equipamiento deportivo'
  });
  await ensure(Categories, { name: 'Fitness' }, { name: 'Fitness', description: 'Pesas, yoga y cardio', parent_ID: catDeportesId });

  console.log('Categorías cargadas.');

  // --- USERS ---
  console.log('Cargando usuarios...');

  const usersData = [
    { name: 'Maria Perez', email: 'maria@example.com', ci: '12345678', address: 'Calle Falsa 456', phone: '+584121234567', shop_ID: shopCentralId },
    { name: 'Juan Lopez', email: 'juan@example.com', ci: '87654321', address: 'Av. Prado 789', phone: '+584149876543', shop_ID: shopNorteId },
    { name: 'Carlos Gomez', email: 'carlos.gomez@test.com', ci: '11223344', address: 'Calle 1 Urb. Los Pinos', phone: '+584241112233', shop_ID: shopCentralId },
    { name: 'Ana Torres', email: 'ana.torres@test.com', ci: '55667788', address: 'Av. Libertador 202', phone: '+584165556677', shop_ID: shopSurId },
    { name: 'Pedro Ruiz', email: 'pedro.ruiz@test.com', ci: '99887766', address: 'Calle Murillo 55', phone: '+584129998877', shop_ID: shopCentralId },
    { name: 'Lucia Diaz', email: 'lucia.diaz@test.com', ci: '44332211', address: 'Av. Arce 100', phone: '+584144443322', shop_ID: shopNorteId },
    { name: 'Sofia Mendieta', email: 'sofia.mem@test.com', ci: '66778899', address: 'Calle Linares 33', phone: '+584266667788', shop_ID: shopSurId },
    { name: 'Roberto Fernandez', email: 'robert.fer@test.com', ci: '22114433', address: 'Av. 6 de Agosto', phone: '+584122221144', shop_ID: shopCentralId },
    { name: 'Elena Quispe', email: 'elena.q@test.com', ci: '33445566', address: 'Calle Potosí 77', phone: '+584163334455', shop_ID: shopNorteId },
    { name: 'Diego Mamani', email: 'diego.m@test.com', ci: '88990011', address: 'Av. Camacho 12', phone: '+584248889900', shop_ID: shopSurId }
  ];

  for (const u of usersData) {
    await ensure(Users, { email: u.email }, u);
  }
  console.log('Usuarios cargados.');

  // --- CAPTURING CATEGORY IDs FOR PRODUCTS ---
  // Re-fetch or capture IDs for leaf categories to ensure we have them
  const getCatId = async (name) => {
    const cat = await db.run(SELECT.one.from(Categories).columns('ID').where({ name }));
    return cat?.ID;
  };

  const catLaptopsId = await getCatId('Laptops');
  const catPerifericosId = await getCatId('Periféricos');
  const catSmartphonesId = await getCatId('Smartphones');
  const catAccesoriosId = await getCatId('Accesorios Celular');
  const catBatidorasId = await getCatId('Batidoras');
  const catCafeterasId = await getCatId('Cafeteras');
  const catHombreId = await getCatId('Hombre');
  const catMujerId = await getCatId('Mujer');
  const catFitnessId = await getCatId('Fitness');

  // --- PRODUCT GENERATOR CONFIG ---
  const productGenerators = [
    { catId: catLaptopsId, name: 'Laptop Pro', count: 10, priceMin: 800, priceMax: 2500, imgKeyword: 'laptop' },
    { catId: catPerifericosId, name: 'Gaming Mouse', count: 5, priceMin: 30, priceMax: 100, imgKeyword: 'mouse' },
    { catId: catPerifericosId, name: 'Teclado Mecánico', count: 5, priceMin: 80, priceMax: 200, imgKeyword: 'keyboard' },
    { catId: catSmartphonesId, name: 'Galaxy Phone', count: 5, priceMin: 600, priceMax: 1300, imgKeyword: 'samsung' },
    { catId: catSmartphonesId, name: 'iPhone Model', count: 5, priceMin: 700, priceMax: 1400, imgKeyword: 'iphone' },
    { catId: catAccesoriosId, name: 'Funda Protectora', count: 10, priceMin: 10, priceMax: 50, imgKeyword: 'case' },
    { catId: catBatidorasId, name: 'Batidora Max', count: 5, priceMin: 40, priceMax: 150, imgKeyword: 'blender' },
    { catId: catCafeterasId, name: 'Cafetera Express', count: 5, priceMin: 100, priceMax: 500, imgKeyword: 'coffee' },
    { catId: catHombreId, name: 'Camiseta Casual', count: 10, priceMin: 15, priceMax: 40, imgKeyword: 'tshirt' },
    { catId: catMujerId, name: 'Vestido Verano', count: 10, priceMin: 30, priceMax: 90, imgKeyword: 'dress' },
    { catId: catFitnessId, name: 'Pesas Set', count: 5, priceMin: 20, priceMax: 80, imgKeyword: 'weights' },
    { catId: catFitnessId, name: 'Yoga Mat', count: 5, priceMin: 15, priceMax: 40, imgKeyword: 'yoga' }
  ];

  console.log('Generando productos masivos...');

  const productIds = [];

  for (const gen of productGenerators) {
    if (!gen.catId) continue; // Skip if category not found

    for (let i = 1; i <= gen.count; i++) {
      const code = `SKU-${gen.name.replace(/\s+/g, '').toUpperCase()}-${i}`;
      const price = (Math.random() * (gen.priceMax - gen.priceMin) + gen.priceMin).toFixed(2);

      const product = {
        code: code,
        name: `${gen.name} ${i}`,
        description: `Descripción detallada para ${gen.name} modelo ${i}. Alta calidad garantizada.`,
        price: parseFloat(price),
        currency: 'USD',
        category_ID: gen.catId,
        active: true,
        // Usamos unsplash source con keywords y un random sig para evitar caché de imagenes iguales
        imageUrl: `https://source.unsplash.com/400x300/?${gen.imgKeyword}&sig=${Math.floor(Math.random() * 1000)}`
      };

      // Nota: unsplash source está deprecado a veces, usamos picsum o imágenes directas si es necesario, 
      // pero source.unsplash sigue sirviendo para prototipos rápidos con redirección.
      // Alternativa más estable: "https://images.unsplash.com/photo-..." pero requiere IDs fijos.
      // Usaremos una URL genérica con picsum para mayor estabilidad si unsplash falla, 
      // o unsplash con query params.
      product.imageUrl = `https://picsum.photos/seed/${code}/400/300`;

      const id = await ensure(Products, { code: product.code }, product);
      productIds.push(id);
    }
  }
  console.log('Productos cargados.');

  // --- STOCKS ---
  console.log('Cargando stocks...');
  // Asignar stock a la Tienda Central (shopCentralId) para TODOS los productos generados
  for (const pid of productIds) {
    await ensure(Stocks, { shop_ID: shopCentralId, product_ID: pid }, {
      shop_ID: shopCentralId,
      product_ID: pid,
      quantity: Math.floor(Math.random() * 100) + 5
    });
  }
  console.log('Stocks cargados.');

  console.log('Seed data upserted completado con éxito (Categorías y Usuarios actualizados).');
}

run().then(() => process.exit(0)).catch((err) => {
  console.error(err);
  process.exit(1);
});
