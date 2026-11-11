import AnswerGuides from './AnswerGuides'
import AnswerNotes from './AnswerNotes'
import type { Turn } from './panduan.types'
import UrgentBanner from './UrgentBanner'

function Cursor() {
  return <span aria-hidden className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-ink-2" />
}

/** Satu giliran: pesan pengguna, atau jawaban asisten yang bisa masih mengalir. */
export default function MessageBubble({ turn, onOpenGuide }: { turn: Turn; onOpenGuide: (id: string) => void }) {
  if (turn.role === 'user') {
    return (
      <>
        <p className="font-bold text-ink-2">Kamu</p>
        <p className="mt-1 text-lg whitespace-pre-wrap">{turn.content}</p>
      </>
    )
  }

  const lines = turn.content.split('\n').filter((line) => line.trim())
  return (
    <>
      <p className="font-bold text-ink-2">Asisten</p>
      <div className="mt-1 flex flex-col gap-3" aria-busy={turn.streaming}>
        {turn.meta?.urgent && <UrgentBanner />}
        <div className="flex flex-col gap-2 text-lg">
          {lines.length === 0 && turn.streaming && <p className="text-ink-2">Menyusun jawaban…</p>}
          {lines.map((line, i) => (
            <p key={i}>
              {line}
              {turn.streaming && i === lines.length - 1 && <Cursor />}
            </p>
          ))}
        </div>
        {!turn.streaming && turn.mode && <AnswerNotes mode={turn.mode} />}
        <AnswerGuides guideIds={turn.meta?.guideIds ?? []} mode={turn.mode} onOpenGuide={onOpenGuide} />
      </div>
    </>
  )
}
