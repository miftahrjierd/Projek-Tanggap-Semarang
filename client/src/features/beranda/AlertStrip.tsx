import Icon from '@/components/icons/Icon'
import { STATUS_META } from '@/components/ui/StatusBadge'
import { formatAgo } from '@/lib/format'
import type { DisasterEvent } from '@/lib/types'

const ORDER = { awas: 0, siaga: 1, waspada: 2, aman: 3 }

/** Hanya dirender bila ada peringatan aktif (Siaga atau Awas). */
export default function AlertStrip({
  events,
  onShow,
}: {
  events: DisasterEvent[]
  onShow: (id: string) => void
}) {
  const active = events
    .filter((e) => e.status === 'awas' || e.status === 'siaga')
    .sort((a, b) => ORDER[a.status] - ORDER[b.status])
  if (active.length === 0) return null
  const top = active[0]
  const m = STATUS_META[top.status]
  const statusText = top.status === 'awas' ? 'text-red-600' : 'text-orange-600'
  const statusBackground = top.status === 'awas' ? 'bg-red-50/50' : 'bg-orange-50/50'
  const fact = top.facts[0]

  return (
    <section aria-label="Peringatan aktif" className={`border-b border-line ${statusBackground}`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1.5 px-5 py-3 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:px-6">
        <div className="col-span-2 flex min-w-0 items-center gap-x-3 sm:col-span-1 sm:block">
          <span className={`text-sm font-bold ${statusText}`}>
            <span>
              <span className="sr-only">Status: </span>
              {m.label}
            </span>
          </span>
        </div>

        <div className="min-w-0">
          <p className="max-w-none font-bold">
            {top.title} di {top.place}
          </p>
          <p className="mt-0.5 flex max-w-none flex-wrap gap-x-2 text-sm text-ink-2">
            {fact && (
              <span>
                {fact.label}: {fact.value}
              </span>
            )}
            <span>{top.source}</span>
            <span>{formatAgo(top.minutesAgo)}</span>
            {top.sample && <span>Data contoh</span>}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onShow(top.id)}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-center text-sm font-bold text-primary underline-offset-4 hover:underline"
        >
          <Icon name="pin" size={16} />
          Lihat di peta
        </button>
      </div>
    </section>
  )
}
