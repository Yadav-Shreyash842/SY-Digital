import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FolderKanban,
  FileText,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Briefcase,
  ArrowUpRight,
  Loader2,
  ClipboardList,
} from 'lucide-react'
import useAuth from '../../hooks/useAuth'
import useSocket from '../../hooks/useSocket'
import clientService from '../../services/client.service'
import toast from 'react-hot-toast'

export default function ClientDashboard() {
  const { user } = useAuth()
  const { connect } = useSocket()
  const fullName = user ? `${user.firstName} ${user.lastName}` : ''

  const [projects, setProjects] = useState([])
  const [meetings, setMeetings] = useState([])
  const [payments, setPayments] = useState([])
  const [messages, setMessages] = useState([])
  const [projectRequests, setProjectRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [dashboardRes, requestsRes] = await Promise.all([
          clientService.dashboard(),
          clientService.projectRequests(),
        ])
        const data = dashboardRes?.data || {}
        setProjects(data.projects || [])
        setMeetings(data.meetings || [])
        setPayments(data.payments || [])
        setMessages(data.messages || [])
        const requests = requestsRes?.data || []
        setProjectRequests(requests.length ? requests : (data.projectRequests || []))
      } catch {
        toast.error('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    if (user) fetchAll()
  }, [user])

  useEffect(() => {
    const socket = connect()
    if (!socket) return

    const handleUpdate = () => {
      Promise.all([
        clientService.dashboard(),
        clientService.projectRequests(),
      ]).then(([dashboardRes, requestsRes]) => {
        const data = dashboardRes?.data || {}
        setProjects(data.projects || [])
        setMeetings(data.meetings || [])
        setPayments(data.payments || [])
        setMessages(data.messages || [])
        const requests = requestsRes?.data || []
        setProjectRequests(requests.length ? requests : (data.projectRequests || []))
      }).catch(() => {})
    }

    socket.on('messageReplied', handleUpdate)
    socket.on('meetingStatusUpdated', handleUpdate)
    socket.on('meetingRescheduled', handleUpdate)
    socket.on('projectRequestUpdated', handleUpdate)

    return () => {
      socket.off('messageReplied', handleUpdate)
      socket.off('meetingStatusUpdated', handleUpdate)
      socket.off('meetingRescheduled', handleUpdate)
      socket.off('projectRequestUpdated', handleUpdate)
    }
  }, [connect])

  const upcomingMeetings = useMemo(() => {
    const now = new Date()
    return meetings
      .filter((m) => new Date(m.meetingDate) >= now && m.status !== 'cancelled')
      .sort((a, b) => new Date(a.meetingDate) - new Date(b.meetingDate))
  }, [meetings])
  const unpaidInvoices = useMemo(() => payments.filter((p) => p.paymentStatus === 'pending'), [payments])
  const unreadMessages = useMemo(() => messages.filter((m) => m.status === 'unread'), [messages])

  const stats = [
    { icon: FolderKanban, label: 'Active projects', value: projects.length, iconClass: 'bg-[#E3F5EC] text-[#15803D]', barClass: 'bg-[#15423B]' },
    { icon: Briefcase, label: 'Upcoming meetings', value: upcomingMeetings.length, iconClass: 'bg-[#E6F1FE] text-[#2563EB]', barClass: 'bg-[#2563EB]' },
    { icon: FileText, label: 'Pending invoices', value: unpaidInvoices.length, iconClass: 'bg-[#FDECE4] text-[#EA580C]', barClass: 'bg-[#EA580C]' },
    { icon: MessageSquare, label: 'Unread messages', value: unreadMessages.length, iconClass: 'bg-[#F3ECFE] text-[#7E22CE]', barClass: 'bg-[#7E22CE]' },
  ]

  const highlights = projects.slice(0, 3).map((p) => ({
    title: p.title,
    status: p.status === 'published' ? 'Active' : p.status === 'archived' ? 'Completed' : 'Draft',
    category: p.category,
    due: p.completionDate ? new Date(p.completionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'TBD',
  }))

  const recentMeetings = upcomingMeetings.slice(0, 3).map((m) => ({
    label: m.service?.title || 'Meeting',
    time: new Date(m.meetingDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' + m.meetingTime,
    type: m.meetingType === 'online' ? 'Video Call' : 'In Person',
  }))

  const notifications = [
    ...unpaidInvoices.slice(0, 2).map((p) => ({
      title: `Payment of ${p.currency || 'INR'} ${p.amount} is pending`,
      type: 'Payment reminder',
    })),
    ...unreadMessages.slice(0, 2).map((m) => ({
      title: m.subject || 'New message',
      type: 'Message',
    })),
  ]

  const pendingRequests = projectRequests.filter((r) => r.status === 'pending' || r.status === 'reviewing')
  const recentRequests = projectRequests.slice(0, 4)

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-2xl border border-[#A7DFC6] bg-gradient-to-br from-[#ECF6F0] via-[#F3F8F5] to-[#FFFFFF] p-5 text-[#111827] shadow-[0_16px_42px_rgba(15,118,110,0.08)] sm:rounded-4xl sm:p-8"
      >
        <div className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-[#16A34A]/14 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-[#0D9488]/10 blur-[80px]" />

        <div className="relative flex flex-col gap-5 sm:gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE5D0] bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] sm:px-4 sm:py-2">
              <Sparkles className="h-3.5 w-3.5 text-[#0F766E] sm:h-4 sm:w-4" strokeWidth={1.75} />
              Client Portal
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#111827] sm:mt-4 sm:text-3xl lg:text-4xl">
              Welcome back, <span className="text-[#0F766E]">{user?.firstName || 'Client'}.</span>
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[#4B5563] sm:mt-4 sm:text-lg sm:leading-8">
              Monitor every engagement, view upcoming milestones, and stay aligned with the team from one clean workspace.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:w-110">
            <div className="rounded-2xl border border-[#DCE5DF] bg-white/95 p-4 shadow-sm sm:rounded-[24px] sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F766E] sm:text-xs">Today</p>
              <p className="mt-2 text-lg font-bold text-[#111827] sm:mt-3 sm:text-2xl">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              <p className="mt-1.5 text-xs text-[#4B5563] sm:mt-2 sm:text-sm">
                {upcomingMeetings.length} meeting{upcomingMeetings.length !== 1 ? 's' : ''} &middot; {unpaidInvoices.length} pending.
              </p>
            </div>
            <div className="rounded-2xl border border-[#DCE5DF] bg-white/95 p-4 shadow-sm sm:rounded-[24px] sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F766E] sm:text-xs">Account</p>
              <p className="mt-2 text-lg font-bold text-[#111827] sm:mt-3 sm:text-2xl">{user?.role === 'admin' ? 'Admin' : 'Client'}</p>
              <p className="mt-1.5 truncate text-xs text-[#4B5563] sm:mt-2 sm:text-sm">{fullName || user?.email}</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05, ease: 'easeInOut' }}
        className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4"
      >
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-[24px] border border-border bg-white p-6 shadow-sm"
          >
            <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.iconClass}`}>
              <item.icon strokeWidth={1.75} className="h-5 w-5" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">{item.label}</p>
            <p className="mt-3 text-2xl font-bold text-text-primary sm:text-3xl">{item.value}</p>
            <div className="mt-4 h-1.5 rounded-full bg-[#EEF1EF] overflow-hidden">
              <div className={`h-full w-2/3 rounded-full ${item.barClass}`} />
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1, ease: 'easeInOut' }}
        className="grid gap-6 xl:grid-cols-[1.4fr_0.7fr]"
      >
        <section className="rounded-4xl border border-border bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Project highlights</p>
              <h2 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">Active delivery scores</h2>
            </div>
            <Link
              to="/client/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15423B]"
            >
              <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
              Open project board
            </Link>
          </div>

          <div className="mt-8 space-y-4">
            {highlights.length === 0 ? (
              <p className="text-sm text-text-muted">No projects yet. Your projects will appear here once assigned.</p>
            ) : (
              highlights.map((item) => (
                <div key={item.title} className="rounded-[20px] border border-border bg-[#F6F7F5] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-lg font-semibold text-text-primary">{item.title}</p>
                      <p className="mt-1 text-sm text-text-secondary">Due {item.due} · {item.status}</p>
                    </div>
                    <span className="rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#15423B]">{item.category}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="grid gap-6">
          <div className="rounded-4xl border border-border bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Upcoming meetings</p>
                <h3 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">Next sessions</h3>
              </div>
              <span className="rounded-full bg-[#F1F4F2] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary">
                {upcomingMeetings.length} scheduled
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {recentMeetings.length === 0 ? (
                <p className="text-sm text-text-muted">No upcoming meetings.</p>
              ) : (
                recentMeetings.map((meeting) => (
                  <div key={meeting.label + meeting.time} className="rounded-[18px] border border-border bg-[#F6F7F5] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-text-primary">{meeting.label}</p>
                      <span className="text-sm text-text-secondary">{meeting.time}</span>
                    </div>
                    <p className="mt-2 text-sm text-text-muted">{meeting.type}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-4xl border border-border bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Notifications</p>
                <h3 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">Action required</h3>
              </div>
              <span className="rounded-full bg-[#E3F5EC] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#15423B]">Latest</span>
            </div>
            <div className="mt-6 space-y-4">
              {notifications.length === 0 ? (
                <p className="text-sm text-text-muted">All caught up! No pending actions.</p>
              ) : (
                notifications.map((note) => (
                  <div key={note.title} className="rounded-[18px] border border-border bg-[#F6F7F5] p-4">
                    <p className="font-semibold text-text-primary">{note.title}</p>
                    <p className="mt-1 text-sm text-text-muted">{note.type}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </motion.div>

      {recentRequests.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: 'easeInOut' }}
        >
          <section className="rounded-4xl border border-border bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309]">
                  <ClipboardList strokeWidth={1.75} className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Project Requests</p>
                  <h2 className="mt-1 text-xl font-bold text-text-primary sm:text-2xl">
                    {pendingRequests.length > 0 ? `${pendingRequests.length} pending review` : 'Your requests'}
                  </h2>
                </div>
              </div>
              <Link
                to="/client/request-project"
                className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15423B]"
              >
                <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                New request
              </Link>
            </div>
            <div className="mt-8 space-y-4">
              {recentRequests.map((req) => (
                <div key={req._id} className="rounded-[20px] border border-border bg-[#F6F7F5] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="text-lg font-semibold text-text-primary">{req.title}</p>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                          req.status === 'approved' ? 'bg-[#DCFCE7] text-[#15803D]' :
                          req.status === 'rejected' ? 'bg-[#FEE2E2] text-[#B91C1C]' :
                          req.status === 'reviewing' ? 'bg-[#E6F1FE] text-[#1D4ED8]' :
                          'bg-[#FEF3C7] text-[#B45309]'
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-text-secondary">
                        {req.category} &middot; Submitted {new Date(req.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    {req.projectId && (
                      <Link
                        to="/client/projects"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-text-primary transition hover:border-[#15423B]"
                      >
                        View project
                        <ArrowRight strokeWidth={1.75} className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15, ease: 'easeInOut' }}
        className="grid gap-6 xl:grid-cols-2"
      >
        <div className="rounded-4xl border border-border bg-white p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Quick actions</p>
          <h3 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">Navigate your portal</h3>
          <div className="mt-6 space-y-3">
            {[
              { to: '/client/projects', label: 'View Projects', desc: 'Track progress across all engagements' },
              { to: '/client/request-project', label: 'Request Project', desc: 'Submit a new project idea' },
              { to: '/client/meetings', label: 'View Meetings', desc: 'Check upcoming session schedule' },
              { to: '/client/invoices', label: 'View Invoices', desc: 'Review billing and payment history' },
              { to: '/client/messages', label: 'View Messages', desc: 'Respond to team communications' },
            ].map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="flex items-center justify-between rounded-[18px] border border-border bg-[#F6F7F5] p-4 transition hover:border-[#15423B]/40 hover:bg-[#E3F5EC]/40"
              >
                <div>
                  <p className="font-semibold text-text-primary">{action.label}</p>
                  <p className="text-sm text-text-secondary">{action.desc}</p>
                </div>
                <ArrowRight strokeWidth={1.75} className="h-4 w-4 text-text-muted" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-4xl border border-border bg-white p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">Support</p>
          <h3 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">Need assistance?</h3>
          <p className="mt-4 text-sm leading-7 text-text-secondary">
            Reach out to your dedicated account team or send a message for urgent requests.
          </p>
          <Link
            to="/client/messages"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#15423B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F312C]"
          >
            Contact support
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
