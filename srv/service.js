const cds = require('@sap/cds');

module.exports = cds.service.impl(async (srv) => {
  const { SELECT } = cds;
  const { Products, Categories } = srv.entities;

  // Generar código secuencial PROD-0001...
  srv.before('CREATE', 'Products', async (req) => {
    if (req.data.code) return;

    const tx = cds.transaction(req);
    const lastProduct = await tx.run(
      SELECT.one.from(Products).orderBy({ code: 'desc' })
    );

    let nextNumber = 1;
    if (lastProduct && lastProduct.code) {
      const match = lastProduct.code.match(/(\d+)$/);
      if (match) nextNumber = parseInt(match[1], 10) + 1;
    }

    req.data.code = `PROD-${nextNumber.toString().padStart(4, '0')}`;
  });

  // Filtro jerárquico: incluir descendientes al filtrar category_ID
  srv.before('READ', 'Products', async (req) => {
    const { SELECT } = req.query;
    if (!SELECT || !SELECT.where) return;

    const where = SELECT.where;
    let catIdx = -1;

    for (let i = 0; i < where.length - 2; i++) {
      if (where[i].ref && where[i].ref[0] === 'category_ID' && where[i + 1] === '=') {
        catIdx = i;
        break;
      }
    }
    if (catIdx === -1) return;

    const valNode = where[catIdx + 2];
    const parentId = valNode.val || valNode;

    const allCats = await cds.transaction(req).run(
      SELECT.from(Categories).columns('ID', 'parent_ID')
    );

    const getDescendants = (pid) => {
      const children = allCats.filter(c => c.parent_ID === pid).map(c => c.ID);
      return children.reduce((acc, child) => acc.concat(child, getDescendants(child)), []);
    };

    const descendantIds = getDescendants(parentId);
    if (descendantIds.length) {
      const allIds = [parentId, ...descendantIds];
      where[catIdx + 1] = 'in';
      where[catIdx + 2] = { list: allIds.map(id => ({ val: id })) };
    }
  });
});
