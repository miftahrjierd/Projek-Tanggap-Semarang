import L from 'leaflet'
import { SEMARANG_BOUNDS } from '@shared/semarang.js'

/** Batas Kota Semarang sebagai Leaflet bounds. */
export const SEMARANG = L.latLngBounds(
  SEMARANG_BOUNDS[0] as [number, number],
  SEMARANG_BOUNDS[1] as [number, number],
)

export const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
