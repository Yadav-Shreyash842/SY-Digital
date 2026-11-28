import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  ShieldAlert,
  Activity,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  RefreshCw,
  Download,
  Globe,
  Monitor,
  Clock,
  Eye,
  Inbox,
} from 'lucide-react'
import toast from 'react-hot-toast'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import Pagination from '../../components/ui/Pagination'
import Skeleton from '../../components/ui/Skeleton'
import auditService from '../../services/audit.service'
import useSocket from '../../hooks/useSocket'
import { cn } from '../../utils/cn'

const severityBadge = {
  info: 'blue',
  warning: 'warning',
  critical: 'danger',
}

const MODULES = [
  'auth',
  'projects',
  'project-requests',
  'blogs',
  'services',
  'meetings',
  'payments',
  'messages',
  'users',
  'roles',
  'settings',
  'media',
  'reviews',
]

function timeAgo(dateStr) {
  if (!dateStr) return '-'
  const diff = Math.max(0, Date.now() - new Date(dateStr).getTime())
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatDateTime(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export default function AdminAuditLogsPage() {
  const { connect } = useSocket()
  const [logs, setLogs] = useState([])
  const [stats, setStats] = useState({ total: 0, today: 0, failed: 0, critical: 0 })
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const [search, setSearch] = useState('')
  const [moduleFilter, setModuleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [severityFilter, setSeverityFilter] = useState('')
  const [selectedLog, setSelectedLog] = useState(null)

  const fetchLogs = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit: 15 }
      if (search) params.search = search
      if (moduleFilter) params.module = moduleFilter
      if (statusFilter) params.status = statusFilter
      if (severityFilter) params.severity = severityFilter

      const res = await auditService.list(params)
      setLogs(res?.logs || [])
      setTotal(res?.total || 0)
      setTotalPages(res?.totalPages || 1)
    } catch {
      toast.error('Failed to load audit logs')
    } finally {
      setLoading(false)
    }
  }, [page, search, moduleFilter, statusFilter, severityFilter])

  const fetchStats = useCallback(async () => {
    try {
      const res = await auditService.stats()
      if (res) setStats(res)
    } catch {
      // silent
    }
  }, [])

  useEffect(() => {
    fetchLogs()
  }, [fetchLogs])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  useEffect(() => {
    setPage(1)
  }, [search, moduleFilter, statusFilter, severityFilter])

  useEffect(() => {
    const socket = connect()
    if (!socket) return
    const onNew = () => {
      fetchStats()
      if (page === 1) fetchLogs()
    }
    socket.on('audit:new', onNew)
    return () => socket.off('audit:new', onNew)
  }, [connect, page, fetchLogs, fetchStats])

  const handleExport = () => {
    if (logs.length === 0) return toast.error('No logs to export')
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `audit-logs-page-${page}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Audit logs exported')
  }

  const statCards = [
    { label: 'Total Events', value: stats.total, icon: Activity, tone: 'bg-[#E3F5EC] text-[#15423B]' },
    { label: 'Today', value: stats.today, icon: Clock, tone: 'bg-[#E6F1FE] text-[#2563EB]' },
    { label: 'Failed Events', value: stats.failed, icon: XCircle, tone: 'bg-[#FEF3C7] text-[#D97706]' },
    { label: 'Critical Alerts', value: stats.critical, icon: ShieldAlert, tone: 'bg-[#FEE2E2] text-[#DC2626]' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <Breadcrumb items={[{ label: 'Administration' }, { label: 'Audit Logs' }]} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.04 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">Audit Logs</h1>
          <p className="mt-1 text-sm text-text-muted">
            Human-readable trail of user actions, errors, IP addresses, and security events.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
          <Button variant="outline" className="!h-11 w-full !px-4 !text-sm sm:w-auto sm:!px-5" onClick={() => { fetchLogs(); fetchStats() }}>
            <RefreshCw strokeWidth={1.75} className="h-4 w-4" />
            Refresh
          </Button>
          <Button variant="light" className="!h-11 w-full !px-4 !text-sm sm:w-auto sm:!px-5" onClick={handleExport}>
            <Download strokeWidth={1.75} className="h-4 w-4" />
            Export JSON
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid (2-up on mobile, 4-up on xl) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-[20px] border border-border bg-white p-4 shadow-sm sm:rounded-card sm:p-5">
            <div className={cn('mb-3 flex h-10 w-10 items-center justify-center rounded-xl', card.tone)}>
              <card.icon strokeWidth={1.75} className="h-5 w-5" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-muted sm:text-xs">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-[#111827] sm:text-3xl">{(card.value || 0).toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-[20px] border border-border bg-white p-3.5 shadow-sm sm:p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative md:col-span-1">
            <Search strokeWidth={1.75} className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user, IP, path, error..."
              className="h-10 w-full rounded-input border border-border bg-[#F6F7F5] pl-10 pr-3 text-sm text-[#111827] placeholder:text-text-muted outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="h-10 rounded-input border border-border bg-[#F6F7F5] px-3 text-sm text-[#111827] outline-none focus:border-primary"
          >
            <option value="">All Modules</option>
            {MODULES.map((m) => (
              <option key={m} value={m}>{m.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-input border border-border bg-[#F6F7F5] px-3 text-sm text-[#111827] outline-none focus:border-primary"
          >
            <option value="">All Status</option>
            <option value="success">Success</option>
            <option value="failed">Failed / Error</option>
          </select>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="h-10 rounded-input border border-border bg-[#F6F7F5] px-3 text-sm text-[#111827] outline-none focus:border-primary"
          >
            <option value="">All Severities</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Index */}
      {loading ? (
        <div className="space-y-3 rounded-[20px] border border-border bg-white p-4 shadow-sm">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[20px] border border-border bg-white px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6F7F5]">
            <Inbox strokeWidth={1.5} className="h-7 w-7 text-text-muted" />
          </div>
          <p className="text-lg font-semibold text-[#111827]">No audit logs yet</p>
          <p className="mt-1 text-sm text-text-muted">Actions and system events will appear here automatically.</p>
        </div>
      ) : (
        <>
          {/* Mobile stacked card index */}
          <div className="space-y-3 md:hidden">
            {logs.map((log) => (
              <div
                key={log._id}
                onClick={() => setSelectedLog(log)}
                className="rounded-[18px] border border-border bg-white p-3.5 shadow-sm transition active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug text-[#111827]">{log.summary}</p>
                    <p className="mt-1 truncate text-xs text-text-muted">
                      {log.actorName} · {log.ipAddress}
                    </p>
                  </div>
                  <Badge variant={severityBadge[log.severity] || 'gray'}>
                    {log.severity}
                  </Badge>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <Badge variant={log.status === 'failed' ? 'danger' : 'success'}>
                      {log.status === 'failed' ? 'Failed' : 'Success'}
                    </Badge>
                    <Badge variant="primary">{log.module}</Badge>
                  </div>
                  <span className="text-text-muted">{timeAgo(log.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table index */}
          <div className="hidden overflow-hidden rounded-[20px] border border-border bg-white shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-[#F8FAF9]">
                    {['Event', 'Actor', 'Module', 'IP & Device', 'Status', 'Time', ''].map((h) => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr
                      key={log._id}
                      onClick={() => setSelectedLog(log)}
                      className="cursor-pointer border-b border-border transition hover:bg-[#F6F7F5] last:border-0"
                    >
                      <td className="max-w-md px-5 py-4">
                        <p className="line-clamp-2 text-sm font-medium text-[#111827]">{log.summary}</p>
                        <p className="mt-0.5 truncate text-xs text-text-muted">
                          {log.method} {log.path}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-[#111827]">{log.actorName}</p>
                        <p className="text-xs text-text-muted capitalize">{log.actorRole}</p>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant="primary">{log.module}</Badge>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-[#111827]">{log.ipAddress}</p>
                        <p className="text-xs text-text-muted">{log.browser} · {log.os}</p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          {log.status === 'failed' ? (
                            <AlertTriangle className="h-4 w-4 text-danger" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          )}
                          <Badge variant={severityBadge[log.severity] || 'gray'}>{log.severity}</Badge>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-text-muted whitespace-nowrap">
                        {timeAgo(log.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setSelectedLog(log) }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-text-muted hover:bg-[#F6F7F5] hover:text-[#111827]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            onPageChange={setPage}
          />
        </>
      )}

      {/* Detailed Audit Inspector Modal */}
      <Modal
        isOpen={!!selectedLog}
        onClose={() => setSelectedLog(null)}
        title="Audit Event Details"
        size="lg"
      >
        {selectedLog && (
          <div className="space-y-4 text-sm">
            <div className={cn(
              'rounded-2xl border p-4',
              selectedLog.status === 'failed'
                ? 'border-danger/30 bg-danger/10'
                : 'border-border bg-[#F6F7F5]',
            )}>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant={selectedLog.status === 'failed' ? 'danger' : 'success'}>
                  {selectedLog.status === 'failed' ? 'Failed' : 'Success'}
                </Badge>
                <Badge variant={severityBadge[selectedLog.severity] || 'gray'}>
                  {selectedLog.severity}
                </Badge>
                <Badge variant="primary">{selectedLog.module}</Badge>
                <span className="text-xs text-text-muted ml-auto">{formatDateTime(selectedLog.createdAt)}</span>
              </div>
              <p className="font-semibold text-[#111827]">{selectedLog.summary}</p>
              {selectedLog.errorReason && (
                <p className="mt-2 text-xs text-danger">
                  <strong>Reason:</strong> {selectedLog.errorReason}
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-3.5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Actor</p>
                <p className="font-semibold text-[#111827]">{selectedLog.actorName}</p>
                {selectedLog.actorEmail && <p className="text-xs text-text-secondary">{selectedLog.actorEmail}</p>}
                <p className="mt-1 text-xs capitalize text-text-muted">Role: {selectedLog.actorRole}</p>
              </div>
              <div className="rounded-2xl border border-border p-3.5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Network & Device</p>
                <p className="flex items-center gap-1.5 font-medium text-[#111827]">
                  <Globe className="h-3.5 w-3.5 text-text-muted" />
                  {selectedLog.ipAddress}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
                  <Monitor className="h-3.5 w-3.5 text-text-muted" />
                  {selectedLog.deviceType} · {selectedLog.browser} on {selectedLog.os}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border p-3.5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Request Info</p>
              <div className="grid gap-2 text-xs sm:grid-cols-2">
                <p><span className="text-text-muted">Endpoint:</span> <code className="font-mono text-[#111827]">{selectedLog.method} {selectedLog.path}</code></p>
                <p><span className="text-text-muted">Status Code:</span> <span className="font-semibold text-[#111827]">{selectedLog.statusCode}</span></p>
                <p><span className="text-text-muted">Duration:</span> <span className="font-semibold text-[#111827]">{selectedLog.durationMs} ms</span></p>
                <p className="truncate"><span className="text-text-muted">Request ID:</span> <span className="font-mono text-[#111827]">{selectedLog.requestId || '-'}</span></p>
              </div>
            </div>

            {selectedLog.changes?.length > 0 && (
              <div className="rounded-2xl border border-border p-3.5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Field Changes</p>
                <div className="space-y-2">
                  {selectedLog.changes.map((c, idx) => (
                    <div key={idx} className="rounded-xl bg-[#F6F7F5] p-2.5 text-xs">
                      <span className="font-semibold text-[#111827]">{c.field}:</span>{' '}
                      <span className="text-danger line-through">{String(c.before ?? 'empty')}</span>{' '}
                      → <span className="font-medium text-success">{String(c.after ?? 'empty')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
