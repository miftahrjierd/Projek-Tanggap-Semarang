import { useEffect, useState, type FormEvent } from 'react'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import { Input } from '@/components/ui/Field'
import Notice from '@/components/ui/Notice'
import {
  changePasswordRequest,
  createAdminRequest,
  deleteAdminRequest,
  listAdminsRequest,
  type AdminAccount,
} from '@/features/auth/auth.api'
import { useAuth } from '@/features/auth/useAuth'
import { formatAgo, minutesSince } from '@/lib/format'
import { getAuditLogs, getStats, type AuditEntry, type ReportStats } from './moderasi.api'

type Tab = 'statistik' | 'moderator' | 'audit' | 'sandi'

const TABS: { id: Tab; label: string }[] = [
  { id: 'statistik', label: 'Statistik & CSV' },
  { id: 'moderator', label: 'Moderator' },
  { id: 'audit', label: 'Log Audit' },
  { id: 'sandi', label: 'Ganti Sandi' },
]

export default function AdminAccountDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { admin: me } = useAuth()
  const [tab, setTab] = useState<Tab>('statistik')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  // Statistik
  const [stats, setStats] = useState<ReportStats | null>(null)
  const [loadingStats, setLoadingStats] = useState(false)

  // Moderator CRUD
  const [admins, setAdmins] = useState<AdminAccount[]>([])
  const [newUser, setNewUser] = useState('')
  const [newName, setNewName] = useState('')
  const [newPass, setNewPass] = useState('')
  const [savingAdmin, setSavingAdmin] = useState(false)

  // Audit
  const [logs, setLogs] = useState<AuditEntry[]>([])
  const [loadingLogs, setLoadingLogs] = useState(false)

  // Ganti sandi
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busyPass, setBusyPass] = useState(false)

  useEffect(() => {
    if (!open) return
    setErr('')
    if (tab === 'statistik') {
      setLoadingStats(true)
      getStats()
        .then(setStats)
        .catch((e) => setErr((e as Error).message))
        .finally(() => setLoadingStats(false))
    } else if (tab === 'moderator') {
      listAdminsRequest()
        .then(setAdmins)
        .catch((e) => setErr((e as Error).message))
    } else if (tab === 'audit') {
      setLoadingLogs(true)
      getAuditLogs()
        .then(setLogs)
        .catch((e) => setErr((e as Error).message))
        .finally(() => setLoadingLogs(false))
    }
  }, [open, tab])

  const submitPassword = async (e: FormEvent) => {
    e.preventDefault()
    setMsg('')
    setErr('')
    if (next.length < 8) return setErr('Kata sandi baru minimal 8 karakter.')
    if (next !== confirm) return setErr('Konfirmasi kata sandi tidak cocok.')
    setBusyPass(true)
    try {
      await changePasswordRequest(cur, next)
      setCur('')
      setNext('')
      setConfirm('')
      setMsg('Kata sandi berhasil diperbarui.')
    } catch (error) {
      setErr((error as Error).message)
    } finally {
      setBusyPass(false)
    }
  }

  const addModerator = async (e: FormEvent) => {
    e.preventDefault()
    setMsg('')
    setErr('')
    setSavingAdmin(true)
    try {
      const created = await createAdminRequest(newUser, newName, newPass)
      setAdmins((prev) => [...prev, created])
      setNewUser('')
      setNewName('')
      setNewPass('')
      setMsg(`Moderator "${created.username}" berhasil ditambahkan.`)
    } catch (error) {
      setErr((error as Error).message)
    } finally {
      setSavingAdmin(false)
    }
  }

  const removeModerator = async (id: number) => {
    setMsg('')
    setErr('')
    try {
      await deleteAdminRequest(id)
      setAdmins((prev) => prev.filter((a) => a.id !== id))
      setMsg('Akun moderator berhasil dihapus.')
    } catch (error) {
      setErr((error as Error).message)
    }
  }

  const maxHazard = Math.max(1, ...(stats?.byHazard.map((h) => h.count) ?? [1]))

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Panel Moderator"
      description="Statistik laporan, ekspor CSV, manajemen akun moderator, dan log audit."
      width="max-w-2xl"
    >
      <div className="flex flex-wrap gap-1.5 border-b border-line px-6 py-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id)
              setMsg('')
              setErr('')
            }}
            className={`min-h-10 rounded-input px-3 text-sm font-bold ${
              tab === t.id ? 'bg-primary-tint text-primary' : 'text-ink-2 hover:bg-bg'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="max-h-[70dvh] overflow-y-auto px-6 py-5">
        {msg && (
          <div className="mb-4">
            <Notice tone="info" title="Berhasil">
              {msg}
            </Notice>
          </div>
        )}
        {err && (
          <div className="mb-4">
            <Notice tone="error" title="Terjadi kesalahan">
              {err}
            </Notice>
          </div>
        )}

        {tab === 'statistik' && (
          <div className="flex flex-col gap-5">
            {loadingStats && <p className="text-ink-2">Memuat statistik…</p>}
            {stats && (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <StatBox label="Total" value={stats.total} />
                  <StatBox label="Menunggu" value={stats.byStatus.menunggu} />
                  <StatBox label="Disetujui" value={stats.byStatus.disetujui} />
                  <StatBox label="Selesai" value={stats.byStatus.selesai} />
                </div>
                <div>
                  <h3 className="text-base font-bold">Rekap per jenis bencana</h3>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {stats.byHazard.map((h) => (
                      <li key={h.id} className="flex flex-col gap-1 text-sm">
                        <div className="flex justify-between">
                          <span className="font-bold text-ink">{h.label}</span>
                          <span className="tabular-nums text-ink-2">{h.count} laporan</span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${(h.count / maxHazard) * 100}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <p className="text-sm text-ink-2">Unduh seluruh data laporan dalam format CSV (Excel).</p>
                  <a
                    href="/api/admin/reports/export"
                    download="laporan-tanggap-semarang.csv"
                    className="inline-flex min-h-11 items-center gap-2 rounded-input bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover"
                  >
                    Unduh CSV Laporan
                  </a>
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'moderator' && (
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-base font-bold">Daftar akun moderator ({admins.length})</h3>
              <ul className="mt-2 divide-y divide-line rounded-input border border-line">
                {admins.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                    <div>
                      <p className="font-bold text-ink">
                        {a.name}{' '}
                        <span className="font-normal text-ink-2">(@{a.username})</span>
                      </p>
                      {a.id === me?.id && <span className="text-xs font-bold text-primary">Akun aktif saat ini</span>}
                    </div>
                    {a.id !== me?.id && (
                      <Button variant="secondary" onClick={() => removeModerator(a.id)}>
                        Hapus
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={addModerator} className="flex flex-col gap-3 border-t border-line pt-5">
              <h3 className="text-base font-bold">Tambah moderator baru</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Input
                  label="Nama pengguna"
                  placeholder="mis. petugas_bpbd"
                  value={newUser}
                  onChange={(e) => setNewUser(e.target.value)}
                  required
                />
                <Input
                  label="Nama lengkap"
                  placeholder="mis. Budi Santoso"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>
              <Input
                label="Kata sandi awal"
                hint="Minimal 8 karakter."
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                required
              />
              <div className="flex justify-end pt-1">
                <Button type="submit" disabled={savingAdmin || !newUser || !newName || !newPass}>
                  {savingAdmin ? 'Menambahkan…' : 'Tambah moderator'}
                </Button>
              </div>
            </form>
          </div>
        )}

        {tab === 'audit' && (
          <div>
            {loadingLogs && <p className="text-ink-2">Memuat log audit…</p>}
            {!loadingLogs && logs.length === 0 && (
              <p className="text-ink-2">Belum ada aktivitas moderasi yang tercatat.</p>
            )}
            {!loadingLogs && logs.length > 0 && (
              <ul className="divide-y divide-line">
                {logs.map((item) => (
                  <li key={item.id} className="py-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-ink">
                        {item.actor} · {item.action}
                        {item.targetId ? ` (${item.targetId})` : ''}
                      </span>
                      <span className="text-xs text-ink-2">{formatAgo(minutesSince(item.createdAt))}</span>
                    </div>
                    {item.detail && <p className="mt-0.5 text-ink-2">{item.detail}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === 'sandi' && (
          <form onSubmit={submitPassword} className="flex flex-col gap-4">
            <Input
              label="Kata sandi saat ini"
              type="password"
              value={cur}
              onChange={(e) => setCur(e.target.value)}
              autoComplete="current-password"
              required
            />
            <Input
              label="Kata sandi baru"
              hint="Minimal 8 karakter."
              type="password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
              autoComplete="new-password"
              required
            />
            <Input
              label="Ulangi kata sandi baru"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              required
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={onClose}>
                Tutup
              </Button>
              <Button type="submit" disabled={busyPass || !cur || !next || !confirm}>
                {busyPass ? 'Menyimpan…' : 'Simpan kata sandi'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </Dialog>
  )
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-input border border-line bg-bg px-3.5 py-3">
      <p className="text-xs font-bold uppercase tracking-wider text-ink-2">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink">{value}</p>
    </div>
  )
}
