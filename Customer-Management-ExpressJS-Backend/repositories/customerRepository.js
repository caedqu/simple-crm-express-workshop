const { query } = require('../database/connection');

function findAll(filters = {}) {
  let sql = 'SELECT * FROM customers WHERE 1=1';
  const params = [];

  if (filters.name) {
    sql += ' AND name LIKE ?';
    params.push(`%${filters.name}%`);
  }

  if (filters.minSalary != null && filters.maxSalary != null) {
    sql += ' AND salary BETWEEN ? AND ?';
    params.push(filters.minSalary, filters.maxSalary);
  }

  sql += ' ORDER BY id ASC';
  return query(sql, params);
}

function findById(id) {
  const rows = query('SELECT * FROM customers WHERE id = ?', [id]);
  return rows[0] || null;
}

function create({ name, address, salary }) {
  const result = query(
    'INSERT INTO customers (name, address, salary) VALUES (?, ?, ?)',
    [name, address, salary]
  );
  return findById(result.lastInsertRowid);
}

function update(id, { name, address, salary }) {
  query(
    'UPDATE customers SET name = ?, address = ?, salary = ? WHERE id = ?',
    [name, address, salary, id]
  );
  return findById(id);
}

function remove(id) {
  query('DELETE FROM interactions WHERE customer_id = ?', [id]);
  const result = query('DELETE FROM customers WHERE id = ?', [id]);
  return result.changes > 0;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
