import { useNavigate } from 'react-router-dom'
import DisasterCard from '@/components/ui/DisasterCard'
import type { DisasterEvent } from '@/lib/types'

export default function SituationRow({ e }: { e: DisasterEvent }) {
  const navigate = useNavigate()
  return <DisasterCard event={e} onSelect={() => navigate(`/pantau?id=${encodeURIComponent(e.id)}`)} />
}
