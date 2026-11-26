import Button from '@/components/ui/Button'

export default function ReopenBar({
  showResolve,
  onResolve,
  onReopen,
}: {
  showResolve?: boolean
  onResolve?: () => void
  onReopen: () => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line bg-surface px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
      {showResolve && onResolve && (
        <Button icon="check" onClick={onResolve}>
          Tandai selesai ditangani
        </Button>
      )}
      <Button variant="secondary" icon="refresh" onClick={onReopen}>
        Kembalikan ke antrean
      </Button>
    </div>
  )
}
