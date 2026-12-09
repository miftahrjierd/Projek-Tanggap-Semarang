import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../../config/env.js'
import { badRequest, HttpError, notFound, unauthorized } from '../../utils/httpError.js'
import {
  countAdmins,
  createAdmin,
  deleteAdminById,
  findAdminAuthById,
  findAdminById,
  findAdminByUsername,
  insertAuditLog,
  isTokenRevoked,
  listAdmins,
  revokeTokenJti,
  updateAdminPassword,
} from './auth.repository.js'

const TOKEN_LIFETIME_SECONDS = 8 * 3600
const MAX_FAILED_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60_000

// Pengunci sementara per username (lintas IP/VPN) untuk mencegah brute-force nebak password.
const failedLogins = new Map() // normalizedUsername -> { count, lockedUntil }

// Hash tiruan: supaya waktu respons sama baik username ada maupun tidak.
const DUMMY_HASH = bcrypt.hashSync('tidak-dipakai', 10)

export function login(username, password) {
  const cleanUser = String(username ?? '').trim()
  const lockKey = cleanUser.toLowerCase()
  const now = Date.now()
  const state = failedLogins.get(lockKey)

  if (state && state.lockedUntil > now) {
    const minutesLeft = Math.max(1, Math.ceil((state.lockedUntil - now) / 60_000))
    throw new HttpError(429, `Terlalu banyak percobaan gagal. Coba lagi dalam ${minutesLeft} menit.`)
  }

  const admin = findAdminByUsername(cleanUser)
  const ok = bcrypt.compareSync(String(password ?? ''), admin?.password_hash ?? DUMMY_HASH)
  if (!admin || !ok) {
    const nextCount = state && state.lockedUntil > 0 && state.lockedUntil <= now ? 1 : (state?.count ?? 0) + 1
    const lockedUntil = nextCount >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_MS : 0
    failedLogins.set(lockKey, { count: nextCount, lockedUntil })
    if (failedLogins.size > 5000) {
      for (const [k, v] of failedLogins) if (v.lockedUntil && v.lockedUntil <= now) failedLogins.delete(k)
    }
    insertAuditLog({
      adminId: null,
      action: 'login_gagal',
      targetId: cleanUser.slice(0, 64) || '(kosong)',
      detail: lockedUntil ? `Gagal ${nextCount}x — akun dikunci 15 menit` : `Percobaan gagal ke-${nextCount}`,
    })
    if (lockedUntil) {
      throw new HttpError(429, 'Terlalu banyak percobaan gagal. Akun dikunci sementara selama 15 menit.')
    }
    throw unauthorized('Nama pengguna atau kata sandi salah.')
  }

  failedLogins.delete(lockKey)
  const jti = crypto.randomUUID()
  const token = jwt.sign({ sub: admin.id, jti }, env.jwtSecret, { expiresIn: TOKEN_LIFETIME_SECONDS })
  return { token, maxAge: TOKEN_LIFETIME_SECONDS, admin: { id: admin.id, username: admin.username, name: admin.name } }
}

/** Mengembalikan data moderator bila token sah dan belum di-revoke, selain itu null. */
export function verifyToken(token) {
  try {
    const payload = jwt.verify(token, env.jwtSecret)
    if (payload.jti && isTokenRevoked(payload.jti)) return null
    return findAdminById(payload.sub) ?? null
  } catch {
    return null
  }
}

/** Mencabut token JWT yang masih aktif agar tidak bisa dipakai lagi setelah keluar. */
export function logoutToken(token) {
  if (!token) return
  try {
    const payload = jwt.verify(token, env.jwtSecret)
    if (payload.jti && payload.exp) revokeTokenJti(payload.jti, payload.exp)
  } catch {
    // token sudah tidak valid atau kedaluwarsa, abaikan
  }
}

/** Mengganti kata sandi moderator yang sedang login. */
export function changePassword(adminId, currentPassword, newPassword) {
  const cur = String(currentPassword ?? '')
  const next = String(newPassword ?? '')
  if (next.length < 8) throw badRequest('Kata sandi baru minimal 8 karakter.')
  if (next.length > 128) throw badRequest('Kata sandi baru maksimal 128 karakter.')

  const admin = findAdminAuthById(adminId)
  if (!admin || !bcrypt.compareSync(cur, admin.password_hash)) {
    throw unauthorized('Kata sandi saat ini tidak sesuai.')
  }

  updateAdminPassword(adminId, bcrypt.hashSync(next, 10))
  insertAuditLog({ adminId, action: 'ganti_sandi', detail: 'Moderator mengganti kata sandi akun.' })
  return { ok: true }
}

export const listAllAdmins = () => listAdmins()

/** Menambahkan akun moderator baru. */
export function addAdmin(actorId, body = {}) {
  const username = String(body.username ?? '').trim().toLowerCase()
  const name = String(body.name ?? '').trim().slice(0, 80)
  const password = String(body.password ?? '')

  if (!/^[a-z0-9_.-]{3,32}$/.test(username)) {
    throw badRequest('Nama pengguna harus 3–32 karakter (huruf kecil, angka, titik, atau garis bawah).')
  }
  if (name.length < 2) throw badRequest('Nama lengkap minimal 2 karakter.')
  if (password.length < 8) throw badRequest('Kata sandi minimal 8 karakter.')
  if (findAdminByUsername(username)) throw badRequest(`Nama pengguna "${username}" sudah dipakai.`)

  const created = createAdmin({ username, name, passwordHash: bcrypt.hashSync(password, 10) })
  insertAuditLog({ adminId: actorId, action: 'tambah_moderator', targetId: username, detail: `Menambahkan ${name}` })
  return created
}

/** Menghapus akun moderator lain (tidak boleh menghapus diri sendiri atau akun terakhir). */
export function removeAdmin(actorId, rawTargetId) {
  const targetId = Number(rawTargetId)
  if (!Number.isInteger(targetId)) throw badRequest('ID moderator tidak valid.')
  if (targetId === actorId) throw badRequest('Kamu tidak bisa menghapus akun yang sedang kamu pakai.')
  if (countAdmins() <= 1) throw badRequest('Harus tersisa minimal satu akun moderator.')

  const target = findAdminById(targetId)
  if (!target) throw notFound('Akun moderator tidak ditemukan.')

  deleteAdminById(targetId)
  insertAuditLog({
    adminId: actorId,
    action: 'hapus_moderator',
    targetId: target.username,
    detail: `Menghapus moderator ${target.name}`,
  })
  return { ok: true }
}
