import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../../config/env.js'
import { unauthorized } from '../../utils/httpError.js'
import { findAdminById, findAdminByUsername } from './auth.repository.js'

const TOKEN_LIFETIME = '8h'

// Hash tiruan: supaya waktu respons sama baik username ada maupun tidak.
const DUMMY_HASH = bcrypt.hashSync('tidak-dipakai', 10)

export function login(username, password) {
  const admin = findAdminByUsername(String(username ?? '').trim())
  const ok = bcrypt.compareSync(String(password ?? ''), admin?.password_hash ?? DUMMY_HASH)
  if (!admin || !ok) throw unauthorized('Nama pengguna atau kata sandi salah.')

  const token = jwt.sign({ sub: admin.id }, env.jwtSecret, { expiresIn: TOKEN_LIFETIME })
  return { token, admin: { id: admin.id, username: admin.username, name: admin.name } }
}

/** Mengembalikan data moderator bila token sah, selain itu null. */
export function verifyToken(token) {
  try {
    const { sub } = jwt.verify(token, env.jwtSecret)
    return findAdminById(sub) ?? null
  } catch {
    return null
  }
}
