import { EXAMPLES, NATIONAL } from './panduan.constants'
import SuggestionChips from './SuggestionChips'

/** Tampilan awal sebelum ada percakapan. */
export default function ExamplesBlock({ onPick }: { onPick: (text: string) => void }) {
  return (
    <div>
      <SuggestionChips items={EXAMPLES} onPick={onPick} label="Contoh yang bisa kamu tanyakan" />
      <p className="mt-6 text-ink-2">
        Kondisi mengancam nyawa? Jangan menunggu jawaban.{' '}
        <a href={`tel:${NATIONAL}`} className="font-bold text-ink underline underline-offset-4">
          Telepon {NATIONAL}
        </a>
      </p>
    </div>
  )
}
