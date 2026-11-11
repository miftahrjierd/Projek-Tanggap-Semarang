import { db } from '../../db/connection.js'

export const findAdminByUsername = (username) =>
  db.prepare('SELECT id, username, name, password_hash FROM admins WHERE username = ?').get(username)

export const findAdminById = (id) => db.prepare('SELECT id, username, name FROM admins WHERE id = ?').get(id)
