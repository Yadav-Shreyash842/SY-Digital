import { motion } from 'framer-motion'
import { Star, Inbox } from 'lucide-react'
import { cn } from '../../../utils/cn'
import Badge from '../../ui/Badge'
import Pagination from '../../ui/Pagination'
import Skeleton from '../../ui/Skeleton'
import ReviewActionsDropdown from './ReviewActionsDropdown'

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

function StatusDot({ status }) {
  const colors = {
    approved: 'bg-success',
    pending: 'bg-warning',
    rejected: 'bg-danger',
  }
  return (
    <div className="flex items-center gap-2">
      <span className={cn('h-2 w-2 rounded-full', colors[status] || 'bg-text-muted')} />
      <span className="text-sm capitalize text-text-secondary">{status}</span>
    </div>
  )
}

function StarRating({ value }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          strokeWidth={1.75}
          className={cn(
            'h-3.5 w-3.5',
            star <= value ? 'fill-warning text-warning' : 'text-text-muted',
          )}
        />
      ))}
    </div>
  )
}

export default function ReviewDataTable({
  data,
  loading,
  selectedId,
  onSelect,
  onView,
  onEdit,
  onApprove,
  onReject,
  onToggleFeatured,
  onDelete,
  pagination,
}) {
  if (loading) {
    return (
      <div className="rounded-[20px] border border-border bg-white p-4 shadow-sm">
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="flex-1">
                <Skeleton className="mb-2 h-4 w-1/4" />
                <Skeleton className="h-3 w-1/6" />
              </div>
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="h-4 w-20" />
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
        <p className="text-lg font-semibold text-[#111827]">No reviews found</p>
        <p className="mt-1 text-sm text-text-muted">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Mobile stacked card index */}
      <div className="space-y-3 md:hidden">
        {data.map((review) => {
          const isSelected = selectedId === review._id
          return (
            <div
              key={review._id}
              onClick={() => onSelect?.(review)}
              className={cn(
                'rounded-[18px] border border-border bg-white p-3.5 shadow-sm transition active:scale-[0.99]',
                isSelected && 'border-primary/40 bg-[#E3F5EC]/60',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {review.profileImage?.url ? (
                    <img
                      src={review.profileImage.url}
                      alt={review.clientName}
                      className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#E3F5EC] text-sm font-bold text-[#15423B]">
                      {review.clientName?.charAt(0)?.toUpperCase() || 'R'}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-[#111827]">{review.clientName}</p>
                      {review.featured && <Star strokeWidth={1.75} className="h-3.5 w-3.5 shrink-0 fill-warning text-warning" />}
                    </div>
                    <p className="truncate text-xs text-text-muted">{review.clientEmail}</p>
                  </div>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="shrink-0">
                  <ReviewActionsDropdown
                    review={review}
                    onView={onView}
                    onEdit={onEdit}
                    onApprove={onApprove}
                    onReject={onReject}
                    onToggleFeatured={onToggleFeatured}
                    onDelete={onDelete}
                  />
                </div>
              </div>

              {review.review && (
                <p className="mt-2.5 line-clamp-2 text-xs text-text-secondary">{review.review}</p>
              )}

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <StatusDot status={review.status} />
                  <StarRating value={review.rating} />
                </div>
                <span className="truncate text-text-muted">
                  {review.service?.title ? `${review.service.title} · ` : ''}{timeAgo(review.updatedAt)}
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
                {['Client', 'Service', 'Rating', 'Review', 'Status', 'Featured', 'Updated', ''].map((h) => (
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
              {data.map((review, i) => {
                const isSelected = selectedId === review._id

                return (
                  <motion.tr
                    key={review._id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03, ease: 'easeInOut' }}
                    onClick={() => onSelect?.(review)}
                    className={cn(
                      'cursor-pointer border-b border-border transition-all duration-200 last:border-0',
                      isSelected
                        ? 'bg-[#E3F5EC]/60'
                        : 'hover:bg-[#F6F7F5]',
                    )}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {review.profileImage?.url ? (
                          <img
                            src={review.profileImage.url}
                            alt={review.clientName}
                            className="h-9 w-9 flex-shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#E3F5EC] text-sm font-bold text-[#15423B]">
                            {review.clientName?.charAt(0)?.toUpperCase() || 'R'}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#111827]">
                            {review.clientName}
                          </p>
                          <p className="truncate text-xs text-text-muted">
                            {review.clientEmail}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant="blue">{review.service?.title || 'N/A'}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <StarRating value={review.rating} />
                    </td>
                    <td className="px-5 py-4">
                      <p className="max-w-[200px] truncate text-sm text-text-secondary">
                        {review.review}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <StatusDot status={review.status} />
                    </td>
                    <td className="px-5 py-4">
                      {review.featured ? (
                        <Star strokeWidth={1.75} className="h-4 w-4 fill-warning text-warning" />
                      ) : (
                        <span className="text-sm text-text-muted">-</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-text-muted">{timeAgo(review.updatedAt)}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div onClick={(e) => e.stopPropagation()}>
                        <ReviewActionsDropdown
                          review={review}
                          onView={onView}
                          onEdit={onEdit}
                          onApprove={onApprove}
                          onReject={onReject}
                          onToggleFeatured={onToggleFeatured}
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
