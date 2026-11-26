import { useMemo } from 'react'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { SEMARANG_CENTER, inSemarang } from '@shared/semarang.js'
import { SEMARANG } from './bounds'
import { facilityIcon, markerIcon, pinIcon, type FacilityPoint, type MapPoint } from './markerIcons'
import SemarangLock from './SemarangLock'
import Focus from './Focus'
import ClickCatcher from './ClickCatcher'

export type { FacilityPoint, MapPoint }

export default function MapView({
  points = [],
  facilities = [],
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
  facilities?: FacilityPoint[]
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
        {facilities.map((f) => (
          <Marker
            key={f.id}
            position={[f.lat, f.lng]}
            icon={facilityIcon(f.type)}
            title={f.name}
            alt={f.name}
            zIndexOffset={-100}
          >
            <Popup>
              <div className="min-w-[200px] text-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {f.type === 'faskes' ? 'Fasilitas Kesehatan' : 'Posko / Titik Kumpul'}
                </p>
                <p className="mt-0.5 font-bold text-ink">{f.name}</p>
                <p className="mt-1 text-ink-2">{f.address}</p>
                <p className="mt-1 text-xs text-ink-2">{f.note}</p>
                <a
                  href={`tel:${f.phone.replace(/[^\d+]/g, '')}`}
                  className="mt-2 inline-block font-bold text-primary underline"
                >
                  Telepon: {f.phone}
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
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
