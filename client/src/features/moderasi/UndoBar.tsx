import Button from '@/components/ui/Button'
import type { LastDecision } from './useModerationQueue'

type Props = { last: LastDecision; onUndo: () => void }

export default function UndoBar({ last, onUndo }: Props) {
  return (
    <div role="status" className="flex items-center gap-3 border-b border-line bg-bg px-5 py-2.5">
      <span className="flex-1">
        {last.report.id} {last.action}.
      </span>
      <Button variant="quiet" onClick={onUndo}>
        Urungkan
      </Button>
    </div>
  )
}
