import Icon from '@/components/icons/Icon'
import MapView from '@/components/map/MapView'
import StatusBadge from '@/components/ui/StatusBadge'
import { hazardOf } from '@/lib/constants'
import { formatAgo, minutesSince } from '@/lib/format'
import type { Report } from '@/lib/types'
import ReportPhoto from './ReportPhoto'

export default function ReportDetail({ report }: { report: Report }) {
  const hazard = hazardOf(report.hazard)
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
      <div className="grid max-w-[1000px] grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-8">
        <div>
          <p className="flex items-center gap-2 text-ink-2">
            <Icon name={hazard.icon} size={20} />
            {hazard.label} · {report.id}
          </p>
          <h2 className="mt-1 text-2xl sm:text-[28px]">{report.place}</h2>
          <p className="mt-1 text-ink-2">
            {formatAgo(minutesSince(report.createdAt))} · {report.reporter}
          </p>
          {report.phone && (
            <p className="mt-2 flex items-center gap-2 text-sm">
              <Icon name="phone" size={18} className="text-primary" />
              <span className="text-ink-2">Kontak pelapor:</span>
              <a
                href={`tel:${report.phone}`}
                className="font-bold text-primary underline underline-offset-4"
              >
                {report.phone}
              </a>
            </p>
          )}
          <p className="mt-5 border-l-[3px] border-line pl-4 text-lg">{report.description}</p>
          {report.similar > 0 && (
            <p className="mt-4 flex items-center gap-2">
              <Icon name="users" size={20} className="text-primary" />
              {report.similar} laporan serupa dalam radius 500 m, 24 jam terakhir.
            </p>
          )}
          {report.description.length < 20 && !report.hasPhoto && (
            <p className="mt-4 flex items-center gap-2 text-waspada-text">
              <Icon name="waspada" size={20} />
              Deskripsi sangat pendek dan tanpa foto.
            </p>
          )}
          {report.status === 'ditolak' && report.reason && (
            <p className="mt-4 flex items-center gap-2">
              <Icon name="close" size={20} />
              Ditolak: {report.reason}.{report.note ? ` Catatan: ${report.note}` : ''}
            </p>
          )}
          {report.status === 'disetujui' && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge status={report.severity} />
              <span className="flex items-center gap-1.5 text-ink-2">
                <Icon name="check" size={20} className="text-primary" />
                Disetujui dan sedang tampil di peta.
              </span>
            </div>
          )}
          {report.status === 'selesai' && (
            <p className="mt-4 flex items-center gap-2 text-aman-text">
              <Icon name="check" size={20} />
              Sudah selesai ditangani dan tidak lagi tampil di peta aktif.
            </p>
          )}
        </div>
        <div className="flex flex-col gap-3">
          <ReportPhoto report={report} />
          <MapView
            key={report.id}
            className="h-[220px] overflow-hidden rounded-panel border border-line"
            label={`Lokasi laporan ${report.id}`}
            center={[report.lat, report.lng]}
            zoom={13}
            pin={[report.lat, report.lng]}
          />
        </div>
      </div>
    </div>
  )
}
