import { useMemo } from 'react'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import { SEMARANG_CENTER, inSemarang } from '@shared/semarang.js'
import { SEMARANG } from './bounds'
import { markerIcon, pinIcon, type MapPoint } from './markerIcons'
import SemarangLock from './SemarangLock'
import Focus from './Focus'
import ClickCatcher from './ClickCatcher'

export type { MapPoint }

export default function MapView({
  points = [],
  selectedId,
  onSelect,
  center,
  zoom = 13,
  focusZoom = 15,
  pin,
  onPick,
  label,
  className = '',
  extraAttribution,
}: {
  points?: MapPoint[]
  selectedId?: string | null
  onSelect?: (id: string) => void
  /** Kosongkan untuk menampilkan seluruh Kota Semarang. */
  center?: [number, number]
  zoom?: number
  focusZoom?: number
  pin?: [number, number] | null
  onPick?: (lat: number, lng: number) => void
  label: string
  className?: string
  extraAttribution?: string
}) {
  const selected = points.find((p) => p.id === selectedId)
  const target = useMemo<[number, number] | undefined>(
    () => (selected ? [selected.lat, selected.lng] : pin ?? undefined),
    [selected?.id, pin?.[0], pin?.[1]],
  )
  const attribution =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' +
    (extraAttribution ? ` · ${extraAttribution}` : '')
  const bounds = SEMARANG.pad(0.02)

  return (
    <div className={`relative ${className}`} role="region" aria-label={label}>
      <MapContainer
        center={center ?? (SEMARANG_CENTER as [number, number])}
        zoom={zoom}
        maxBounds={bounds}
        maxBoundsViscosity={1}
        zoomSnap={0.25}
        zoomControl
        attributionControl
        className="h-full w-full"
        ref={(m) => {
          m?.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>')
        }}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution={attribution}
          maxZoom={19}
          bounds={bounds}
        />
        {points.map((p) => (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={markerIcon(p, p.id === selectedId)}
            title={p.label}
            alt={p.label}
            eventHandlers={{ click: () => onSelect?.(p.id) }}
            zIndexOffset={p.id === selectedId ? 1000 : 0}
          />
        ))}
        {pin && <Marker position={pin} icon={pinIcon} title="Lokasi laporan" />}
        {onPick && (
          <ClickCatcher onClick={(lat, lng) => inSemarang(lat, lng) && onPick(lat, lng)} />
        )}
        <SemarangLock fit={!center} />
        <Focus target={target} zoom={focusZoom} />
      </MapContainer>
    </div>
  )
}
