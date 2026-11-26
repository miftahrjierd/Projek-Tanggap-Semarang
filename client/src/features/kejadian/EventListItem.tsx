import DisasterCard from '@/components/ui/DisasterCard'
import type { DisasterEvent } from '@/lib/types'

export default function EventListItem({
  event,
  selected,
  onSelect,
}: {
  event: DisasterEvent
  selected: boolean
  onSelect: () => void
}) {
  return <DisasterCard event={event} selected={selected} onSelect={onSelect} />
}
