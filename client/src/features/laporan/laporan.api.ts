import { http } from '@/lib/http'
import type { PublicReportStatus } from '@/lib/types'
import type { NewReport } from './laporan.types'

/** POST /api/reports (multipart/form-data). Foto bersifat opsional. */
export function createReport(data: NewReport, photo?: File | null) {
  const form = new FormData()
  form.append('hazard', data.hazard)
  form.append('lat', String(data.lat))
  form.append('lng', String(data.lng))
  form.append('place', data.place)
  form.append('description', data.description)
  form.append('phone', data.phone)
  if (photo) form.append('photo', photo)
  return http<{ id: string; status: 'menunggu' }>('/reports', {
    method: 'POST',
    body: form,
  })
}

/** GET /api/reports/:id — lacak status laporan warga tanpa login. */
export function trackReport(id: string) {
  return http<PublicReportStatus>(`/reports/${encodeURIComponent(id.trim().toUpperCase())}`)
}
