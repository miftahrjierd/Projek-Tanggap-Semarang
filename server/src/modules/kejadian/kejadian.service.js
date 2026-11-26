import { approvedAsEvents } from '../laporan/laporan.service.js'
import { getQuakes } from './bmkg.client.js'
import { getWeatherAlerts } from './bmkg.weather.js'
import { sampleEvents } from './kejadian.samples.js'

/**
 * Semua kejadian untuk peta Pantau:
 * gempa BMKG dekat Semarang + peringatan dini cuaca BMKG + laporan warga disetujui + data contoh.
 */
export async function listEvents() {
  const [bmkg, weather] = await Promise.all([getQuakes(), getWeatherAlerts()])
  return {
    fetchedAt: bmkg.fetchedAt,
    stale: bmkg.quakes !== null && bmkg.stale,
    quakeUnavailable: bmkg.quakes === null,
    events: [...(bmkg.quakes ?? []), ...weather, ...approvedAsEvents(), ...sampleEvents()],
  }
}
