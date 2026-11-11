import ListRow from '@/components/ui/ListRow'
import { GUIDE_ICONS, type Guide } from './panduan.guides'

export default function TopicButton({ guide, onSelect }: { guide: Guide; onSelect: (id: string) => void }) {
  return (
    <ListRow
      icon={GUIDE_ICONS[guide.id] ?? 'panduan'}
      title={guide.title}
      meta={`${guide.steps.length} langkah`}
      onSelect={() => onSelect(guide.id)}
    />
  )
}
