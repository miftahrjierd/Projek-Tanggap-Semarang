import Button from '@/components/ui/Button'
import GuideView from './GuideView'
import { GUIDES_SOURCE, guideById } from './panduan.guides'
import TopicList from './TopicList'

/** Kolom kanan: daftar topik, atau isi satu panduan bila dipilih. */
export default function TopicPanel({
  openGuide,
  onOpen,
}: {
  openGuide: string | null
  onOpen: (id: string | null) => void
}) {
  const guide = openGuide ? guideById(openGuide) : null
  return (
    <aside aria-label="Topik panduan" className="flex min-h-0 flex-1 flex-col bg-surface lg:border-l lg:border-line">
      {guide ? (
        <>
          <div className="border-b border-line px-3 py-2">
            <Button variant="quiet" icon="back" onClick={() => onOpen(null)}>
              Kembali ke topik
            </Button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
            <GuideView guide={guide} headingLevel={2} />
            <p className="mt-5 text-ink-2">{GUIDES_SOURCE}</p>
          </div>
        </>
      ) : (
        <TopicList onSelect={onOpen} />
      )}
    </aside>
  )
}
