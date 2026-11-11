// Struktur tabel. Dipanggil sekali saat server menyala (aman diulang: IF NOT EXISTS).
import { db } from './connection.js'

export function createSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      username      TEXT NOT NULL UNIQUE,
      name          TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS reports (
      id          TEXT PRIMARY KEY,
      hazard      TEXT NOT NULL,
      lat         REAL NOT NULL,
      lng         REAL NOT NULL,
      place       TEXT NOT NULL,
      description TEXT NOT NULL,
      phone       TEXT NOT NULL DEFAULT '',
      photo_path  TEXT,
      similar     INTEGER NOT NULL DEFAULT 0,
      status      TEXT NOT NULL DEFAULT 'menunggu',
      reason      TEXT,
      note        TEXT,
      created_at  TEXT NOT NULL,
      decided_at  TEXT,
      decided_by  INTEGER REFERENCES admins(id)
    );

    CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status, created_at);
  `)
}
