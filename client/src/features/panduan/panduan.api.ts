import { ApiError, http } from '@/lib/http'
import { findGuides, isUrgent } from '@shared/firstaid/match.js'
import type { AnswerMode, AssistantMeta, ChatMessage } from './panduan.types'

export const MAX_HISTORY = 12

export const getAssistantStatus = () => http<{ aiEnabled: boolean }>('/assistant')

export type StreamHandlers = {
  onMeta: (meta: AssistantMeta) => void
  onToken: (text: string) => void
  onReset: () => void
  onDone: (mode: Exclude<AnswerMode, 'offline'>) => void
}

/** Galat yang dikirim server di tengah stream (event `error`). */
export class StreamError extends Error {}

/** Ubah satu blok SSE ("event: x\ndata: {...}") menjadi pasangan nama dan data. */
function parseBlock(block: string): { event: string; data: any } | null {
  let event = 'message'
  const data: string[] = []
  for (const line of block.split('\n')) {
    if (line.startsWith('event:')) event = line.slice(6).trim()
    else if (line.startsWith('data:')) data.push(line.slice(5).replace(/^ /, ''))
  }
  if (!data.length) return null
  try {
    return { event, data: JSON.parse(data.join('\n')) }
  } catch {
    return null
  }
}

function dispatch(event: string, data: any, h: StreamHandlers) {
  if (event === 'meta') {
    h.onMeta({
      urgent: Boolean(data.urgent),
      guideIds: data.guideIds ?? [],
      suggestions: data.suggestions ?? [],
    })
  } else if (event === 'token') h.onToken(String(data.text ?? ''))
  else if (event === 'reset') h.onReset()
  else if (event === 'done') h.onDone(data.mode === 'ai' ? 'ai' : 'panduan')
  else if (event === 'error') throw new StreamError(data.error ?? 'Asisten sedang bermasalah. Coba lagi.')
}

/**
 * POST /api/assistant/stream lewat fetch + ReadableStream (EventSource tidak bisa POST).
 * Galat sebelum stream (400/429) dilempar sebagai ApiError; server mati sebagai TypeError.
 */
export async function streamAssistant(messages: ChatMessage[], h: StreamHandlers, signal: AbortSignal) {
  const res = await fetch('/api/assistant/stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-MAX_HISTORY) }),
    signal,
  })
  if (!res.ok || !res.body) {
    const body = await res.json().catch(() => null)
    throw new ApiError(res.status, body?.error ?? `Server membalas ${res.status}.`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  for (;;) {
    const { done, value } = await reader.read()
    buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, '\n')
    let cut: number
    while ((cut = buffer.indexOf('\n\n')) !== -1) {
      const parsed = parseBlock(buffer.slice(0, cut))
      buffer = buffer.slice(cut + 2)
      if (parsed) dispatch(parsed.event, parsed.data, h)
    }
    if (done) break
  }
}

/** Jawaban cadangan di browser saat server tidak bisa dihubungi. */
export function offlineAnswer(messages: ChatMessage[]): { reply: string; meta: AssistantMeta } {
  const last = messages.filter((m) => m.role === 'user').at(-1)?.content ?? ''
  const guides = findGuides(last)
  return {
    reply: guides.length
      ? 'Kamu sedang offline. Ini panduan tersimpan yang paling sesuai.'
      : 'Kamu sedang offline dan belum ada panduan yang cocok. Pilih topik di samping, atau telepon 112 bila kondisinya berat.',
    meta: { urgent: isUrgent(last), guideIds: guides.map((g: { id: string }) => g.id), suggestions: [] },
  }
}
