import { renderToStaticMarkup } from 'react-dom/server'
import L from 'leaflet'
import Icon, { type IconName } from '@/components/icons/Icon'
import { STATUS_META } from '@/components/ui/StatusBadge'
import type { Status } from '@/lib/types'

export type MapPoint = {
  id: string
  lat: number
  lng: number
  icon: IconName
  status?: Status
  label: string
  isNew?: boolean
}

export type FacilityPoint = {
  id: string
  type: 'faskes' | 'posko'
  name: string
  address: string
  phone: string
  note: string
  lat: number
  lng: number
}

export function markerIcon(p: MapPoint, selected: boolean) {
  const color = p.status ? STATUS_META[p.status].hex : 'var(--color-primary)'
  const size = 34
  const html = `<span class="map-marker__dot" style="background:${color}">${renderToStaticMarkup(
    <Icon name={p.icon} size={18} />,
  )}</span>`
  return L.divIcon({
    html,
    className: `map-marker ${selected ? 'map-marker--selected' : ''} ${
      p.isNew ? 'map-marker--new' : ''
    }`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

export function facilityIcon(type: 'faskes' | 'posko') {
  const bg = type === 'faskes' ? '#0f766e' : '#1d4ed8'
  const glyph =
    type === 'faskes'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>'
  return L.divIcon({
    html: `<span class="map-marker__dot" style="background:${bg};border-radius:8px">${glyph}</span>`,
    className: 'map-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  })
}

export const pinIcon = L.divIcon({
  html: `<svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true"><path d="M18 43s15-13.6 15-25A15 15 0 0 0 3 18c0 11.4 15 25 15 25Z" style="fill:var(--color-primary)" stroke="#fff" stroke-width="2"/><circle cx="18" cy="18" r="5.5" fill="#fff"/></svg>`,
  className: 'map-marker',
  iconSize: [36, 44],
  iconAnchor: [18, 43],
})
