import { useState } from 'react'
import { SEMARANG_FACILITIES } from '@shared/facilities.js'
import MapView, { type FacilityPoint } from '@/components/map/MapView'
import { STATUS_META } from '@/components/ui/StatusBadge'
import { hazardOf } from '@/lib/constants'
import type { DisasterEvent } from '@/lib/types'
import Legend from './Legend'

export default function EventMap({
  events,
  selectedId,
  onSelect,
}: {
  events: DisasterEvent[]
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  const [showFacilities, setShowFacilities] = useState(true)

  return (
    <div className="relative h-[46dvh] min-h-[280px] lg:h-auto lg:min-h-0">
      <MapView
        className="h-full"
        label="Peta kejadian bencana di Kota Semarang. Daftar yang sama tersedia di panel kanan."
        facilities={showFacilities ? (SEMARANG_FACILITIES as FacilityPoint[]) : []}
        points={events.map((e) => ({
          id: e.id,
          lat: e.lat,
          lng: e.lng,
          icon: hazardOf(e.hazard).icon,
          status: e.status,
          isNew: e.isNew,
          label: `${e.title}, ${e.place}. Status ${STATUS_META[e.status].label}`,
        }))}
        selectedId={selectedId}
        onSelect={onSelect}
        extraAttribution='Data gempa & cuaca: <a href="https://www.bmkg.go.id">BMKG</a>'
      />
      <Legend showFacilities={showFacilities} onToggleFacilities={() => setShowFacilities((s) => !s)} />
    </div>
  )
}
