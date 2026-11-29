// Mengambil daftar kejadian dari GET /api/events dan menentukan kondisi data untuk UI.
import { useCallback, useEffect, useRef, useState } from 'react'
import type { DisasterEvent } from '@/lib/types'
import { getEvents, type EventsResponse } from './kejadian.api'

export type FeedState = 'memuat' | 'normal' | 'kosong' | 'galat' | 'offline' | 'cadangan'

export const POLL_MINUTES = 5
const CACHE_KEY = 'tanggap-semarang-kejadian-v1'

export type Feed = {
  state: FeedState
  events: DisasterEvent[]
  fetchedAt: Date | null
  quakeUnavailable: boolean
  refreshing: boolean
  refresh: () => void
}

/** Menambahkan minutesAgo (dihitung dari `time`) lalu mengurutkan dari yang terbaru. */
function withAge(events: DisasterEvent[], now: number) {
  return events
    .map((e) => ({
      ...e,
      minutesAgo: e.time ? Math.max(0, Math.floor((now - Date.parse(e.time)) / 60_000)) : 0,
    }))
    .sort((a, b) => a.minutesAgo - b.minutesAgo)
}

function readCache(): EventsResponse | null {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null')
  } catch {
    return null
  }
}

export function useEvents(): Feed {
  const [data, setData] = useState<EventsResponse | null>(readCache)
  const [state, setState] = useState<FeedState>('memuat')
  const [refreshing, setRefreshing] = useState(false)
  const [now, setNow] = useState(Date.now())
  // ID kejadian yang sudah pernah dilihat, untuk menandai kejadian "Baru".
  const seen = useRef<Set<string> | null>(data ? new Set(data.events.map((e) => e.id)) : null)

  const load = useCallback(async () => {
    setRefreshing(true)
    try {
      const fresh = await getEvents()
      const before = seen.current
      fresh.events = fresh.events.map((e) => ({ ...e, isNew: !!before && !before.has(e.id) }))
      seen.current = new Set(fresh.events.map((e) => e.id))

      // Kirim notifikasi browser bila ada kejadian baru berstatus Awas dan izin sudah diberikan.
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        for (const ev of fresh.events) {
          if (ev.isNew && ev.status === 'awas') {
            new Notification(`Peringatan AWAS: ${ev.title}`, {
              body: `${ev.place} · ${ev.source}`,
              icon: '/logos/tanggap.png',
            })
          }
        }
      }

      localStorage.setItem(CACHE_KEY, JSON.stringify(fresh))
      setData(fresh)
      if (fresh.stale) setState('cadangan')
      else setState(fresh.events.length ? 'normal' : 'kosong')
    } catch {
      // Server tidak bisa dihubungi: pakai data terakhir di perangkat bila ada.
      const cached = readCache()
      setData(cached)
      if (!navigator.onLine) setState('offline')
      else setState(cached ? 'cadangan' : 'galat')
    } finally {
      setRefreshing(false)
      setNow(Date.now())
    }
  }, [])

  useEffect(() => {
    load()
    const poll = setInterval(load, POLL_MINUTES * 60_000)
    const tick = setInterval(() => setNow(Date.now()), 60_000) // perbarui "x menit lalu"
    window.addEventListener('online', load)

    // Real-time SSE: muat ulang otomatis saat ada laporan baru disetujui / ditandai selesai.
    let es: EventSource | null = null
    if (typeof EventSource !== 'undefined') {
      es = new EventSource('/api/events/stream')
      es.addEventListener('events-updated', () => {
        void load()
      })
    }

    return () => {
      clearInterval(poll)
      clearInterval(tick)
      window.removeEventListener('online', load)
      es?.close()
    }
  }, [load])

  return {
    state,
    events: withAge(data?.events ?? [], now),
    fetchedAt: data?.fetchedAt ? new Date(data.fetchedAt) : null,
    quakeUnavailable: data?.quakeUnavailable ?? false,
    refreshing,
    refresh: load,
  }
}
