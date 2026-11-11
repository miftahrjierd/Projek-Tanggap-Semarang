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

export const pinIcon = L.divIcon({
  html: `<svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true"><path d="M18 43s15-13.6 15-25A15 15 0 0 0 3 18c0 11.4 15 25 15 25Z" style="fill:var(--color-primary)" stroke="#fff" stroke-width="2"/><circle cx="18" cy="18" r="5.5" fill="#fff"/></svg>`,
  className: 'map-marker',
  iconSize: [36, 44],
  iconAnchor: [18, 43],
})
