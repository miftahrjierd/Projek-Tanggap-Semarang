import { http } from '@/lib/http'
import type { Hazard, Report, ReportSeverity, ReportStatus } from '@/lib/types'

export type ReportCounts = Record<ReportStatus, number>

export type ReportStats = {
  total: number
  byStatus: ReportCounts
  byHazard: { id: Hazard; label: string; count: number }[]
}

export type AuditEntry = {
  id: number
  action: string
  targetId: string | null
  detail: string | null
  createdAt: string
  actor: string
}

export type Decision = {
  status: ReportStatus
  severity?: ReportSeverity
  reason?: string
  note?: string
}

export const getReports = (status: ReportStatus) =>
  http<Report[]>(`/admin/reports?status=${status}`, { auth: true })

export const getCounts = () => http<ReportCounts>('/admin/reports/counts', { auth: true })

export const getStats = () => http<ReportStats>('/admin/reports/stats', { auth: true })

export const getAuditLogs = () => http<AuditEntry[]>('/admin/reports/audit', { auth: true })

export const decideReport = (id: string, decision: Decision) =>
  http<Report>(`/admin/reports/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: decision,
    auth: true,
  })
