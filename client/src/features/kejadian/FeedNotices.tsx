import Notice from '@/components/ui/Notice'
import type { FeedState } from './useEvents'

/** Pesan offline / data cadangan di atas daftar. */
export default function FeedNotices({ state, staleTime }: { state: FeedState; staleTime: string }) {
  if (state === 'offline')
    return (
      <div className="px-5 pt-4">
        <Notice tone="warning" title="Kamu sedang offline">
          Menampilkan data terakhir dari {staleTime}. Data diperbarui otomatis saat koneksi kembali.
        </Notice>
      </div>
    )
  if (state === 'cadangan')
    return (
      <div className="px-5 pt-4">
        <Notice tone="info" icon="clock" title={`Data cadangan dari ${staleTime}`}>
          Server sedang tidak merespons. Kejadian setelah jam itu belum tampil.
        </Notice>
      </div>
    )
  return null
}
