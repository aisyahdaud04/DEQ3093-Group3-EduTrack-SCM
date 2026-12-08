const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const config = require('./config');

const root = path.join(__dirname, '..');

// Open the database. Create the tables when the file is new.
function openDb(dbPath = config.app.dbPath) {
  const db = new Database(dbPath);
  db.pragma('foreign_keys = ON');
  db.exec(fs.readFileSync(path.join(root, 'db', 'schema.sql'), 'utf8'));
  return db;
}

function seed(db) {
  db.exec(fs.readFileSync(path.join(root, 'db', 'seed.sql'), 'utf8'));
}

// `npm run db:init` creates and seeds a fresh database file.
if (require.main === module && process.argv.includes('--init')) {
  const db = openDb();
  if (db.prepare('SELECT COUNT(*) AS n FROM users').get().n === 0) {
    seed(db);
    console.log('Database created and seeded:', config.app.dbPath);
  } else {
    console.log('Database already has data, nothing done.');
  }
}

module.exports = { openDb, seed };
