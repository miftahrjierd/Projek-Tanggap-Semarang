import { useNavigate } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Notice from '@/components/ui/Notice'
import { formatClock } from '@/lib/format'
import type { DisasterEvent } from '@/lib/types'
import type { Feed } from './useEvents'
import EventListHeader from './EventListHeader'
import EventListItem from './EventListItem'
import EventSkeleton from './EventSkeleton'
import FeedNotices from './FeedNotices'

type Props = {
  feed: Feed
  visible: DisasterEvent[]
  selectedId: string | null
  hazard: string
  status: string
  onHazard: (v: string) => void
  onStatus: (v: string) => void
  onSelect: (id: string) => void
}

export default function EventList({ feed, visible, selectedId, hazard, status, onHazard, onStatus, onSelect }: Props) {
  const navigate = useNavigate()
  const staleTime = feed.fetchedAt ? formatClock(feed.fetchedAt) : 'sebelumnya'
  const empty = feed.state === 'kosong' || (visible.length === 0 && feed.state !== 'memuat' && feed.state !== 'galat')

  return (
    <>
      <EventListHeader
        feed={feed}
        count={visible.length}
        hazard={hazard}
        status={status}
        onHazard={onHazard}
        onStatus={onStatus}
      />
      <FeedNotices state={feed.state} staleTime={staleTime} />
      <div className="min-h-0 flex-1 overflow-y-auto">
        {feed.state === 'memuat' && <EventSkeleton />}
        {feed.state === 'galat' && (
          <div className="p-5">
            <Notice
              tone="error"
              title="Data kejadian tidak bisa dimuat"
              action={
                <Button variant="secondary" icon="refresh" onClick={feed.refresh}>
                  Muat ulang
                </Button>
              }
            >
              Server tidak merespons. Coba muat ulang beberapa saat lagi.
            </Notice>
          </div>
        )}
        {empty && (
          <div className="px-5 py-10">
            <p className="font-bold">Belum ada laporan terverifikasi di Kota Semarang.</p>
            <p className="mt-1 text-ink-2">Kirim laporan jika kamu melihat kejadian.</p>
            <Button className="mt-4" icon="lapor" onClick={() => navigate('/lapor')}>
              Kirim laporan
            </Button>
          </div>
        )}
        {visible.length > 0 && (
          <ul className="divide-y divide-slate-200 border-y border-slate-200 bg-surface">
            {visible.map((e) => (
              <EventListItem key={e.id} event={e} selected={e.id === selectedId} onSelect={() => onSelect(e.id)} />
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
