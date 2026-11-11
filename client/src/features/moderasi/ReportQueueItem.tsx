import ListRow from '@/components/ui/ListRow'
import { hazardOf } from '@/lib/constants'
import { formatAgo, minutesSince } from '@/lib/format'
import type { Report } from '@/lib/types'

type Props = { report: Report; selected: boolean; onSelect: (id: string) => void }

export default function ReportQueueItem({ report, selected, onSelect }: Props) {
  return (
    <ListRow
      icon={hazardOf(report.hazard).icon}
      title={report.place}
      meta={`${report.id} · ${formatAgo(minutesSince(report.createdAt))}`}
      selected={selected}
      onSelect={() => onSelect(report.id)}
    />
  )
}
