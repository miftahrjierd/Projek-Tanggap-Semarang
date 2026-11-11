import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getToken, setToken } from '@/lib/http'
import type { Admin } from '@/lib/types'
import { fetchMe, loginRequest } from './auth.api'

export type AuthValue = {
  admin: Admin | null
  /** True selama token tersimpan sedang diperiksa ke server. */
  checking: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [checking, setChecking] = useState(Boolean(getToken()))

  // Pulihkan sesi dari token yang tersimpan.
  useEffect(() => {
    if (!getToken()) return
    fetchMe()
      .then((r) => setAdmin(r.admin))
      .catch(() => setToken(null))
      .finally(() => setChecking(false))
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const res = await loginRequest(username, password)
    setToken(res.token)
    setAdmin(res.admin)
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setAdmin(null)
  }, [])

  const value = useMemo(() => ({ admin, checking, login, logout }), [admin, checking, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
