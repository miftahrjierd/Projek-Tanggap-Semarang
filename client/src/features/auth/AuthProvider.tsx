import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Admin } from '@/lib/types'
import { fetchMe, loginRequest, logoutRequest } from './auth.api'

export type AuthValue = {
  admin: Admin | null
  /** True selama sesi cookie HttpOnly sedang diperiksa ke server. */
  checking: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [checking, setChecking] = useState(true)

  // Pulihkan sesi dari cookie HttpOnly (bila ada).
  useEffect(() => {
    fetchMe()
      .then((r) => setAdmin(r.admin))
      .catch(() => setAdmin(null))
      .finally(() => setChecking(false))
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const res = await loginRequest(username, password)
    setAdmin(res.admin)
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutRequest()
    } catch {
      // tetap bersihkan state lokal bila sesi sudah kedaluwarsa
    }
    setAdmin(null)
  }, [])

  const value = useMemo(() => ({ admin, checking, login, logout }), [admin, checking, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
