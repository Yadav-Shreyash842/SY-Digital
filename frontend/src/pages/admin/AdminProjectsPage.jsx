import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { Plus, Download, FileText, FileSpreadsheet } from 'lucide-react'
import toast from 'react-hot-toast'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import Badge from '../../components/ui/Badge'
import Dropdown from '../../components/ui/Dropdown'
import projectService from '../../services/project.service'
import ProjectStatsCards from '../../components/admin/portfolio/ProjectStatsCards'
import ProjectFilterBar from '../../components/admin/portfolio/ProjectFilterBar'
import ProjectDataTable from '../../components/admin/portfolio/ProjectDataTable'
import ProjectFormModal from '../../components/admin/portfolio/ProjectFormModal'
import ProjectRightPanel from '../../components/admin/portfolio/ProjectRightPanel'
import {
  exportToCSV,
  exportToExcel,
  exportToPDF,
} from '../../utils/projectHelpers'

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function AdminProjectsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [statsLoading, setStatsLoading] = useState(true)

  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const [selectedProject, setSelectedProject] = useState(null)

  const [showCreate, setShowCreate] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [showView, setShowView] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [bulkActionType, setBulkActionType] = useState(null)
  const [editData, setEditData] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [viewTarget, setViewTarget] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  const [selectedIds, setSelectedIds] = useState(new Set())
  const requestIdRef = useRef(0)

  useEffect(() => {
    const trimmed = search.trim()
    if (!trimmed) {
      setDebouncedSearch('')
      setPage(1)
      return
    }
    const timer = setTimeout(() => {
      setDebouncedSearch(trimmed)
      setPage(1)
    }, 250)
    return () => clearTimeout(timer)
  }, [search])

  const fetchData = useCallback(async () => {
    const requestId = ++requestIdRef.current
    setLoading(true)
    try {
      const params = { page, limit: 10, sort }
      if (debouncedSearch) params.search = debouncedSearch
      if (categoryFilter) params.category = categoryFilter
      if (statusFilter) params.status = statusFilter
      const res = await projectService.list(params)
      if (requestId !== requestIdRef.current) return
      const payload = res?.data
      const nextProjects = payload?.projects || []
      setData(nextProjects)
      setTotalPages(payload?.pagination?.totalPages || payload?.totalPages || 1)
      setTotal(payload?.pagination?.totalItems ?? payload?.total ?? 0)
      setSelectedProject((prev) => (prev ? (nextProjects.find((p) => p._id === prev._id) || prev) : null))
    } catch {
      if (requestId === requestIdRef.current) {
        toast.error('Failed to load projects')
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false)
      }
    }
  }, [page, debouncedSearch, categoryFilter, statusFilter, sort])

  const fetchStats = useCallback(async () => {
    setStatsLoading(true)
    try {
      const res = await projectService.stats()
      setStats(res?.data || null)
    } catch {
      // silent
    } finally {
      setStatsLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])
  useEffect(() => { fetchStats() }, [fetchStats])

  const categoryDistribution = useMemo(() => {
    const map = {}
    data.forEach((p) => {
      const cat = p.category || 'Other'
      map[cat] = (map[cat] || 0) + 1
    })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [data])

  const handleCreate = async (payload) => {
    setFormLoading(true)
    try {
      await projectService.create(payload)
      toast.success('Project created successfully')
      setShowCreate(false)
      fetchData()
      fetchStats()
    } catch (err) {
      const detail = err?.response?.data?.errors?.[0]?.message
      toast.error(detail || err?.response?.data?.message || 'Failed to create project')
      throw err
    } finally {
      setFormLoading(false)
    }
  }

  const handleEdit = async (payload) => {
    setFormLoading(true)
    try {
      await projectService.update(editData._id, payload)
      toast.success('Project updated successfully')
      setShowEdit(false)
      setEditData(null)
      fetchData()
      fetchStats()
    } catch (err) {
      const detail = err?.response?.data?.errors?.[0]?.message
      toast.error(detail || err?.response?.data?.message || 'Failed to update project')
      throw err
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setFormLoading(true)
    try {
      await projectService.remove(deleteTarget._id)
      toast.success('Project deleted')
      setShowDelete(false)
      setDeleteTarget(null)
      if (selectedProject?._id === deleteTarget._id) setSelectedProject(null)
      setSelectedIds((prev) => {
        const next = new Set(prev)
        next.delete(deleteTarget._id)
        return next
      })
      fetchData()
      fetchStats()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete project')
    } finally {
      setFormLoading(false)
    }
  }

  const handleToggleStatus = async (project) => {
    const newStatus = project.status === 'published' ? 'draft' : 'published'
    try {
      await projectService.update(project._id, { status: newStatus })
      toast.success(`Project ${newStatus === 'published' ? 'published' : 'unpublished'}`)
      fetchData()
      fetchStats()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update status')
    }
  }

  const handleDuplicate = (project) => {
    setEditData({
      ...project,
      _id: undefined,
      slug: undefined,
      title: `${project.title} (Copy)`,
      status: 'draft',
      createdAt: undefined,
      updatedAt: undefined,
    })
    setShowCreate(true)
  }

  const handleExport = (type) => {
    let exportData = data

    if (data.length < totalPages * 10) {
      projectService.list({ limit: 1000, search: debouncedSearch, status: statusFilter, category: categoryFilter, sort })
        .then((res) => {
          exportData = res.data.projects
          runExport(type, exportData)
        })
        .catch(() => toast.error('Failed to fetch all projects for export.'))
    } else {
      runExport(type, exportData)
    }
  }

  const runExport = (type, exportData) => {
    if (exportData.length === 0) return toast.error('No projects to export.')
    try {
      switch (type) {
        case 'csv':
          exportToCSV(exportData)
          toast.success('CSV exported successfully.')
          break
        case 'excel':
          exportToExcel(exportData)
          toast.success('Excel exported successfully.')
          break
        case 'pdf':
          exportToPDF(exportData)
          toast.success('PDF exported successfully.')
          break
      }
    } catch {
      toast.error('Export failed.')
    }
  }

  const handleBulkAction = (action) => {
    if (selectedIds.size === 0) return toast.error('Please select projects first.')
    setBulkActionType(action)
  }

  const executeBulkAction = async () => {
    const ids = Array.from(selectedIds)
    setFormLoading(true)
    try {
      if (bulkActionType === 'delete') {
        await projectService.bulkDelete(ids)
        toast.success(`${ids.length} project(s) deleted.`)
      } else {
        await projectService.bulkUpdateStatus(ids, bulkActionType)
        toast.success(`${ids.length} project(s) updated.`)
      }
      setSelectedIds(new Set())
      setBulkActionType(null)
      fetchData()
      fetchStats()
    } catch {
      toast.error('Bulk action failed.')
    } finally {
      setFormLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <Breadcrumb
          items={[
            { label: 'Projects', href: '/admin/projects' },
            { label: 'Manage Projects' },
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
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">Projects</h1>
          <p className="mt-1 text-sm text-text-muted">
            Track and manage all client projects.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
          <Dropdown
            trigger={
              <Button variant="outline" className="!h-11 w-full !px-4 !text-sm sm:w-auto sm:!px-5">
                <Download strokeWidth={1.75} className="h-4 w-4" />
                Export
              </Button>
            }
            items={[
              { label: 'Export as CSV', icon: FileText, onClick: () => handleExport('csv') },
              { label: 'Export as Excel', icon: FileSpreadsheet, onClick: () => handleExport('excel') },
              { label: 'Export as PDF', icon: FileText, onClick: () => handleExport('pdf') },
            ]}
          />
          <Button variant="light" className="!h-11 w-full !px-4 !text-sm sm:w-auto sm:!px-5" onClick={() => { setEditData(null); setShowCreate(true) }}>
            <Plus strokeWidth={1.75} className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </motion.div>

      <ProjectStatsCards stats={stats} loading={statsLoading} />

      <ProjectFilterBar
        search={search}
        onSearchChange={setSearch}
        category={categoryFilter}
        onCategoryChange={(v) => { setCategoryFilter(v); setPage(1) }}
        status={statusFilter}
        onStatusChange={(v) => { setStatusFilter(v); setPage(1) }}
        sort={sort}
        onSortChange={(v) => { setSort(v); setPage(1) }}
      />

      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 rounded-card border border-primary/20 bg-primary/5 px-3 sm:px-5 py-3">
          <span className="text-sm font-medium text-primary">
            {selectedIds.size} project{selectedIds.size > 1 ? 's' : ''} selected
          </span>
          <div className="h-5 w-px bg-primary/20" />
          <Button variant="lightOutline" onClick={() => handleBulkAction('published')} className="!h-9 !px-4 !text-xs" disabled={formLoading}>Publish</Button>
          <Button variant="lightOutline" onClick={() => handleBulkAction('archived')} className="!h-9 !px-4 !text-xs" disabled={formLoading}>Archive</Button>
          <Button variant="lightOutline" onClick={() => handleBulkAction('draft')} className="!h-9 !px-4 !text-xs" disabled={formLoading}>Set Draft</Button>
          <div className="h-5 w-px bg-primary/20" />
          <Button variant="danger" onClick={() => handleBulkAction('delete')} className="!h-9 !px-4 !text-xs" disabled={formLoading}>Delete Selected</Button>
          <Button variant="ghost" onClick={() => setSelectedIds(new Set())} className="!h-9 !px-3 !text-xs !text-gray-500">Clear</Button>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0">
          <ProjectDataTable
            data={data}
            loading={loading}
            selectedId={selectedProject?._id}
            onSelect={setSelectedProject}
            onView={(p) => { setViewTarget(p); setShowView(true) }}
            onEdit={(p) => { setEditData(p); setShowEdit(true) }}
            onDuplicate={handleDuplicate}
            onToggleStatus={handleToggleStatus}
            onDelete={(p) => { setDeleteTarget(p); setShowDelete(true) }}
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
            <ProjectRightPanel
              project={selectedProject}
              categoryDistribution={categoryDistribution}
            />
          </div>
        </div>
      </div>

      <ProjectFormModal
        key={editData?._id ? `copy-${editData._id}` : 'create'}
        isOpen={showCreate}
        onClose={() => { setShowCreate(false); setEditData(null) }}
        onSubmit={handleCreate}
        initialData={editData}
      />

      <ProjectFormModal
        key={editData?._id ? `edit-${editData._id}` : 'edit'}
        isOpen={showEdit}
        onClose={() => { setShowEdit(false); setEditData(null) }}
        onSubmit={handleEdit}
        initialData={editData}
      />

      <Modal isOpen={showView} onClose={() => { setShowView(false); setViewTarget(null) }} title="Project Details" size="lg">
        {viewTarget && (
          <div className="space-y-5">
            {viewTarget.images?.[0]?.url && (
              <div className="relative h-44 w-full overflow-hidden rounded-xl border border-border">
                <img src={viewTarget.images[0].url} alt={viewTarget.title} className="h-full w-full object-cover" />
              </div>
            )}
            <h3 className="text-xl font-bold text-[#111827]">{viewTarget.title}</h3>
            {viewTarget.shortDescription && (
              <p className="text-sm text-text-secondary">{viewTarget.shortDescription}</p>
            )}
            <p className="text-sm leading-relaxed text-text-secondary">{viewTarget.description}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-[#F6F7F5] px-4 py-3">
                <p className="text-xs text-text-muted">Category</p>
                <p className="mt-0.5 text-sm font-medium text-[#111827]">{viewTarget.category}</p>
              </div>
              <div className="rounded-xl border border-border bg-[#F6F7F5] px-4 py-3">
                <p className="text-xs text-text-muted">Client</p>
                <p className="mt-0.5 text-sm font-medium text-[#111827]">{viewTarget.clientName || '-'}</p>
              </div>
              <div className="rounded-xl border border-border bg-[#F6F7F5] px-4 py-3">
                <p className="text-xs text-text-muted">Status</p>
                <div className="mt-0.5">
                  <Badge variant={viewTarget.status === 'published' ? 'success' : viewTarget.status === 'archived' ? 'warning' : 'gray'}>
                    {viewTarget.status}
                  </Badge>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-[#F6F7F5] px-4 py-3">
                <p className="text-xs text-text-muted">Featured</p>
                <p className="mt-0.5 text-sm font-medium text-[#111827]">{viewTarget.isFeatured ? 'Yes' : 'No'}</p>
              </div>
              <div className="rounded-xl border border-border bg-[#F6F7F5] px-4 py-3">
                <p className="text-xs text-text-muted">Completion Date</p>
                <p className="mt-0.5 text-sm font-medium text-[#111827]">
                  {viewTarget.completionDate ? formatDate(viewTarget.completionDate) : 'In progress'}
                </p>
              </div>
            </div>
            {viewTarget.technologies?.length > 0 && (
              <div>
                <p className="mb-2 text-xs text-text-muted">Technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {viewTarget.technologies.map((t) => (
                    <span key={t} className="rounded-full border border-border bg-[#F6F7F5] px-2.5 py-0.5 text-xs text-text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              {viewTarget.liveUrl && (
                <a href={viewTarget.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-[#F6F7F5] px-4 py-2.5 text-sm font-medium text-[#111827] transition-all hover:bg-[#EAEEEC]">
                  Visit Live Site
                </a>
              )}
              {viewTarget.githubUrl && (
                <a href={viewTarget.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-[#F6F7F5] px-4 py-2.5 text-sm font-medium text-[#111827] transition-all hover:bg-[#EAEEEC]">
                  View Source Code
                </a>
              )}
            </div>
            <div className="flex justify-end border-t border-border pt-4">
              <Button variant="outline" onClick={() => { setShowView(false); setViewTarget(null) }}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => { setShowDelete(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        loading={formLoading}
        confirmVariant="danger"
      />

      <ConfirmDialog
        isOpen={!!bulkActionType}
        onClose={() => setBulkActionType(null)}
        onConfirm={executeBulkAction}
        title="Bulk Action"
        message={
          bulkActionType === 'delete'
            ? `Are you sure you want to delete ${selectedIds.size} project(s)? This action cannot be undone.`
            : `Are you sure you want to ${bulkActionType} ${selectedIds.size} project(s)?`
        }
        confirmLabel={bulkActionType === 'delete' ? 'Delete All' : bulkActionType === 'published' ? 'Publish All' : bulkActionType === 'archived' ? 'Archive All' : 'Set Draft'}
        confirmVariant={bulkActionType === 'delete' ? 'danger' : 'light'}
        loading={formLoading}
      />
    </div>
  )
}
