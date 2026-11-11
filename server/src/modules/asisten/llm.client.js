// Pemanggil model AI lewat format OpenAI "chat completions" (didukung Gemini, OpenAI, Groq, dll).
// Mendukung jawaban utuh (chat) dan jawaban mengalir per potongan (streamChat).
import { env } from '../../config/env.js'

const TIMEOUT_MS = 25_000

export const llmConfigured = () => Boolean(env.llm.apiKey)

async function request(messages, stream, signal) {
  const res = await fetch(`${env.llm.baseUrl}/chat/completions`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.llm.apiKey}` },
    body: JSON.stringify({
      model: env.llm.model,
      messages,
      stream,
      temperature: 0.3,
      max_tokens: 900,
    }),
  })
  if (!res.ok) throw new Error(`Layanan AI membalas ${res.status}: ${(await res.text()).slice(0, 200)}`)
  return res
}

/** Jawaban utuh. */
export async function chat(messages) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const data = await (await request(messages, false, controller.signal)).json()
    const text = data?.choices?.[0]?.message?.content?.trim()
    if (!text) throw new Error('Layanan AI tidak mengirim jawaban.')
    return text
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Jawaban mengalir. Memanggil onToken untuk tiap potongan teks yang tiba.
 * @param {(text: string) => void} onToken
 * @param {AbortSignal} [clientSignal] dibatalkan bila pengguna menutup koneksi
 * @returns {Promise<string>} seluruh teks jawaban
 */
export async function streamChat(messages, onToken, clientSignal) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  clientSignal?.addEventListener('abort', () => controller.abort())
  try {
    const res = await request(messages, true, controller.signal)
    const decoder = new TextDecoder()
    let buffer = ''
    let full = ''
    for await (const chunk of res.body) {
      buffer += decoder.decode(chunk, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''
      for (const line of lines) {
        if (!line.startsWith('data:')) continue
        const payload = line.slice(5).trim()
        if (!payload || payload === '[DONE]') continue
        try {
          const token = JSON.parse(payload)?.choices?.[0]?.delta?.content
          if (token) {
            full += token
            onToken(token)
          }
        } catch {
          // potongan tidak lengkap: abaikan
        }
      }
    }
    if (!full.trim()) throw new Error('Layanan AI tidak mengirim jawaban.')
    return full.trim()
  } finally {
    clearTimeout(timer)
  }
}
