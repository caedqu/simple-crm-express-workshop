const { query } = require('../database/connection');

function findByCustomerId(customerId) {
  return query(
    'SELECT * FROM interactions WHERE customer_id = ? ORDER BY interaction_date DESC',
    [customerId]
  );
}

function create(customerId, { description, interactionDate }) {
  const result = query(
    'INSERT INTO interactions (customer_id, description, interaction_date) VALUES (?, ?, ?)',
    [customerId, description, interactionDate]
  );
  const rows = query('SELECT * FROM interactions WHERE id = ?', [result.lastInsertRowid]);
  return rows[0];
}

module.exports = {
  findByCustomerId,
  create,
};
