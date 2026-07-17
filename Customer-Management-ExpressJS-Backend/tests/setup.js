/**
 * Test DB setup — SQLite in-memory, schema applied via connection.js,
 * helpers to reset / seed between tests.
 *
 * Require this module BEFORE requiring server.js so NODE_ENV=test
 * is set when the DB connection opens.
 *
 * Referencia: https://github.com/Serkanbyx/crud-user-api
 */

process.env.NODE_ENV = 'test';
process.env.RUN_SEED = 'false';

const { db, query } = require('../database/connection');
const { seedDatabase } = require('../database/seed');

function resetDatabase() {
  db.exec(`
    DELETE FROM interactions;
    DELETE FROM customers;
  `);

  const hasSequence = query(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'sqlite_sequence'"
  );
  if (hasSequence.length > 0) {
    db.exec("DELETE FROM sqlite_sequence WHERE name IN ('customers', 'interactions')");
  }
}

function insertCustomer({ name, address, salary }) {
  const result = query(
    'INSERT INTO customers (name, address, salary) VALUES (?, ?, ?)',
    [name, address, salary]
  );
  return query('SELECT * FROM customers WHERE id = ?', [result.lastInsertRowid])[0];
}

/** Reuses production seed data — only for tests, never via server startup. */
function seedTestData() {
  seedDatabase();
}

module.exports = {
  db,
  query,
  resetDatabase,
  insertCustomer,
  seedTestData,
};
