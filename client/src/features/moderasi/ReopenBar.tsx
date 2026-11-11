import Button from '@/components/ui/Button'

export default function ReopenBar({ onReopen }: { onReopen: () => void }) {
  return (
    <div className="border-t border-line bg-surface px-8 py-4">
      <Button variant="secondary" icon="refresh" onClick={onReopen}>
        Kembalikan ke antrean
      </Button>
    </div>
  )
}
