import Icon from '@/components/icons/Icon'
import type { AnswerMode } from './panduan.types'

const LABELS: Record<AnswerMode, string> = {
  ai: 'Dijawab AI dari panduan tersimpan',
  panduan: 'Panduan tersimpan (AI tidak aktif)',
  offline: 'Offline: panduan tersimpan di perangkat',
}

/** Label mode jawaban yang jujur, plus peringatan untuk jawaban AI. */
export default function AnswerNotes({ mode }: { mode: AnswerMode }) {
  return (
    <p className="flex items-start gap-2 text-ink-2">
      <Icon name="info" size={18} className="mt-0.5 shrink-0" />
      <span>
        <span className="font-bold">{LABELS[mode]}.</span>
        {mode === 'ai' && ' Jawaban AI bisa keliru dan bukan pengganti tenaga medis; ikuti langkah di panduan bila ragu.'}
      </span>
    </p>
  )
}
