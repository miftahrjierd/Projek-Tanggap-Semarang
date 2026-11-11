import { http } from '@/lib/http'
import type { DisasterEvent } from '@/lib/types'

export type EventsResponse = {
  fetchedAt: string | null
  /** BMKG gagal, server memakai data terakhir. */
  stale: boolean
  /** BMKG gagal dan belum pernah berhasil: daftar gempa kosong. */
  quakeUnavailable: boolean
  events: DisasterEvent[]
}

export const getEvents = () => http<EventsResponse>('/events')
