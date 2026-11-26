// Pembungkus fetch untuk semua panggilan ke backend (/api).
// Sesi moderator memakai cookie HttpOnly (dikirim otomatis lewat credentials: 'same-origin').

const BASE = '/api'

/** Galat dari server. `status` 401 berarti sesi moderator berakhir. */
export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

type Options = Omit<RequestInit, 'body'> & { body?: unknown; auth?: boolean }

/** Kirim JSON (atau FormData bila body berupa FormData). */
export async function http<T>(path: string, { body, auth: _auth, headers, ...init }: Options = {}): Promise<T> {
  const finalHeaders: Record<string, string> = { ...(headers as Record<string, string>) }
  let payload: BodyInit | undefined
  if (body instanceof FormData) payload = body
  else if (body !== undefined) {
    finalHeaders['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const res = await fetch(BASE + path, {
    ...init,
    credentials: 'same-origin',
    headers: finalHeaders,
    body: payload,
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, data?.error ?? `Server membalas ${res.status}.`)
  return data as T
}
