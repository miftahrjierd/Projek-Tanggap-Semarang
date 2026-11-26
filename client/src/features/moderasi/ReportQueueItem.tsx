import ListRow from '@/components/ui/ListRow'
import { hazardOf } from '@/lib/constants'
import { formatAgo, minutesSince } from '@/lib/format'
import type { Report } from '@/lib/types'

type Props = { report: Report; selected: boolean; onSelect: (id: string) => void }

export default function ReportQueueItem({ report, selected, onSelect }: Props) {
  const parts = [report.id, formatAgo(minutesSince(report.createdAt))]
  if (report.phone) parts.push(report.phone)
  if (report.hasPhoto) parts.push('Ada foto')

  return (
    <ListRow
      icon={hazardOf(report.hazard).icon}
      title={report.place}
      meta={parts.join(' · ')}
      trailing={
        report.photoUrl ? (
          <img
            src={report.photoUrl}
            alt=""
            className="size-11 shrink-0 rounded-input border border-line object-cover"
          />
        ) : undefined
      }
      selected={selected}
      onSelect={() => onSelect(report.id)}
    />
  )
}
