import { GUIDES } from './panduan.guides'
import TopicButton from './TopicButton'

export default function TopicList({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <>
      <div className="border-b border-line px-5 pt-5 pb-4">
        <h2 className="text-2xl">Topik panduan</h2>
        <p className="mt-0.5 text-ink-2">Tersimpan di perangkat, bisa dibuka tanpa internet.</p>
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto">
        {GUIDES.map((g) => (
          <TopicButton key={g.id} guide={g} onSelect={onSelect} />
        ))}
      </ul>
    </>
  )
}
