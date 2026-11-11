import type { Report } from '@/lib/types'
import ReportQueueItem from './ReportQueueItem'

type Props = { items: Report[]; currentId?: string; onSelect: (id: string) => void }

export default function ReportQueueList({ items, currentId, onSelect }: Props) {
  return (
    <ul className="min-h-0 flex-1 overflow-y-auto">
      {items.map((r) => (
        <ReportQueueItem key={r.id} report={r} selected={r.id === currentId} onSelect={onSelect} />
      ))}
    </ul>
  )
}
