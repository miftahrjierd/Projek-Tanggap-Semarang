import Button from '@/components/ui/Button'
import Notice from '@/components/ui/Notice'
import EmptyDetail from './EmptyDetail'
import EmptyQueue from './EmptyQueue'
import { TABS } from './moderasi.constants'
import ReopenBar from './ReopenBar'
import ReportActions from './ReportActions'
import ReportDetail from './ReportDetail'
import ReportQueueList from './ReportQueueList'
import ReportTabs from './ReportTabs'
import UndoBar from './UndoBar'
import useModerationQueue from './useModerationQueue'

export default function ModerasiPage() {
  const q = useModerationQueue()
  const meta = TABS.find((t) => t.id === q.tab)!
  const { current } = q

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] xl:grid-cols-[400px_minmax(0,1fr)]">
      <nav aria-label="Antrean laporan" className="flex max-h-[42dvh] min-h-0 flex-col border-b border-line bg-surface lg:max-h-none lg:border-r lg:border-b-0">
        <div className="border-b border-line px-5 py-4">
          <h1 className="text-2xl">
            {meta.title}{' '}
            <span className="ml-1 font-body text-lg font-normal text-ink-2">{q.items.length}</span>
          </h1>
          <p className="text-ink-2">{meta.hint}</p>
          <ReportTabs tab={q.tab} counts={q.counts} onChange={q.changeTab} />
        </div>
        {q.last && <UndoBar last={q.last} onUndo={q.undo} />}
        <ReportQueueList items={q.items} currentId={current?.id} onSelect={q.select} />
        {q.error && (
          <div className="p-5">
            <Notice
              tone="error"
              title="Antrean tidak bisa dimuat"
              action={
                <Button variant="secondary" icon="refresh" onClick={q.load}>
                  Muat ulang
                </Button>
              }
            >
              {q.error}
            </Notice>
          </div>
        )}
        {q.loading && <EmptyQueue message="Memuat antrean laporan…" />}
        {!q.loading && !q.error && q.items.length === 0 && <EmptyQueue message={meta.empty} />}
      </nav>

      {current ? (
        <main className="flex min-h-0 flex-col">
          <ReportDetail report={current} />
          {q.tab === 'menunggu' ? (
            <ReportActions
              key={current.id}
              initialSeverity={current.severity}
              onApprove={(severity) => q.decide('disetujui', { severity })}
              onReject={(reason, note) => q.decide('ditolak', { reason, note })}
            />
          ) : (
            <ReopenBar
              showResolve={q.tab === 'disetujui'}
              onResolve={q.resolve}
              onReopen={q.reopen}
            />
          )}
        </main>
      ) : (
        <EmptyDetail
          message={q.tab === 'menunggu' ? 'Semua laporan sudah dimoderasi.' : 'Tidak ada laporan untuk ditampilkan.'}
        />
      )}
    </div>
  )
}
