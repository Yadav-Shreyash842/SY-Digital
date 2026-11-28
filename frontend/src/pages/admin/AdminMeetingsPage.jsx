import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Badge from '../../components/ui/Badge'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Select from '../../components/ui/Select'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import Timeline from '../../components/ui/Timeline'
import useSocket from '../../hooks/useSocket'
import meetingService from '../../services/meeting.service'
import MeetingStatsCards from '../../components/admin/meetings/MeetingStatsCards'
import MeetingFilterBar from '../../components/admin/meetings/MeetingFilterBar'
import MeetingDataTable from '../../components/admin/meetings/MeetingDataTable'
import MeetingRightPanel from '../../components/admin/meetings/MeetingRightPanel'
import { Clock, CheckCircle, XCircle, Ban, CalendarClock, Pencil, Trash2 } from 'lucide-react'

const statusVariant = {
  pending: 'warning',
  approved: 'success',
  completed: 'blue',
  cancelled: 'danger',
  rejected: 'gray',
}

const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const historyIcon = {
  created: Clock,
  approved: CheckCircle,
  completed: CheckCircle,
  cancelled: Ban,
  rejected: XCircle,
  updated: CalendarClock,
}

export default function AdminMeetingsPage() {
  const { connect } = useSocket()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [statsLoading, setStatsLoading] = useState(true)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const [selectedMeeting, setSelectedMeeting] = useState(null)
  const [showView, setShowView] = useState(false)
  const [showReschedule, setShowReschedule] = useState(false)
  const [showCancel, setShowCancel] = useState(false)
  const [showStatusConfirm, setShowStatusConfirm] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [selected, setSelected] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  const [editData, setEditData] = useState({
    meetingType: 'online',
    meetingDate: '',
    meetingTime: '',
    duration: 30,
    projectRequirements: '',
    budget: '',
  })

  const [rescheduleData, setRescheduleData] = useState({ meetingDate: '', meetingTime: '' })
  const [cancelReason, setCancelReason] = useState('')
  const [statusAction, setStatusAction] = useState({ status: '', adminNotes: '', meetingLink: '' })
  const [meetingHistory, setMeetingHistory] = useState([])

  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, completed: 0, cancelled: 0, rejected: 0 })

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit: 10 }
      if (search) params.search = search
      if (statusFilter) params.status = statusFilter
      if (typeFilter) params.meetingType = typeFilter

      const res = await meetingService.list(params)
      const payload = res?.data
      setData(payload?.meetings || [])
      setTotalPages(payload?.pagination?.totalPages || 1)
      setTotal(payload?.pagination?.totalItems || 0)
    } catch {
      toast.error('Failed to load meetings')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter, typeFilter])

  const fetchStats = useCallback(async () => {
    setStatsLoading(true)
    try {
      const allRes = await meetingService.list({ limit: 1000 })
      const allMeetings = allRes?.data?.meetings || []
      setStats({
        total: allMeetings.length,
        pending: allMeetings.filter((m) => m.status === 'pending').length,
        approved: allMeetings.filter((m) => m.status === 'approved').length,
        completed: allMeetings.filter((m) => m.status === 'completed').length,
        cancelled: allMeetings.filter((m) => m.status === 'cancelled').length,
        rejected: allMeetings.filter((m) => m.status === 'rejected').length,
      })
    } catch {
      // silent
    } finally {
      setStatsLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])
  useEffect(() => { fetchStats() }, [fetchStats])
  useEffect(() => { setPage(1) }, [search, statusFilter, typeFilter])

  useEffect(() => {
    const socket = connect()
    if (!socket) return
    const handleNewMeeting = () => { fetchData(); fetchStats() }
    socket.on('newMeeting', handleNewMeeting)
    return () => { socket.off('newMeeting', handleNewMeeting) }
  }, [connect, fetchData, fetchStats])

  const statusDistribution = useMemo(() => {
    const map = {}
    data.forEach((m) => {
      const s = m.status || 'other'
      map[s] = (map[s] || 0) + 1
    })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [data])

  const openView = async (row) => {
    setSelected(row)
    setShowView(true)
    try {
      const res = await meetingService.getById(row._id)
      const detail = res?.data
      if (detail) setSelected(detail)
      const histRes = await meetingService.history(row._id)
      setMeetingHistory(histRes?.data || detail?.history || [])
    } catch {
      toast.error('Failed to load meeting details')
    }
  }

  const openReschedule = (row) => {
    setSelected(row)
    setRescheduleData({
      meetingDate: row.meetingDate ? new Date(row.meetingDate).toISOString().split('T')[0] : '',
      meetingTime: row.meetingTime || '',
    })
    setShowReschedule(true)
  }

  const openCancel = (row) => {
    setSelected(row)
    setCancelReason('')
    setShowCancel(true)
  }

  const openStatusAction = (row, status) => {
    setSelected(row)
    setStatusAction({ status, adminNotes: '', meetingLink: '' })
    setShowStatusConfirm(true)
  }

  const handleStatusUpdate = async () => {
    setFormLoading(true)
    try {
      await meetingService.updateStatus(selected._id, {
        status: statusAction.status,
        adminNotes: statusAction.adminNotes,
        meetingLink: statusAction.meetingLink,
      })
      toast.success(`Meeting ${statusAction.status}`)
      setShowStatusConfirm(false)
      fetchData()
      fetchStats()
      if (showView) openView(selected)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update status')
    } finally {
      setFormLoading(false)
    }
  }

  const handleReschedule = async () => {
    if (!rescheduleData.meetingDate || !rescheduleData.meetingTime) {
      toast.error('Please select date and time')
      return
    }
    setFormLoading(true)
    try {
      await meetingService.reschedule(selected._id, rescheduleData)
      toast.success('Meeting rescheduled')
      setShowReschedule(false)
      fetchData()
      if (showView) openView(selected)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to reschedule')
    } finally {
      setFormLoading(false)
    }
  }

  const handleCancel = async () => {
    if (!cancelReason.trim()) {
      toast.error('Please provide a reason')
      return
    }
    setFormLoading(true)
    try {
      await meetingService.cancel(selected._id, cancelReason)
      toast.success('Meeting cancelled')
      setShowCancel(false)
      fetchData()
      fetchStats()
      if (showView) openView(selected)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to cancel')
    } finally {
      setFormLoading(false)
    }
  }

  const openEdit = (row) => {
    setSelected(row)
    setEditData({
      meetingType: row.meetingType || 'online',
      meetingDate: row.meetingDate ? new Date(row.meetingDate).toISOString().split('T')[0] : '',
      meetingTime: row.meetingTime || '',
      duration: row.duration || 30,
      projectRequirements: row.projectRequirements || '',
      budget: row.budget ? String(row.budget) : '',
    })
    setShowEdit(true)
  }

  const handleEdit = async () => {
    if (!editData.meetingDate || !editData.meetingTime) {
      toast.error('Please select date and time')
      return
    }
    setFormLoading(true)
    try {
      await meetingService.update(selected._id, {
        meetingType: editData.meetingType,
        meetingDate: editData.meetingDate,
        meetingTime: editData.meetingTime,
        duration: Number(editData.duration) || 30,
        projectRequirements: editData.projectRequirements,
        budget: editData.budget ? Number(editData.budget) : 0,
      })
      toast.success('Meeting updated')
      setShowEdit(false)
      fetchData()
      if (showView) openView(selected)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update meeting')
    } finally {
      setFormLoading(false)
    }
  }

  const openDelete = (row) => {
    setSelected(row)
    setShowDelete(true)
  }

  const handleDelete = async () => {
    if (!selected) return
    setFormLoading(true)
    try {
      await meetingService.remove(selected._id)
      toast.success('Meeting deleted')
      setShowDelete(false)
      setSelected(null)
      setSelectedMeeting(null)
      setShowView(false)
      fetchData()
      fetchStats()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete meeting')
    } finally {
      setFormLoading(false)
    }
  }

  const timelineItems = meetingHistory.map((h) => ({
    date: formatDate(h.createdAt),
    title: h.action?.charAt(0).toUpperCase() + h.action?.slice(1),
    description: h.description,
    icon: historyIcon[h.action] || Clock,
  }))

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <Breadcrumb
          items={[
            { label: 'Meetings', href: '/admin/meetings' },
            { label: 'Manage Meetings' },
          ]}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.04, ease: 'easeInOut' }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">Meetings</h1>
          <p className="mt-1 text-sm text-text-muted">
            Schedule and manage client meetings.
          </p>
        </div>
      </motion.div>

      <MeetingStatsCards stats={stats} loading={statsLoading} />

      <MeetingFilterBar
        search={search}
        onSearchChange={setSearch}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        meetingType={typeFilter}
        onTypeChange={setTypeFilter}
      />

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0">
          <MeetingDataTable
            data={data}
            loading={loading}
            selectedId={selectedMeeting?._id}
            onSelect={setSelectedMeeting}
            onView={openView}
            onApprove={(m) => openStatusAction(m, 'approved')}
            onReject={(m) => openStatusAction(m, 'rejected')}
            onComplete={(m) => openStatusAction(m, 'completed')}
            onReschedule={openReschedule}
            onCancel={openCancel}
            pagination={{
              page,
              totalPages,
              total,
              onPageChange: setPage,
            }}
          />
        </div>

        <div className="hidden xl:block">
          <div className="sticky top-24">
            <MeetingRightPanel
              meeting={selectedMeeting}
              statusDistribution={statusDistribution}
            />
          </div>
        </div>
      </div>

      {/* View Details Modal */}
      <Modal isOpen={showView} onClose={() => setShowView(false)} title="Meeting Details" size="lg">
        {selected && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div><span className="text-text-secondary">Client:</span> <span className="font-medium text-[#111827]">{selected.name}</span></div>
              <div><span className="text-text-secondary">Email:</span> <span className="text-[#111827]">{selected.email}</span></div>
              <div><span className="text-text-secondary">Phone:</span> <span className="text-[#111827]">{selected.phone}</span></div>
              <div><span className="text-text-secondary">Service:</span> <Badge variant="primary">{selected.service?.title || '—'}</Badge></div>
              <div><span className="text-text-secondary">Type:</span> <Badge variant={selected.meetingType === 'online' ? 'blue' : 'primary'}>{selected.meetingType}</Badge></div>
              <div><span className="text-text-secondary">Status:</span> <Badge variant={statusVariant[selected.status]}>{selected.status?.charAt(0).toUpperCase() + selected.status?.slice(1)}</Badge></div>
              <div><span className="text-text-secondary">Date:</span> <span className="text-[#111827]">{formatDate(selected.meetingDate)}</span></div>
              <div><span className="text-text-secondary">Time:</span> <span className="text-[#111827]">{selected.meetingTime}</span></div>
              <div><span className="text-text-secondary">Duration:</span> <span className="text-[#111827]">{selected.duration || 30} min</span></div>
              <div><span className="text-text-secondary">Budget:</span> <span className="text-[#111827]">₹{selected.budget?.toLocaleString() || '0'}</span></div>
            </div>

            {selected.projectRequirements && (
              <div>
                <p className="text-sm text-text-muted mb-1">Requirements</p>
                <p className="text-sm text-text-secondary">{selected.projectRequirements}</p>
              </div>
            )}

            {selected.meetingType === 'online' && selected.meetingLink && (
              <div>
                <p className="text-sm text-text-muted mb-1">Meeting Link</p>
                <a href={selected.meetingLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">{selected.meetingLink}</a>
              </div>
            )}

            {selected.meetingType === 'offline' && selected.officeAddress && (
              <div>
                <p className="text-sm text-text-muted mb-1">Office Address</p>
                <p className="text-sm text-text-secondary">{selected.officeAddress}</p>
              </div>
            )}

            {selected.adminNotes && (
              <div>
                <p className="text-sm text-text-muted mb-1">Admin Notes</p>
                <p className="text-sm text-text-secondary">{selected.adminNotes}</p>
              </div>
            )}

            {selected.cancellationReason && (
              <div>
                <p className="text-sm text-text-secondary mb-1">Cancellation Reason</p>
                <p className="text-sm text-danger">{selected.cancellationReason}</p>
              </div>
            )}

            {timelineItems.length > 0 && (
              <div>
                <p className="text-sm text-text-muted mb-3">History</p>
                <Timeline items={timelineItems} />
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              {selected.status === 'pending' && (
                <>
                  <Button variant="primary" onClick={() => openStatusAction(selected, 'approved')}>Approve</Button>
                  <Button variant="danger" onClick={() => openStatusAction(selected, 'rejected')}>Reject</Button>
                </>
              )}
              {selected.status === 'approved' && (
                <>
                  <Button variant="primary" onClick={() => openStatusAction(selected, 'completed')}>Mark Complete</Button>
                  <Button variant="outline" onClick={() => { openReschedule(selected) }}>Reschedule</Button>
                  <Button variant="danger" onClick={() => openCancel(selected)}>Cancel</Button>
                </>
              )}
              <Button variant="outline" onClick={() => openEdit(selected)}>
                <Pencil strokeWidth={1.75} className="mr-1.5 h-4 w-4" />
                Edit
              </Button>
              <Button variant="danger" onClick={() => openDelete(selected)}>
                <Trash2 strokeWidth={1.75} className="mr-1.5 h-4 w-4" />
                Delete
              </Button>
              <Button variant="outline" onClick={() => setShowView(false)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Status Confirm Modal */}
      <Modal isOpen={showStatusConfirm} onClose={() => setShowStatusConfirm(false)} title={`${statusAction.status?.charAt(0).toUpperCase() + statusAction.status?.slice(1)} Meeting`} size="md">
        <div className="space-y-4">
          <Textarea
            label="Admin Notes"
            placeholder="Optional notes..."
            value={statusAction.adminNotes}
            onChange={(e) => setStatusAction({ ...statusAction, adminNotes: e.target.value })}
          />
          {statusAction.status === 'approved' && selected?.meetingType === 'online' && (
            <Input
              label="Meeting Link"
              placeholder="https://..."
              value={statusAction.meetingLink}
              onChange={(e) => setStatusAction({ ...statusAction, meetingLink: e.target.value })}
            />
          )}
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowStatusConfirm(false)}>Cancel</Button>
            <Button variant={statusAction.status === 'rejected' ? 'danger' : 'primary'} onClick={handleStatusUpdate} loading={formLoading}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>

      {/* Reschedule Modal */}
      <Modal isOpen={showReschedule} onClose={() => setShowReschedule(false)} title="Reschedule Meeting" size="md">
        <div className="space-y-4">
          <Input
            label="New Date"
            type="date"
            value={rescheduleData.meetingDate}
            onChange={(e) => setRescheduleData({ ...rescheduleData, meetingDate: e.target.value })}
          />
          <Input
            label="New Time"
            type="time"
            value={rescheduleData.meetingTime}
            onChange={(e) => setRescheduleData({ ...rescheduleData, meetingTime: e.target.value })}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowReschedule(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleReschedule} loading={formLoading}>Reschedule</Button>
          </div>
        </div>
      </Modal>

      {/* Cancel Modal */}
      <Modal isOpen={showCancel} onClose={() => setShowCancel(false)} title="Cancel Meeting" size="md">
        <div className="space-y-4">
          <Textarea
            label="Reason for Cancellation"
            placeholder="Provide a reason..."
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowCancel(false)}>Close</Button>
            <Button variant="danger" onClick={handleCancel} loading={formLoading}>Cancel Meeting</Button>
          </div>
        </div>
      </Modal>

      {/* Edit Meeting Modal */}
      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)} title="Edit Meeting" size="md">
        <div className="space-y-4">
          <Select
            label="Meeting Type"
            options={[
              { value: 'online', label: 'Online' },
              { value: 'offline', label: 'In Person' },
            ]}
            value={editData.meetingType}
            onChange={(v) => setEditData({ ...editData, meetingType: v })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Date"
              type="date"
              value={editData.meetingDate}
              onChange={(e) => setEditData({ ...editData, meetingDate: e.target.value })}
            />
            <Input
              label="Time"
              type="time"
              value={editData.meetingTime}
              onChange={(e) => setEditData({ ...editData, meetingTime: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Duration (minutes)"
              type="number"
              min="15"
              step="5"
              value={editData.duration}
              onChange={(e) => setEditData({ ...editData, duration: e.target.value })}
            />
            <Input
              label="Budget (INR)"
              type="number"
              min="0"
              value={editData.budget}
              onChange={(e) => setEditData({ ...editData, budget: e.target.value })}
            />
          </div>
          <Textarea
            label="Project Requirements"
            placeholder="Update the client's requirements..."
            rows={3}
            value={editData.projectRequirements}
            onChange={(e) => setEditData({ ...editData, projectRequirements: e.target.value })}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowEdit(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleEdit} loading={formLoading}>Save Changes</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Meeting Confirmation */}
      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Delete Meeting"
        message={`Are you sure you want to delete the meeting with "${selected?.name}"? This action cannot be undone.`}
        variant="danger"
      />
    </div>
  )
}
