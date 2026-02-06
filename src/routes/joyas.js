import { Router } from 'express';
import { query } from '../db.js';
import { buildHateoas, parseOrderBy, parsePagination } from '../utils/helpers.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { limit, page, offset } = parsePagination(req.query);
    const { field, direction } = parseOrderBy(req.query.order_by);
    const orderBy = `${field}_${direction}`;

    const totalResult = await query('SELECT COUNT(*) AS count FROM inventario');
    const total = Number(totalResult.rows[0].count) || 0;

    const listResult = await query(
      `SELECT * FROM inventario ORDER BY ${field} ${direction} LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    const basePath = req.baseUrl || '/joyas';
    const payload = buildHateoas(basePath, listResult.rows, { total, limit, page, orderBy });
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

router.get('/filtros', async (req, res, next) => {
  try {
    const conditions = [];
    const values = [];

    if (req.query.precio_min) {
      const precioMin = Number(req.query.precio_min);
      if (!Number.isNaN(precioMin)) {
        values.push(precioMin);
        conditions.push(`precio >= $${values.length}`);
      }
    }

    if (req.query.precio_max) {
      const precioMax = Number(req.query.precio_max);
      if (!Number.isNaN(precioMax)) {
        values.push(precioMax);
        conditions.push(`precio <= $${values.length}`);
      }
    }

    if (req.query.categoria) {
      values.push(req.query.categoria);
      conditions.push(`categoria = $${values.length}`);
    }

    if (req.query.metal) {
      values.push(req.query.metal);
      conditions.push(`metal = $${values.length}`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM inventario ${whereClause} ORDER BY id ASC`;

    const result = await query(sql, values);
    res.json({ total: result.rowCount, filters: req.query, results: result.rows });
  } catch (err) {
    next(err);
  }
});

export default router;
