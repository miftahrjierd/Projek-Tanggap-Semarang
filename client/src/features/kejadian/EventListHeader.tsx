import Icon from '@/components/icons/Icon'
import { formatClock } from '@/lib/format'
import type { Feed } from './useEvents'
import FilterBar from './FilterBar'

export default function EventListHeader({
  feed,
  count,
  hazard,
  status,
  onHazard,
  onStatus,
}: {
  feed: Feed
  count: number
  hazard: string
  status: string
  onHazard: (v: string) => void
  onStatus: (v: string) => void
}) {
  const updated = feed.fetchedAt ? ` · diperbarui ${formatClock(feed.fetchedAt)}` : ''
  const subtitle =
    feed.state === 'memuat'
      ? 'Mengambil data kejadian di Kota Semarang…'
      : feed.state === 'galat'
        ? 'Data kejadian belum bisa dimuat'
        : feed.quakeUnavailable
          ? `Gempa BMKG belum bisa dimuat${updated}`
          : `Gempa: BMKG${updated}`
  return (
    <div className="border-b border-line px-5 pt-5 pb-4">
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-2xl">
          Kejadian terbaru
          {feed.state !== 'memuat' && (
            <span className="ml-2 font-body text-lg font-normal text-ink-2">{count}</span>
          )}
        </h1>
        <button
          type="button"
          onClick={feed.refresh}
          className="-mr-2 grid size-11 place-items-center rounded-input text-ink-2 hover:bg-bg"
        >
          <Icon name="refresh" size={20} />
          <span className="sr-only">Muat ulang data</span>
        </button>
      </div>
      <p className="mt-0.5 text-ink-2">{subtitle}</p>
      <FilterBar hazard={hazard} status={status} onHazard={onHazard} onStatus={onStatus} />
    </div>
  )
}
