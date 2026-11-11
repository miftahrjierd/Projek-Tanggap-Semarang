import ListRow from '@/components/ui/ListRow'
import StatusBadge from '@/components/ui/StatusBadge'
import { hazardOf } from '@/lib/constants'
import { formatAgo } from '@/lib/format'
import type { DisasterEvent } from '@/lib/types'

export default function EventListItem({
  event: e,
  selected,
  onSelect,
}: {
  event: DisasterEvent
  selected: boolean
  onSelect: () => void
}) {
  return (
    <ListRow
      icon={hazardOf(e.hazard).icon}
      title={e.place}
      meta={`${e.title} · ${formatAgo(e.minutesAgo)}${e.sample ? ' · data contoh' : ''}`}
      trailing={<StatusBadge status={e.status} />}
      isNew={e.isNew}
      selected={selected}
      onSelect={onSelect}
    />
  )
}
