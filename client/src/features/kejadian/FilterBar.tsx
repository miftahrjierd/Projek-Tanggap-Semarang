import { Select } from '@/components/ui/Field'
import { STATUS_META } from '@/components/ui/StatusBadge'
import { HAZARDS } from '@/lib/constants'
import type { Status } from '@/lib/types'

export default function FilterBar({
  hazard,
  status,
  onHazard,
  onStatus,
}: {
  hazard: string
  status: string
  onHazard: (v: string) => void
  onStatus: (v: string) => void
}) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3">
      <Select
        label="Jenis"
        value={hazard}
        onChange={(e) => onHazard(e.target.value)}
        options={[{ value: 'semua', label: 'Semua jenis' }, ...HAZARDS.map((h) => ({ value: h.id, label: h.label }))]}
      />
      <Select
        label="Status"
        value={status}
        onChange={(e) => onStatus(e.target.value)}
        options={[
          { value: 'semua', label: 'Semua status' },
          ...(Object.keys(STATUS_META) as Status[]).map((s) => ({ value: s, label: STATUS_META[s].label })),
        ]}
      />
    </div>
  )
}
