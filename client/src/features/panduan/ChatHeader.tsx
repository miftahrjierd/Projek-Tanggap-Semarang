import Icon from '@/components/icons/Icon'
import Button from '@/components/ui/Button'

type Props = { aiEnabled: boolean | null; hasTurns: boolean; onReset: () => void }

export default function ChatHeader({ aiEnabled, hasTurns, onReset }: Props) {
  return (
    <div className="border-b border-line px-8 pt-6 pb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[32px]">Panduan pertolongan pertama</h1>
          <p className="mt-1 text-ink-2">
            Asisten untuk warga Kota Semarang. Ceritakan apa yang terjadi. Jawaban disusun dari panduan
            pertolongan pertama untuk orang awam, bukan pengganti tenaga medis.
          </p>
        </div>
        {hasTurns && (
          <Button variant="quiet" icon="ulang" onClick={onReset}>
            Mulai percakapan baru
          </Button>
        )}
      </div>
      <p className="mt-2 flex items-center gap-2 text-ink-2">
        <Icon name="info" size={18} />
        {aiEnabled === null
          ? 'Memeriksa asisten AI…'
          : aiEnabled
            ? 'AI aktif. Jawaban AI bisa keliru; ikuti langkah di panduan bila ragu.'
            : 'AI belum aktif. Kamu tetap mendapat panduan tersimpan yang paling sesuai.'}
      </p>
    </div>
  )
}
