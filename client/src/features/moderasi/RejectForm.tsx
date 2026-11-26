import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Field'
import { REASONS } from './moderasi.constants'

type Props = {
  reason: string
  note: string
  onReason: (v: string) => void
  onNote: (v: string) => void
  onCancel: () => void
  onSubmit: () => void
}

export default function RejectForm({ reason, note, onReason, onNote, onCancel, onSubmit }: Props) {
  return (
    <form
      className="flex max-w-[1000px] flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (reason) onSubmit()
      }}
    >
      <fieldset>
        <legend className="font-bold">Alasan menolak</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {REASONS.map((r) => (
            <label
              key={r}
              className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-input border px-3 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary ${
                reason === r ? 'border-primary bg-primary-tint' : 'border-line-strong'
              }`}
            >
              <input
                type="radio"
                name="reason"
                checked={reason === r}
                onChange={() => onReason(r)}
                className="size-4 accent-primary"
              />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <Input
          label="Catatan untuk pelapor (opsional)"
          value={note}
          onChange={(e) => onNote(e.target.value)}
          className="flex-1"
        />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={onCancel}>
            Batal
          </Button>
          <Button type="submit" disabled={!reason}>
            Tolak laporan
          </Button>
        </div>
      </div>
    </form>
  )
}
