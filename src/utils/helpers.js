const ALLOWED_SORT_FIELDS = ['id', 'nombre', 'categoria', 'metal', 'precio', 'stock'];

export function parsePagination(query) {
  const limit = Math.max(1, Math.min(Number(query.limits) || 10, 50));
  const page = Math.max(1, Number(query.page) || 1);
  return { limit, page, offset: (page - 1) * limit };
}

export function parseOrderBy(orderByRaw = 'id_ASC') {
  const [fieldRaw, directionRaw] = orderByRaw.split('_');
  const field = ALLOWED_SORT_FIELDS.includes(fieldRaw) ? fieldRaw : 'id';
  const direction = directionRaw && directionRaw.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
  return { field, direction };
}

export function buildHateoas(basePath, items, { total, limit, page, orderBy }) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const links = {
    self: `${basePath}?limits=${limit}&page=${page}&order_by=${orderBy}`
  };
  if (page < totalPages) {
    links.next = `${basePath}?limits=${limit}&page=${page + 1}&order_by=${orderBy}`;
  }
  if (page > 1) {
    links.prev = `${basePath}?limits=${limit}&page=${page - 1}&order_by=${orderBy}`;
  }

  const results = items.map((item) => ({
    ...item,
    links: {
      self: `${basePath}/${item.id}`
    }
  }));

  return {
    total,
    limit,
    page,
    total_pages: totalPages,
    order_by: orderBy,
    links,
    results
  };
}
