import { useState } from 'react'
import Icon from '@/components/icons/Icon'
import { formatClock } from '@/lib/format'
import type { Feed } from './useEvents'
import FilterBar from './FilterBar'

export default function EventListHeader({
  feed,
  count,
  hazard,
  status,
  onHazard,
  onStatus,
}: {
  feed: Feed
  count: number
  hazard: string
  status: string
  onHazard: (v: string) => void
  onStatus: (v: string) => void
}) {
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof Notification === 'undefined' ? 'unsupported' : Notification.permission,
  )

  const enableAlerts = async () => {
    if (typeof Notification === 'undefined') return
    const result = await Notification.requestPermission()
    setNotifPerm(result)
  }

  const updated = feed.fetchedAt ? ` · diperbarui ${formatClock(feed.fetchedAt)}` : ''
  const subtitle =
    feed.state === 'memuat'
      ? 'Mengambil data kejadian di Kota Semarang…'
      : feed.state === 'galat'
        ? 'Data kejadian belum bisa dimuat'
        : feed.quakeUnavailable
          ? `Gempa BMKG belum bisa dimuat${updated}`
          : `Gempa & cuaca: BMKG${updated}`
  return (
    <div className="border-b border-line px-4 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl">
          Kejadian terbaru
          {feed.state !== 'memuat' && (
            <span className="ml-2 font-body text-lg font-normal text-ink-2">{count}</span>
          )}
        </h1>
        <div className="flex items-center gap-1">
          {notifPerm !== 'unsupported' && (
            <button
              type="button"
              onClick={enableAlerts}
              disabled={notifPerm === 'granted' || notifPerm === 'denied'}
              title={
                notifPerm === 'granted'
                  ? 'Notifikasi peringatan Awas aktif'
                  : notifPerm === 'denied'
                    ? 'Izin notifikasi diblokir di browser'
                    : 'Aktifkan notifikasi browser untuk peringatan Awas'
              }
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-input px-2.5 text-xs font-bold ${
                notifPerm === 'granted'
                  ? 'bg-aman-tint text-aman-text'
                  : notifPerm === 'denied'
                    ? 'text-ink-2 opacity-60'
                    : 'text-primary hover:bg-primary-tint'
              }`}
            >
              <Icon name="awas" size={16} />
              <span>
                {notifPerm === 'granted'
                  ? 'Notif aktif'
                  : notifPerm === 'denied'
                    ? 'Diblokir'
                    : 'Notif Awas'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={feed.refresh}
            className="-mr-2 grid size-11 place-items-center rounded-input text-ink-2 hover:bg-bg"
          >
            <Icon name="refresh" size={20} />
            <span className="sr-only">Muat ulang data</span>
          </button>
        </div>
      </div>
      <p className="mt-0.5 text-ink-2">{subtitle}</p>
      <FilterBar hazard={hazard} status={status} onHazard={onHazard} onStatus={onStatus} />
    </div>
  )
}
