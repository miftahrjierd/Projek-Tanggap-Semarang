import { useCallback, useEffect, useRef, useState } from 'react'
import { MAX_HISTORY, offlineAnswer, streamAssistant } from './panduan.api'
import type { Turn } from './panduan.types'

const STORAGE_KEY = 'tanggap-panduan-percakapan'
export const MAX_LENGTH = 1000

function load(): Turn[] {
  try {
    const raw = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(raw) ? raw.map((t: Turn) => ({ ...t, streaming: false })) : []
  } catch {
    return []
  }
}

const newId = () => Math.random().toString(36).slice(2)

/** Seluruh logika percakapan: kirim, alirkan jawaban, berhenti, coba lagi, simpan riwayat. */
export default function useAssistantChat() {
  const [turns, setTurns] = useState<Turn[]>(load)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (sending) return
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(turns))
    } catch {
      // penyimpanan penuh atau dinonaktifkan: percakapan tetap jalan tanpa riwayat
    }
  }, [turns, sending])

  useEffect(() => () => abortRef.current?.abort(), [])

  /** `base` berakhir dengan pesan pengguna yang belum dijawab. */
  const run = useCallback(async (base: Turn[]) => {
    const id = newId()
    const controller = new AbortController()
    abortRef.current = controller
    const patch = (fn: (t: Turn) => Turn) =>
      setTurns((all) => all.map((t) => (t.id === id ? fn(t) : t)))
    const drop = () => setTurns((all) => all.filter((t) => t.id !== id))

    setTurns([...base, { id, role: 'assistant', content: '', streaming: true }])
    setError('')
    setSending(true)

    const history = base.slice(-MAX_HISTORY).map(({ role, content }) => ({ role, content }))
    try {
      await streamAssistant(
        history,
        {
          onMeta: (meta) => patch((t) => ({ ...t, meta })),
          onToken: (text) => patch((t) => ({ ...t, content: t.content + text })),
          onReset: () => patch((t) => ({ ...t, content: '' })),
          onDone: (mode) => patch((t) => ({ ...t, mode })),
        },
        controller.signal,
      )
      patch((t) => ({ ...t, streaming: false }))
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        // Berhenti: simpan teks yang sudah tampil, buang bila kosong.
        setTurns((all) =>
          all.flatMap((t) => (t.id !== id ? [t] : t.content ? [{ ...t, streaming: false }] : [])),
        )
      } else if (err instanceof TypeError) {
        const { reply, meta } = offlineAnswer(history)
        patch((t) => ({ ...t, content: reply, meta, mode: 'offline', streaming: false }))
      } else {
        drop()
        setError((err as Error).message)
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null
      setSending(false)
    }
  }, [])

  const send = useCallback(
    (question: string) => {
      const q = question.trim().slice(0, MAX_LENGTH)
      if (!q || sending) return
      void run([...turns, { id: newId(), role: 'user', content: q }])
    },
    [run, sending, turns],
  )

  const retry = useCallback(() => {
    if (!sending && turns.at(-1)?.role === 'user') void run(turns)
  }, [run, sending, turns])

  const stop = useCallback(() => abortRef.current?.abort(), [])

  const reset = useCallback(() => {
    abortRef.current?.abort()
    setTurns([])
    setError('')
    sessionStorage.removeItem(STORAGE_KEY)
  }, [])

  return { turns, sending, error, send, retry, stop, reset }
}
