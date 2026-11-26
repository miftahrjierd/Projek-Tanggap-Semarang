// Struktur tabel dan migrasi ringan. Dipanggil sekali saat server menyala (aman diulang).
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
      severity    TEXT NOT NULL DEFAULT 'waspada',
      reason      TEXT,
      note        TEXT,
      created_at  TEXT NOT NULL,
      decided_at  TEXT,
      decided_by  INTEGER REFERENCES admins(id)
    );

    CREATE TABLE IF NOT EXISTS revoked_tokens (
      jti        TEXT PRIMARY KEY,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      admin_id   INTEGER REFERENCES admins(id),
      action     TEXT NOT NULL,
      target_id  TEXT,
      detail     TEXT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    );

    CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status, created_at);
    CREATE INDEX IF NOT EXISTS idx_reports_photo ON reports(photo_path);
    CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at DESC);
  `)

  // Migrasi aman untuk database lama yang belum memiliki kolom severity.
  const columns = db.prepare('PRAGMA table_info(reports)').all().map((c) => c.name)
  if (!columns.includes('severity')) {
    db.exec("ALTER TABLE reports ADD COLUMN severity TEXT NOT NULL DEFAULT 'waspada'")
  }
}
