// Pembungkus fetch untuk semua panggilan ke backend (/api).
// Satu tempat untuk: alamat dasar, token moderator, dan pesan galat dari server ({ error: "..." }).

const BASE = '/api'
const TOKEN_KEY = 'tanggap-admin-token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token: string | null) =>
  token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY)

/** Galat dari server. `status` 401 berarti sesi moderator berakhir. */
export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

type Options = Omit<RequestInit, 'body'> & { body?: unknown; auth?: boolean }

/** Kirim JSON (atau FormData bila body berupa FormData). `auth: true` menyertakan token moderator. */
export async function http<T>(path: string, { body, auth, headers, ...init }: Options = {}): Promise<T> {
  const finalHeaders: Record<string, string> = { ...(headers as Record<string, string>) }
  let payload: BodyInit | undefined
  if (body instanceof FormData) payload = body
  else if (body !== undefined) {
    finalHeaders['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }
  if (auth) {
    const token = getToken()
    if (token) finalHeaders.Authorization = `Bearer ${token}`
  }

  const res = await fetch(BASE + path, { ...init, headers: finalHeaders, body: payload })
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, data?.error ?? `Server membalas ${res.status}.`)
  return data as T
}
