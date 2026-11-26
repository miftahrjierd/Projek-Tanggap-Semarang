import Icon from '@/components/icons/Icon'
import type { Report } from '@/lib/types'

export default function ReportPhoto({ report }: { report: Report }) {
  if (report.photoUrl) {
    return (
      <a
        href={report.photoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-panel border border-line bg-bg"
      >
        <img
          src={report.photoUrl}
          alt={`Foto laporan ${report.id} dari pelapor`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-150 group-hover:scale-[1.02]"
        />
        <span className="block border-t border-line bg-surface px-3 py-2 text-xs font-bold text-primary group-hover:underline">
          Buka foto ukuran penuh
        </span>
      </a>
    )
  }
  if (report.hasPhoto) {
    return (
      <div className="grid aspect-[4/3] place-items-center rounded-panel border border-line bg-bg text-ink-2">
        <span className="flex flex-col items-center gap-1">
          <Icon name="camera" size={28} />
          Foto dari pelapor
        </span>
      </div>
    )
  }
  return <p className="rounded-panel border border-dashed border-line-strong px-4 py-3 text-ink-2">Tanpa foto</p>
}
