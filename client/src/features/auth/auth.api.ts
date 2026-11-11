import { http } from '@/lib/http'
import type { Admin } from '@/lib/types'

export const loginRequest = (username: string, password: string) =>
  http<{ token: string; admin: Admin }>('/auth/login', { method: 'POST', body: { username, password } })

export const fetchMe = () => http<{ admin: Admin }>('/auth/me', { auth: true })
