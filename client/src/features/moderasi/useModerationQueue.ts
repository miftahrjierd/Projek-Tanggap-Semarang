import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError } from '@/lib/http'
import type { Report, ReportSeverity, ReportStatus } from '@/lib/types'
import { useAuth } from '@/features/auth/useAuth'
import { decideReport, getCounts, getReports, type ReportCounts } from './moderasi.api'

export type LastDecision = { report: Report; action: 'disetujui' | 'ditolak'; index: number }

const ZERO: ReportCounts = { menunggu: 0, disetujui: 0, selesai: 0, ditolak: 0 }

/** State dan logika antrean moderasi: muat, pilih, setujui/tolak/selesai, urungkan, riwayat. */
export default function useModerationQueue() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState<ReportStatus>('menunggu')
  const [items, setItems] = useState<Report[]>([])
  const [counts, setCounts] = useState<ReportCounts>(ZERO)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentId, setCurrentId] = useState('')
  const [last, setLast] = useState<LastDecision | null>(null)
  const seq = useRef(0)

  const fail = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) {
        logout()
        navigate('/admin/masuk', { replace: true })
        return
      }
      setError((err as Error).message)
    },
    [logout, navigate],
  )

  const load = useCallback(() => {
    const id = ++seq.current
    setLoading(true)
    Promise.all([getReports(tab), getCounts()])
      .then(([list, c]) => {
        if (id !== seq.current) return
        setItems(list)
        setCounts(c)
        setCurrentId(list[0]?.id ?? '')
        setError('')
      })
      .catch((err) => id === seq.current && fail(err))
      .finally(() => id === seq.current && setLoading(false))
  }, [tab, fail])

  useEffect(load, [load])

  // Real-time SSE: segarkan antrean otomatis saat ada laporan masuk atau keputusan moderator lain.
  useEffect(() => {
    if (typeof EventSource === 'undefined') return
    const es = new EventSource('/api/admin/reports/stream')
    es.addEventListener('reports-updated', () => {
      load()
    })
    return () => es.close()
  }, [load])

  const current = items.find((r) => r.id === currentId) ?? items[0]

  const shift = (from: ReportStatus, to: ReportStatus) =>
    setCounts((c) => ({ ...c, [from]: Math.max(0, c[from] - 1), [to]: c[to] + 1 }))

  /** Kirim keputusan ke server dulu, baru keluarkan laporan dari daftar. */
  const decide = async (
    status: 'disetujui' | 'ditolak',
    opts: { severity?: ReportSeverity; reason?: string; note?: string } = {},
  ) => {
    if (!current) return false
    try {
      await decideReport(current.id, {
        status,
        severity: opts.severity,
        reason: opts.reason,
        note: opts.note || undefined,
      })
    } catch (err) {
      fail(err)
      return false
    }
    const index = items.findIndex((r) => r.id === current.id)
    const rest = items.filter((r) => r.id !== current.id)
    setItems(rest)
    setCurrentId(rest[Math.min(index, rest.length - 1)]?.id ?? '')
    shift('menunggu', status)
    setLast({ report: current, action: status, index })
    setError('')
    return true
  }

  /** Urungkan keputusan terakhir: status kembali "menunggu". */
  const undo = async () => {
    if (!last) return
    try {
      await decideReport(last.report.id, { status: 'menunggu' })
    } catch (err) {
      return fail(err)
    }
    setItems((q) => [...q.slice(0, last.index), last.report, ...q.slice(last.index)])
    setCurrentId(last.report.id)
    shift(last.action, 'menunggu')
    setLast(null)
  }

  /** Dari tab disetujui: tandai kejadian selesai ditangani (turun dari peta). */
  const resolve = async () => {
    if (!current) return
    try {
      await decideReport(current.id, { status: 'selesai' })
    } catch (err) {
      return fail(err)
    }
    const index = items.findIndex((r) => r.id === current.id)
    const rest = items.filter((r) => r.id !== current.id)
    setItems(rest)
    setCurrentId(rest[Math.min(index, rest.length - 1)]?.id ?? '')
    shift(tab, 'selesai')
    setError('')
  }

  /** Dari tab riwayat: kembalikan laporan terpilih ke antrean. */
  const reopen = async () => {
    if (!current) return
    try {
      await decideReport(current.id, { status: 'menunggu' })
    } catch (err) {
      return fail(err)
    }
    const index = items.findIndex((r) => r.id === current.id)
    const rest = items.filter((r) => r.id !== current.id)
    setItems(rest)
    setCurrentId(rest[Math.min(index, rest.length - 1)]?.id ?? '')
    shift(tab, 'menunggu')
    setError('')
  }

  const changeTab = (next: ReportStatus) => {
    if (next === tab) return
    setTab(next)
    setItems([])
    setCurrentId('')
    setLast(null)
    setError('')
  }

  return {
    tab,
    changeTab,
    items,
    counts,
    loading,
    error,
    current,
    last,
    select: setCurrentId,
    load,
    decide,
    undo,
    resolve,
    reopen,
  }
}
