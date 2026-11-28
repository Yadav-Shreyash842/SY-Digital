import { motion } from 'framer-motion'
import { Inbox } from 'lucide-react'
import { cn } from '../../../utils/cn'
import Badge from '../../ui/Badge'
import Pagination from '../../ui/Pagination'
import Skeleton from '../../ui/Skeleton'
import ProjectActionsDropdown from './ProjectActionsDropdown'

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
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function StatusDot({ status }) {
  const colors = {
    published: 'bg-success',
    draft: 'bg-warning',
    archived: 'bg-text-muted',
  }
  return (
    <div className="flex items-center gap-2">
      <span className={cn('h-2 w-2 rounded-full', colors[status] || 'bg-text-muted')} />
      <span className="text-sm capitalize text-text-secondary">{status}</span>
    </div>
  )
}

export default function ProjectDataTable({
  data,
  loading,
  selectedId,
  onSelect,
  onView,
  onEdit,
  onDuplicate,
  onToggleStatus,
  onDelete,
  pagination,
}) {
  if (loading) {
    return (
      <div className="rounded-[20px] border border-border bg-white p-4 shadow-sm">
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className="flex-1">
                <Skeleton className="mb-2 h-4 w-1/3" />
                <Skeleton className="h-3 w-1/5" />
              </div>
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[20px] border border-border bg-white px-6 py-16 text-center shadow-sm">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6F7F5]">
          <Inbox strokeWidth={1.5} className="h-7 w-7 text-text-muted" />
        </div>
        <p className="text-lg font-semibold text-[#111827]">No projects found</p>
        <p className="mt-1 text-sm text-text-muted">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Mobile stacked card index */}
      <div className="space-y-3 md:hidden">
        {data.map((project) => {
          const isSelected = selectedId === project._id
          return (
            <div
              key={project._id}
              onClick={() => onSelect?.(project)}
              className={cn(
                'rounded-[18px] border border-border bg-white p-3.5 shadow-sm transition active:scale-[0.99]',
                isSelected && 'border-primary/40 bg-[#E3F5EC]/60',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {project.images?.[0]?.url ? (
                    <img
                      src={project.images[0].url}
                      alt={project.title}
                      className="h-11 w-11 flex-shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[#E3F5EC] text-sm font-bold text-[#15423B]">
                      {project.title?.charAt(0) || 'P'}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#111827]">{project.title}</p>
                    {project.shortDescription && (
                      <p className="truncate text-xs text-text-muted">{project.shortDescription}</p>
                    )}
                  </div>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="shrink-0">
                  <ProjectActionsDropdown
                    project={project}
                    onView={onView}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onToggleStatus={onToggleStatus}
                    onDelete={onDelete}
                  />
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <StatusDot status={project.status} />
                  {project.category && <Badge variant="primary">{project.category}</Badge>}
                </div>
                <span className="truncate text-text-muted">
                  {project.clientName ? `${project.clientName} · ` : ''}{timeAgo(project.updatedAt)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Desktop table index */}
      <div className="hidden overflow-hidden rounded-[20px] border border-border bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-[#F8FAF9]">
                {['Project', 'Category', 'Client', 'Status', 'Featured', 'Completed', 'Updated', ''].map((h) => (
                  <th
                    key={h}
                    className={cn(
                      'px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text-muted',
                      h === '' && 'w-12',
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((project, i) => {
                const isSelected = selectedId === project._id

                return (
                  <motion.tr
                    key={project._id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03, ease: 'easeInOut' }}
                    onClick={() => onSelect?.(project)}
                    className={cn(
                      'cursor-pointer border-b border-border transition-all duration-200 last:border-0',
                      isSelected
                        ? 'bg-[#E3F5EC]/60'
                        : 'hover:bg-[#F6F7F5]',
                    )}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {project.images?.[0]?.url ? (
                          <img
                            src={project.images[0].url}
                            alt={project.title}
                            className="h-10 w-10 flex-shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#E3F5EC] text-sm font-bold text-[#15423B]">
                            {project.title?.charAt(0) || 'P'}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#111827]">
                            {project.title}
                          </p>
                          {project.shortDescription && (
                            <p className="truncate text-xs text-text-muted">
                              {project.shortDescription}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant="primary">{project.category}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-text-secondary">
                        {project.clientName || '-'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusDot status={project.status} />
                    </td>
                    <td className="px-5 py-4">
                      {project.isFeatured ? (
                        <Badge variant="primary">Featured</Badge>
                      ) : (
                        <span className="text-sm text-text-muted">-</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-text-secondary">
                        {project.completionDate ? formatDate(project.completionDate) : '-'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-text-muted">{timeAgo(project.updatedAt)}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div onClick={(e) => e.stopPropagation()}>
                        <ProjectActionsDropdown
                          project={project}
                          onView={onView}
                          onEdit={onEdit}
                          onDuplicate={onDuplicate}
                          onToggleStatus={onToggleStatus}
                          onDelete={onDelete}
                        />
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {pagination && data.length > 0 && (
        <div className="mt-4">
          <Pagination {...pagination} theme="light" />
        </div>
      )}
    </div>
  )
}
