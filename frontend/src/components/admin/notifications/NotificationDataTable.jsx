import { motion } from 'framer-motion'
import { Inbox, Check, Trash2, Calendar, DollarSign, Star, MessageSquare, User, Settings } from 'lucide-react'
import { cn } from '../../../utils/cn'
import Badge from '../../ui/Badge'
import Pagination from '../../ui/Pagination'
import Skeleton from '../../ui/Skeleton'

const typeIconMap = {
  meeting: Calendar,
  payment: DollarSign,
  review: Star,
  message: MessageSquare,
  user: User,
  system: Settings,
}

const typeBadgeVariant = {
  meeting: 'blue',
  payment: 'success',
  review: 'primary',
  message: 'default',
  user: 'blue',
  system: 'warning',
}

const typeBgMap = {
  meeting: 'bg-[#E3F5EC] text-[#15423B]',
  payment: 'bg-[#DCFCE7] text-[#15803D]',
  review: 'bg-[#F3ECFE] text-[#7C3AED]',
  message: 'bg-[#F1F4F2] text-[#4B5563]',
  user: 'bg-[#E6F1FE] text-[#2563EB]',
  system: 'bg-[#FEF3C7] text-[#D97706]',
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
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function NotificationDataTable({
  data,
  loading,
  selectedId,
  onSelect,
  onMarkRead,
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
        <p className="text-lg font-semibold text-[#111827]">No notifications found</p>
        <p className="mt-1 text-sm text-text-muted">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Mobile stacked card index */}
      <div className="space-y-3 md:hidden">
        {data.map((n) => {
          const isSelected = selectedId === n._id
          const Icon = typeIconMap[n.type] || Calendar
          return (
            <div
              key={n._id}
              onClick={() => onSelect?.(n)}
              className={cn(
                'rounded-[18px] border border-border bg-white p-3.5 shadow-sm transition active:scale-[0.99]',
                isSelected && 'border-primary/40 bg-[#E3F5EC]/60',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className={cn('mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', typeBgMap[n.type] || 'bg-[#F1F4F2] text-text-secondary')}>
                    <Icon strokeWidth={1.75} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={cn('text-sm', n.isRead ? 'font-normal text-text-secondary' : 'font-semibold text-[#111827]')}>
                      {n.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-text-muted">{n.message}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
                  {!n.isRead && (
                    <button
                      type="button"
                      onClick={() => onMarkRead?.(n)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-primary/10 hover:text-primary active:scale-95"
                      title="Mark as read"
                    >
                      <Check strokeWidth={1.75} className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDelete?.(n)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-danger/10 hover:text-danger active:scale-95"
                    title="Delete"
                  >
                    <Trash2 strokeWidth={1.75} className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <Badge variant={typeBadgeVariant[n.type] || 'default'}>
                    {n.type?.charAt(0).toUpperCase() + n.type?.slice(1)}
                  </Badge>
                  <Badge variant={n.isRead ? 'success' : 'warning'}>
                    {n.isRead ? 'Read' : 'Unread'}
                  </Badge>
                </div>
                <span className="text-text-muted">{timeAgo(n.createdAt)}</span>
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
                {['Notification', 'Type', 'Status', 'Date', ''].map((h) => (
                  <th
                    key={h}
                    className={cn(
                      'px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text-muted',
                      h === '' && 'w-24',
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((n, i) => {
                const isSelected = selectedId === n._id
                const Icon = typeIconMap[n.type] || Calendar

                return (
                  <motion.tr
                    key={n._id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03, ease: 'easeInOut' }}
                    onClick={() => onSelect?.(n)}
                    className={cn(
                      'cursor-pointer border-b border-border transition-all duration-200 last:border-0',
                      isSelected ? 'bg-[#E3F5EC]/60' : 'hover:bg-[#F6F7F5]',
                    )}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className={cn('mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', typeBgMap[n.type] || 'bg-[#F1F4F2] text-text-secondary')}>
                          <Icon strokeWidth={1.75} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className={cn('text-sm', n.isRead ? 'font-normal text-text-secondary' : 'font-semibold text-[#111827]')}>
                            {n.title}
                          </p>
                          <p className="truncate text-xs text-text-muted max-w-xs">{n.message}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={typeBadgeVariant[n.type] || 'default'}>
                        {n.type?.charAt(0).toUpperCase() + n.type?.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={n.isRead ? 'success' : 'warning'}>
                        {n.isRead ? 'Read' : 'Unread'}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-text-muted">{timeAgo(n.createdAt)}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                        {!n.isRead && (
                          <button
                            onClick={() => onMarkRead?.(n)}
                            className="rounded-lg p-2 text-text-muted hover:bg-primary/10 hover:text-primary transition-colors"
                            title="Mark as read"
                          >
                            <Check strokeWidth={1.75} className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => onDelete?.(n)}
                          className="rounded-lg p-2 text-text-muted hover:bg-danger/10 hover:text-danger transition-colors"
                          title="Delete"
                        >
                          <Trash2 strokeWidth={1.75} className="h-4 w-4" />
                        </button>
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
