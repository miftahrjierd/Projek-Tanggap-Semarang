import { db } from '../../db/connection.js'

export const findAdminByUsername = (username) =>
  db.prepare('SELECT id, username, name, password_hash FROM admins WHERE username = ?').get(username)

export const findAdminById = (id) => db.prepare('SELECT id, username, name FROM admins WHERE id = ?').get(id)

export const findAdminAuthById = (id) =>
  db.prepare('SELECT id, username, name, password_hash FROM admins WHERE id = ?').get(id)

export const listAdmins = () =>
  db.prepare('SELECT id, username, name, created_at AS createdAt FROM admins ORDER BY id ASC').all()

export const countAdmins = () => db.prepare('SELECT COUNT(*) AS n FROM admins').get().n

export const createAdmin = ({ username, name, passwordHash }) => {
  const info = db
    .prepare('INSERT INTO admins (username, name, password_hash) VALUES (?, ?, ?)')
    .run(username, name, passwordHash)
  return findAdminById(Number(info.lastInsertRowid))
}

export const deleteAdminById = (id) => db.prepare('DELETE FROM admins WHERE id = ?').run(id)

export const updateAdminPassword = (id, passwordHash) =>
  db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(passwordHash, id)

export const revokeTokenJti = (jti, expiresAt) => {
  db.prepare('DELETE FROM revoked_tokens WHERE expires_at <= ?').run(Math.floor(Date.now() / 1000))
  db.prepare('INSERT OR IGNORE INTO revoked_tokens (jti, expires_at) VALUES (?, ?)').run(jti, expiresAt)
}

export const isTokenRevoked = (jti) =>
  Boolean(db.prepare('SELECT 1 FROM revoked_tokens WHERE jti = ?').get(jti))

export const insertAuditLog = ({ adminId, action, targetId = null, detail = null }) =>
  db
    .prepare('INSERT INTO audit_logs (admin_id, action, target_id, detail) VALUES (?, ?, ?, ?)')
    .run(adminId, action, targetId, detail)

export const listAuditLogs = (limit = 50) =>
  db
    .prepare(
      `SELECT a.id, a.action, a.target_id AS targetId, a.detail, a.created_at AS createdAt,
              COALESCE(ad.username, 'sistem') AS actor
       FROM audit_logs a
       LEFT JOIN admins ad ON ad.id = a.admin_id
       ORDER BY a.id DESC
       LIMIT ?`,
    )
    .all(limit)
