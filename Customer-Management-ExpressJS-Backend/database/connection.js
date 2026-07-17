const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const isTest = process.env.NODE_ENV === 'test';
const dataDir = path.join(__dirname, '..', 'data');

if (!isTest && !fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Tests use an isolated in-memory DB so they never touch data/crm.db
const dbPath = isTest
  ? ':memory:'
  : process.env.DB_PATH || path.join(dataDir, 'crm.db');

const db = new Database(dbPath);

db.pragma('foreign_keys = ON');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schemaSql);

/**
 * Ejecuta SQL con placeholders `?`.
 * SELECT → array de filas; INSERT/UPDATE/DELETE → { lastInsertRowid, changes }.
 */
function query(sql, params = []) {
  const stmt = db.prepare(sql);
  const isSelect = /^\s*SELECT/i.test(sql);
  if (isSelect) {
    return stmt.all(...params);
  }
  const info = stmt.run(...params);
  return {
    lastInsertRowid: Number(info.lastInsertRowid),
    changes: info.changes,
  };
}

module.exports = { db, query };
