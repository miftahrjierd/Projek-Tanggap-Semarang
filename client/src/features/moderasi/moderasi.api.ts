import { http } from '@/lib/http'
import type { Report, ReportStatus } from '@/lib/types'

export type ReportCounts = Record<ReportStatus, number>

export type Decision = { status: ReportStatus; reason?: string; note?: string }

export const getReports = (status: ReportStatus) =>
  http<Report[]>(`/admin/reports?status=${status}`, { auth: true })

export const getCounts = () => http<ReportCounts>('/admin/reports/counts', { auth: true })

export const decideReport = (id: string, decision: Decision) =>
  http<Report>(`/admin/reports/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: decision,
    auth: true,
  })
