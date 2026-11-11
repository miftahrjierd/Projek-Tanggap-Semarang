import { approvedAsEvents } from '../laporan/laporan.service.js'
import { getQuakes } from './bmkg.client.js'
import { sampleEvents } from './kejadian.samples.js'

/**
 * Semua kejadian untuk peta Pantau: gempa BMKG dekat Semarang + laporan warga yang disetujui + data contoh.
 * Bila BMKG gagal dan belum pernah berhasil, daftar gempa kosong dan `quakeUnavailable` bernilai true.
 */
export async function listEvents() {
  const bmkg = await getQuakes()
  return {
    fetchedAt: bmkg.fetchedAt,
    stale: bmkg.quakes !== null && bmkg.stale,
    quakeUnavailable: bmkg.quakes === null,
    events: [...(bmkg.quakes ?? []), ...approvedAsEvents(), ...sampleEvents()],
  }
}
