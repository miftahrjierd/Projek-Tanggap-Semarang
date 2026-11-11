import { badRequest } from '../../utils/httpError.js'

const MAX_MESSAGES = 12
const MAX_LENGTH = 1000

/** Hanya role user/assistant, dibatasi jumlah dan panjangnya. Pesan terakhir harus dari pengguna. */
export function cleanMessages(input) {
  const messages = Array.isArray(input)
    ? input
        .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string')
        .slice(-MAX_MESSAGES)
        .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_LENGTH) }))
    : []
  const last = messages.at(-1)
  if (last?.role !== 'user' || !last.content.trim()) throw badRequest('Tulis pertanyaan terlebih dahulu.')
  return messages
}
