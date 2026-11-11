// Mengubah baris database menjadi bentuk yang dikirim ke browser.
import { HAZARDS } from './laporan.validation.js'

/** Bentuk untuk moderator. Nomor HP pelapor tidak dikirim, hanya penanda ada/tidaknya. */
export const toReportDto = (row) => ({
  id: row.id,
  hazard: row.hazard,
  place: row.place,
  reporter: row.phone ? 'Warga, dengan nomor HP' : 'Warga, anonim',
  description: row.description,
  hasPhoto: Boolean(row.photo_path),
  photoUrl: row.photo_path ? `/uploads/${row.photo_path}` : null,
  hasPhone: Boolean(row.phone),
  lat: row.lat,
  lng: row.lng,
  similar: row.similar,
  status: row.status,
  createdAt: row.created_at,
  decidedAt: row.decided_at ?? undefined,
  reason: row.reason ?? undefined,
  note: row.note ?? undefined,
})

/** Laporan yang disetujui tampil sebagai kejadian di peta Pantau. */
export const toEventDto = (row) => ({
  id: row.id,
  hazard: row.hazard,
  title: HAZARDS[row.hazard],
  place: row.place,
  region: 'Kota Semarang',
  status: 'waspada', // penyederhanaan: laporan warga selalu berstatus Waspada
  lat: row.lat,
  lng: row.lng,
  source: 'Laporan warga, terverifikasi',
  facts: [{ label: 'Isi laporan', value: row.description }],
  guidance: ['Ikuti arahan petugas setempat.'],
  time: row.decided_at ?? row.created_at,
  photoUrl: row.photo_path ? `/uploads/${row.photo_path}` : undefined,
})
