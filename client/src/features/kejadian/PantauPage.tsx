import AlertStrip from './AlertStrip'
import EventDetail from './EventDetail'
import EventList from './EventList'
import EventMap from './EventMap'
import { usePantau } from './usePantau'

export default function PantauPage() {
  const p = usePantau()
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <AlertStrip events={p.feed.events} onShow={p.select} />
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_440px]">
        <EventMap events={p.visible} selectedId={p.selectedId} onSelect={p.select} />
        <aside
          aria-label="Daftar dan detail kejadian"
          className="flex min-h-0 flex-col border-l border-line bg-surface"
        >
          {p.selected ? (
            <EventDetail event={p.selected} onBack={() => p.select(null)} />
          ) : (
            <EventList
              feed={p.feed}
              visible={p.visible}
              selectedId={p.selectedId}
              hazard={p.hazard}
              status={p.status}
              onHazard={p.setHazard}
              onStatus={p.setStatus}
              onSelect={p.select}
            />
          )}
        </aside>
      </div>
    </div>
  )
}
