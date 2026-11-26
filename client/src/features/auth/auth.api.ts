import { http } from '@/lib/http'
import type { Admin } from '@/lib/types'

export type AdminAccount = Admin & { createdAt?: string }

export const loginRequest = (username: string, password: string) =>
  http<{ admin: Admin }>('/auth/login', { method: 'POST', body: { username, password } })

export const logoutRequest = () => http<{ ok: boolean }>('/auth/logout', { method: 'POST', auth: true })

export const changePasswordRequest = (currentPassword: string, newPassword: string) =>
  http<{ ok: boolean }>('/auth/password', {
    method: 'POST',
    body: { currentPassword, newPassword },
    auth: true,
  })

export const fetchMe = () => http<{ admin: Admin }>('/auth/me', { auth: true })

export const listAdminsRequest = () => http<AdminAccount[]>('/auth/admins', { auth: true })

export const createAdminRequest = (username: string, name: string, password: string) =>
  http<AdminAccount>('/auth/admins', {
    method: 'POST',
    body: { username, name, password },
    auth: true,
  })

export const deleteAdminRequest = (id: number) =>
  http<{ ok: boolean }>(`/auth/admins/${id}`, { method: 'DELETE', auth: true })
