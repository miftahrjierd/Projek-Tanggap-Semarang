import GuideView from './GuideView'
import { guideById, type Guide } from './panduan.guides'
import type { AnswerMode } from './panduan.types'

/** Panduan terkait ditampilkan lengkap, lalu tautan sumber ke kolom topik. */
export default function AnswerGuides({
  guideIds,
  mode,
  onOpenGuide,
}: {
  guideIds: string[]
  mode?: AnswerMode
  onOpenGuide: (id: string) => void
}) {
  const guides = guideIds.map(guideById).filter((g): g is Guide => g !== undefined)
  if (!guides.length) return null
  return (
    <>
      {guides.map((g) => (
        <div key={g.id} className="rounded-panel border border-line bg-surface px-5 py-4">
          <GuideView guide={g} />
        </div>
      ))}
      <p className="flex flex-wrap items-center gap-x-2 text-ink-2">
        {mode === 'ai' ? 'Disusun AI dari panduan:' : 'Sumber:'}
        {guides.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => onOpenGuide(g.id)}
            className="min-h-11 font-bold text-primary underline underline-offset-4"
          >
            {g.title}
          </button>
        ))}
      </p>
    </>
  )
}
