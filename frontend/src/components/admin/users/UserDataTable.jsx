import { motion } from 'framer-motion'
import { Inbox } from 'lucide-react'
import { cn } from '../../../utils/cn'
import Badge from '../../ui/Badge'
import Avatar from '../../ui/Avatar'
import Pagination from '../../ui/Pagination'
import Skeleton from '../../ui/Skeleton'
import UserActionsDropdown from './UserActionsDropdown'

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function UserDataTable({
  data,
  loading,
  selectedId,
  onSelect,
  onView,
  onEdit,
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
        <p className="text-lg font-semibold text-[#111827]">No users found</p>
        <p className="mt-1 text-sm text-text-muted">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Mobile stacked card index */}
      <div className="space-y-3 md:hidden">
        {data.map((user) => {
          const isSelected = selectedId === user._id
          return (
            <div
              key={user._id}
              onClick={() => onSelect?.(user)}
              className={cn(
                'rounded-[18px] border border-border bg-white p-3.5 shadow-sm transition active:scale-[0.99]',
                isSelected && 'border-primary/40 bg-[#E3F5EC]/60',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <Avatar name={`${user.firstName} ${user.lastName}`} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#111827]">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="truncate text-xs text-text-muted">{user.email}</p>
                  </div>
                </div>
                <div onClick={(e) => e.stopPropagation()} className="shrink-0">
                  <UserActionsDropdown
                    user={user}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <Badge variant={user.role === 'admin' ? 'primary' : 'blue'}>
                    {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                  </Badge>
                  <Badge variant={user.isVerified ? 'success' : 'warning'}>
                    {user.isVerified ? 'Verified' : 'Unverified'}
                  </Badge>
                </div>
                <span className="text-text-muted">{formatDate(user.createdAt)}</span>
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
                {['User', 'Role', 'Status', 'Joined', ''].map((h) => (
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
              {data.map((user, i) => {
                const isSelected = selectedId === user._id

                return (
                  <motion.tr
                    key={user._id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03, ease: 'easeInOut' }}
                    onClick={() => onSelect?.(user)}
                    className={cn(
                      'cursor-pointer border-b border-border transition-all duration-200 last:border-0',
                      isSelected ? 'bg-[#E3F5EC]/60' : 'hover:bg-[#F6F7F5]',
                    )}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={`${user.firstName} ${user.lastName}`} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#111827]">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="truncate text-xs text-text-muted">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={user.role === 'admin' ? 'primary' : 'blue'}>
                        {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={user.isVerified ? 'success' : 'warning'}>
                        {user.isVerified ? 'Verified' : 'Unverified'}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-text-muted">{formatDate(user.createdAt)}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div onClick={(e) => e.stopPropagation()}>
                        <UserActionsDropdown
                          user={user}
                          onView={onView}
                          onEdit={onEdit}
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
