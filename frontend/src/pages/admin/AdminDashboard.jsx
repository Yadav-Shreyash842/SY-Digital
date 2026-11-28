import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  Calendar,
  Activity,
  FolderKanban,
  Check,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Badge from '../../components/ui/Badge'
import dashboardService from '../../services/dashboard.service'
import projectRequestService from '../../services/projectRequest.service'
import messageService from '../../services/message.service'
import notificationService from '../../services/notification.service'
import useSocket from '../../hooks/useSocket'

const Skeleton = ({ className }) => (
  <div className={`animate-pulse rounded-[24px] border border-border bg-white ${className}`} />
)

const statSkeletons = Array.from({ length: 4 }).map((_, i) => (
  <Skeleton key={i} className="p-6">
    <div className="flex items-center justify-between gap-3">
      <div className="h-12 w-12 rounded-2xl bg-[#E5EAE7]" />
      <div className="h-5 w-16 rounded-full bg-[#E5EAE7]" />
    </div>
    <div className="mt-6 h-4 w-24 rounded bg-[#E5EAE7]" />
    <div className="mt-3 h-8 w-28 rounded bg-[#E5EAE7]" />
  </Skeleton>
))

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatTime(timeStr) {
  if (!timeStr) return ''
  const [h, m] = timeStr.split(':')
  const hour = Number(h)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  return `${((hour + 11) % 12) + 1}:${m} ${ampm}`
}

function timeAgo(dateStr) {
  if (!dateStr) return ''
  const now = Date.now()
  const then = new Date(dateStr).getTime()
  const diff = Math.max(0, now - then)
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

function getStatusBadgeVariant(status) {
  const map = {
    pending: 'warning',
    approved: 'purple',
    completed: 'success',
    cancelled: 'danger',
    rejected: 'danger',
  }
  return map[status] || 'default'
}

export default function AdminDashboard() {
  const { connect } = useSocket()
  const [stats, setStats] = useState(null)
  const [monthlyAnalytics, setMonthlyAnalytics] = useState([])
  const [meetingStatusData, setMeetingStatusData] = useState([])
  const [recentMeetings, setRecentMeetings] = useState([])
  const [upcomingMeetings, setUpcomingMeetings] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [projectRequests, setProjectRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [approvingId, setApprovingId] = useState(null)
  const [messageStats, setMessageStats] = useState(null)
  const [recentMessages, setRecentMessages] = useState([])
  const [recentNotifications, setRecentNotifications] = useState([])

  const fetchDashboard = useCallback(async () => {
    setLoading(true)
    try {
      const [statsRes, recentRes, upcomingRes, activitiesRes, monthlyRes, statusRes] =
        await Promise.all([
          dashboardService.stats(),
          dashboardService.recentMeetings(),
          dashboardService.upcomingMeetings(),
          dashboardService.recentActivities(),
          dashboardService.monthlyAnalytics(),
          dashboardService.meetingStatusAnalytics(),
        ])

      if (statsRes?.success) setStats(statsRes.data)
      if (recentRes?.success) setRecentMeetings(recentRes.data)
      if (upcomingRes?.success) setUpcomingMeetings(upcomingRes.data)
      if (activitiesRes?.success) setRecentActivities(activitiesRes.data)
      if (monthlyRes?.success) setMonthlyAnalytics(monthlyRes.data)
      if (statusRes?.success) setMeetingStatusData(statusRes.data)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchProjectRequests = useCallback(async () => {
    try {
      const res = await projectRequestService.list({ limit: 10, status: 'pending' })
      const payload = res?.data
      setProjectRequests(payload?.requests || [])
    } catch {
      // silent
    }
  }, [])

  const fetchMessages = useCallback(async () => {
    try {
      const [statsRes, recentRes] = await Promise.all([
        messageService.stats(),
        messageService.recentMessages(),
      ])
      if (statsRes?.data) setMessageStats(statsRes.data)
      if (recentRes?.data) setRecentMessages(recentRes.data)
    } catch {
      // silent
    }
  }, [])

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await notificationService.recent()
      if (res?.data) setRecentNotifications(res.data)
    } catch {
      // silent
    }
  }, [])

  const fetchAll = useCallback(async () => {
    await Promise.all([fetchDashboard(), fetchProjectRequests(), fetchMessages(), fetchNotifications()])
  }, [fetchDashboard, fetchProjectRequests, fetchMessages, fetchNotifications])

  useEffect(() => { fetchAll() }, [fetchAll])

  useEffect(() => {
    const socket = connect()
    if (!socket) return
    const refresh = () => { fetchProjectRequests(); fetchMessages(); fetchNotifications() }
    socket.on('newProjectRequest', refresh)
    socket.on('projectRequestUpdated', refresh)
    socket.on('newMessage', refresh)
    socket.on('messageStatusUpdated', refresh)
    socket.on('messageReplied', refresh)
    socket.on('messageDeleted', refresh)
    socket.on('newNotification', refresh)
    socket.on('allNotificationsRead', refresh)
    socket.on('notificationDeleted', refresh)
    return () => {
      socket.off('newProjectRequest', refresh)
      socket.off('projectRequestUpdated', refresh)
      socket.off('newMessage', refresh)
      socket.off('messageStatusUpdated', refresh)
      socket.off('messageReplied', refresh)
      socket.off('messageDeleted', refresh)
      socket.off('newNotification', refresh)
      socket.off('allNotificationsRead', refresh)
      socket.off('notificationDeleted', refresh)
    }
  }, [connect, fetchProjectRequests, fetchMessages, fetchNotifications])

  const handleQuickApprove = async (req) => {
    setApprovingId(req._id)
    try {
      await projectRequestService.updateStatus(req._id, {
        status: 'approved',
        adminNotes: 'Approved from dashboard.',
      })
      toast.success(`Approved: ${req.title}`)
      fetchProjectRequests()
    } catch {
      toast.error('Failed to approve')
    } finally {
      setApprovingId(null)
    }
  }

  const statCards = useMemo(
    () => [
      {
        icon: CalendarCheck,
        label: 'Total Meetings',
        value: stats?.totalMeetings ?? 0,
        delta: '',
        tint: 'bg-[#E3F5EC] text-[#15803D]',
      },
      {
        icon: Clock,
        label: 'Pending',
        value: stats?.pendingMeetings ?? 0,
        delta: '',
        tint: 'bg-[#FDECE4] text-[#EA580C]',
      },
      {
        icon: CheckCircle2,
        label: 'Approved',
        value: stats?.approvedMeetings ?? 0,
        delta: '',
        tint: 'bg-[#E6F1FE] text-[#2563EB]',
      },
      {
        icon: CheckCircle2,
        label: 'Completed',
        value: stats?.completedMeetings ?? 0,
        delta: '',
        tint: 'bg-[#F3ECFE] text-[#7E22CE]',
      },
    ],
    [stats]
  )

  const chartData = useMemo(() => {
    if (!monthlyAnalytics?.length) return []
    return monthlyAnalytics
      .filter((d) => d.month && d.year)
      .map((d) => ({
        month: `${MONTH_NAMES[d.month - 1]} ${d.year}`,
        meetings: d.totalMeetings,
      }))
  }, [monthlyAnalytics])

  const pieData = useMemo(() => {
    if (!meetingStatusData?.length) return []
    const colors = { pending: '#D97706', approved: '#15423B', completed: '#16A34A', cancelled: '#DC2626', rejected: '#DC2626' }
    return meetingStatusData.map((d) => ({
      name: d.status.charAt(0).toUpperCase() + d.status.slice(1),
      value: d.total,
      color: colors[d.status] || '#6B7280',
    }))
  }, [meetingStatusData])

  if (loading) {
    return (
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="h-4 w-48 rounded bg-[#E5EAE7]" />
              <div className="mt-3 h-9 w-80 rounded bg-[#E5EAE7]" />
              <div className="mt-3 h-5 w-96 rounded bg-[#E5EAE7]" />
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="h-11 w-32 rounded-full bg-[#E5EAE7]" />
              <div className="h-11 w-36 rounded-full bg-[#E5EAE7]" />
            </div>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4">{statSkeletons}</div>
        <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
          <Skeleton className="p-6" style={{ minHeight: 400 }} />
          <Skeleton className="p-6" style={{ minHeight: 400 }} />
        </div>
      {projectRequests.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22, ease: 'easeInOut' }}
          className="rounded-[24px] border border-border bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309]">
                <FolderKanban strokeWidth={1.75} className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Action Required</p>
                <h2 className="text-2xl font-semibold text-text-primary">Pending project requests</h2>
              </div>
            </div>
            <Link
              to="/admin/project-requests"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15423B]"
            >
              View all
              <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {projectRequests.slice(0, 5).map((req) => (
              <div key={req._id} className="flex flex-col gap-4 rounded-[20px] border border-border bg-[#F6F7F5] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <p className="truncate font-semibold text-text-primary">{req.title}</p>
                    <Badge variant="warning">{req.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-text-secondary">
                    {req.clientName} &middot; {req.category} &middot; {formatDate(req.createdAt)}
                  </p>
                  {req.budget > 0 && (
                    <p className="mt-1 text-xs text-text-muted">Budget: INR {req.budget.toLocaleString()}</p>
                  )}
                </div>
                <button
                  onClick={() => handleQuickApprove(req)}
                  disabled={approvingId === req._id}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#DCFCE7] px-5 py-2.5 text-sm font-semibold text-[#15803D] transition hover:bg-[#BBF7D0] disabled:opacity-50"
                >
                  {approvingId === req._id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check strokeWidth={2} className="h-4 w-4" />
                  )}
                  Approve
                </button>
              </div>
            ))}
          </div>
        </motion.section>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
          <Skeleton className="p-6" style={{ minHeight: 320 }} />
          <Skeleton className="p-6" style={{ minHeight: 320 }} />
          <Skeleton className="p-6" style={{ minHeight: 320 }} />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#15423B]">Admin Dashboard</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">Dashboard overview</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#4B5563]">
              Real-time metrics for meetings, approvals, and team activity.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchAll}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E8E6] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-sm transition hover:bg-[#F6F7F5] disabled:opacity-50"
            >
              <Loader2 className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4">
        {statCards.map((stat, index) => {
          const iconBg = [
            'bg-[#E3F5EC] text-[#15423B]',
            'bg-[#FDECE4] text-[#EA580C]',
            'bg-[#F3ECFE] text-[#7C3AED]',
            'bg-[#E6F1FE] text-[#2563EB]',
          ][index % 4]
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeInOut' }}
              className="rounded-[20px] border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${iconBg}`}>
                  <stat.icon strokeWidth={1.75} className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:mt-5 sm:text-xs sm:tracking-[0.16em]">{stat.label}</p>
              <p className="mt-1.5 text-2xl font-bold text-[#111827] sm:mt-2 sm:text-3xl">{stat.value.toLocaleString()}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: 'easeInOut' }}
          className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#15423B]">Analytics</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Monthly meetings</h2>
            </div>
          </div>
          <div className="h-[320px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="meetingGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#15423B" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#15423B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E4E8E6" />
                  <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis stroke="#9CA3AF" tick={{ fill: '#6B7280', fontSize: 12 }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#FFFFFF',
                      border: '1px solid #E4E8E6',
                      borderRadius: '12px',
                      color: '#111827',
                      boxShadow: '0 8px 24px rgba(17,24,39,0.08)',
                    }}
                    formatter={(value) => [value, 'Meetings']}
                  />
                  <Area type="monotone" dataKey="meetings" stroke="#15423B" strokeWidth={2.5} fill="url(#meetingGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#6B7280]">No data available</div>
            )}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: 'easeInOut' }}
          className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
        >
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#15423B]">Status</p>
            <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Meeting status</h2>
          </div>
          <div className="h-52">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#6B7280]">No data</div>
            )}
          </div>
          <div className="mt-4 grid gap-3">
            {pieData.map((segment) => (
              <div key={segment.name} className="flex items-center gap-3 rounded-[16px] border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: segment.color }} />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">{segment.name}</p>
                  <p className="text-xs text-[#6B7280]">{segment.value} meeting{segment.value !== 1 ? 's' : ''}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25, ease: 'easeInOut' }}
          className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">Calendar</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Upcoming meetings</h2>
            </div>
            <span className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
              {upcomingMeetings.length} event{upcomingMeetings.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="space-y-4">
            {upcomingMeetings.length > 0 ? (
              upcomingMeetings.map((meeting) => (
                <div key={meeting._id} className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[#111827]">{meeting.name}</p>
                    <Badge variant={getStatusBadgeVariant(meeting.status)}>
                      {meeting.status}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-[#6B7280]">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(meeting.meetingDate)}
                    <Clock className="ml-1 h-3.5 w-3.5" />
                    {formatTime(meeting.meetingTime)}
                  </div>
                  <div className="mt-2 text-sm text-[#4B5563]">
                    {meeting.service?.title && <span>{meeting.service.title} &middot; </span>}
                    {meeting.email}
                  </div>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-[#6B7280]">No upcoming meetings</p>
            )}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28, ease: 'easeInOut' }}
          className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">Activity</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Recent activity</h2>
            </div>
            <span className="rounded-full bg-[#E3F5EC] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#15423B]">Live</span>
          </div>
          <div className="space-y-4">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, idx) => (
                <div key={`${activity.meetingId}-${idx}`} className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Activity className="h-3.5 w-3.5 text-[#15423B]" />
                      <p className="font-semibold text-[#111827]">{activity.clientName}</p>
                    </div>
                    <span className="text-xs text-[#6B7280]">{timeAgo(activity.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-sm text-[#4B5563]">
                    {activity.description || activity.action}
                  </p>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-[#6B7280]">No recent activity</p>
            )}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: 'easeInOut' }}
          className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">Meetings</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Recent requests</h2>
            </div>
            <span className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
              {recentMeetings.length}
            </span>
          </div>
          <div className="space-y-4">
            {recentMeetings.length > 0 ? (
              recentMeetings.map((meeting) => (
                <div key={meeting._id} className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[#111827]">{meeting.name}</p>
                    <Badge variant={getStatusBadgeVariant(meeting.status)}>
                      {meeting.status}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-[#6B7280]">
                    {formatDate(meeting.createdAt)}
                  </p>
                  <div className="mt-2 text-sm text-[#4B5563]">
                    {meeting.service?.title && <span>{meeting.service.title} &middot; </span>}
                    {meeting.email}
                  </div>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-[#6B7280]">No recent meetings</p>
            )}
          </div>
        </motion.section>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.32, ease: 'easeInOut' }}
        className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">Inbox</p>
            <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Recent messages</h2>
          </div>
          {messageStats && (
            <span className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
              {messageStats.unreadMessages ?? 0} unread / {messageStats.totalMessages ?? 0} total
            </span>
          )}
        </div>
        <div className="space-y-4">
          {recentMessages.length > 0 ? (
            recentMessages.map((msg) => (
              <div key={msg._id} className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#111827]">{msg.name}</p>
                  <Badge variant={msg.status === 'unread' ? 'warning' : 'default'}>{msg.status}</Badge>
                </div>
                <p className="mt-1 text-sm font-medium text-[#374151]">{msg.subject}</p>
                <p className="mt-1 line-clamp-2 text-sm text-[#6B7280]">{msg.message}</p>
                <p className="mt-2 text-xs text-[#9CA3AF]">{timeAgo(msg.createdAt)}</p>
              </div>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-[#6B7280]">No messages</p>
          )}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.36, ease: 'easeInOut' }}
        className="rounded-[24px] border border-[#E4E8E6] bg-white p-5 sm:p-6 shadow-sm"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">Notifications</p>
            <h2 className="mt-1 text-xl font-bold sm:text-2xl text-[#111827]">Recent notifications</h2>
          </div>
          {recentNotifications.some((n) => !n.isRead) && (
            <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706]">
              {recentNotifications.filter((n) => !n.isRead).length} unread
            </span>
          )}
        </div>
        <div className="space-y-4">
          {recentNotifications.length > 0 ? (
            recentNotifications.map((n) => (
              <div key={n._id} className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#111827]">{n.title}</p>
                  <Badge variant={n.isRead ? 'success' : 'warning'}>
                    {n.type?.charAt(0).toUpperCase() + n.type?.slice(1)}
                  </Badge>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-[#6B7280]">{n.message}</p>
                <p className="mt-2 text-xs text-[#9CA3AF]">{timeAgo(n.createdAt)}</p>
              </div>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-[#6B7280]">No notifications</p>
          )}
        </div>
      </motion.section>
    </div>
  )
}
