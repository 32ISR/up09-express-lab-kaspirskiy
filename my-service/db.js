const Database = require('better-sqlite3');
const db = new Database('library.db');

// Включаем поддержку внешних ключей
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT "user",
    createdAT TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS books(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    genry TEXT NOT NULL,
    year INTEGER NOT NULL,
    createdBy INTEGER DEFAULT 0,
    createdAT TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (createdBy) REFERENCES user(id)
  );

    CREATE TABLE IF NOT EXISTS reviev (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bookId INTEGER NOT NULL,
    userId INTEGER NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    createdAT TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (bookId) REFERENCES book(id),
    FOREIGN KEY (userId) REFERENCES user(id)
  );
`);
 
