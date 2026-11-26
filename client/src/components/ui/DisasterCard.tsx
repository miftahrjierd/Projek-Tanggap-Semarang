import Icon from '@/components/icons/Icon'
import { hazardOf } from '@/lib/constants'
import { formatAgo, formatWhen } from '@/lib/format'
import type { DisasterEvent, Status } from '@/lib/types'

const STATUS_STYLE: Record<
  Status,
  {
    label: string
    text: string
    row: string
    selectedRow: string
  }
> = {
  aman: {
    label: 'Aman',
    text: 'text-emerald-700',
    row: 'border-transparent bg-surface hover:border-emerald-600 hover:bg-emerald-50/50',
    selectedRow: 'border-emerald-600 bg-emerald-50/50',
  },
  waspada: {
    label: 'Waspada',
    text: 'text-amber-600',
    row: 'border-transparent bg-surface hover:border-amber-500 hover:bg-amber-50/50',
    selectedRow: 'border-amber-500 bg-amber-50/50',
  },
  siaga: {
    label: 'Siaga',
    text: 'text-orange-600',
    row: 'border-transparent bg-surface hover:border-orange-500 hover:bg-orange-50/50',
    selectedRow: 'border-orange-500 bg-orange-50/50',
  },
  awas: {
    label: 'Awas',
    text: 'text-red-600',
    row: 'border-transparent bg-surface hover:border-red-600 hover:bg-red-50/50',
    selectedRow: 'border-red-600 bg-red-50/50',
  },
}

export default function DisasterCard({
  event,
  onSelect,
  selected,
}: {
  event: DisasterEvent
  onSelect: () => void
  selected?: boolean
}) {
  const status = STATUS_STYLE[event.status]
  const hazard = hazardOf(event.hazard)
  const fact = event.facts[0]
  const when = event.time ? new Date(event.time) : null

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-current={selected || undefined}
        className={`flex w-full cursor-pointer flex-col items-start border-l-4 px-4 py-3 text-left transition-colors duration-150 focus-visible:-outline-offset-3 sm:px-5 ${
          selected ? status.selectedRow : status.row
        }`}
      >
        <span className={`bg-transparent p-0 text-xs font-bold tracking-wider uppercase ${status.text}`}>
          <span>
            <span className="sr-only">Status: </span>
            {status.label}
          </span>
        </span>

        <span className="mt-1 text-base font-bold text-slate-900">
          {event.region ? `${event.place}, ${event.region}` : event.place}
        </span>

        <span className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-slate-700">
          <Icon name={hazard.icon} size={16} />
          {event.title}
          {fact && (
            <>
              <span aria-hidden>·</span>
              <span className="tabular-nums">
                {fact.label}: {fact.value}
              </span>
            </>
          )}
        </span>

        <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-xs leading-5 text-slate-500 tabular-nums">
          {when && <time dateTime={event.time}>{formatWhen(when)}</time>}
          {when && <span aria-hidden>·</span>}
          <span>{formatAgo(event.minutesAgo)}</span>
          <span aria-hidden>·</span>
          <span>{event.source}</span>
          {event.sample && (
            <>
              <span aria-hidden>·</span>
              <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                data contoh
              </span>
            </>
          )}
          {event.isNew && (
            <>
              <span aria-hidden>·</span>
              <span className="font-bold text-primary">Baru</span>
            </>
          )}
        </span>
      </button>
    </li>
  )
}
