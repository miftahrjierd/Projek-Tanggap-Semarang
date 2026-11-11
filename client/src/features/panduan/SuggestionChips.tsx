export default function SuggestionChips({
  items,
  onPick,
  label = 'Pertanyaan lanjutan',
}: {
  items: string[]
  onPick: (text: string) => void
  label?: string
}) {
  return (
    <div>
      <p className="font-bold">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onPick(s)}
            className="min-h-11 rounded-input border border-line-strong bg-surface px-3 text-left hover:bg-primary-tint"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
