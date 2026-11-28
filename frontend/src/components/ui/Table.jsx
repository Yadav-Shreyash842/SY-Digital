import { Search } from 'lucide-react'
import Input from './Input'
import Pagination from './Pagination'
import EmptyState from '../feedback/EmptyState'
import { Inbox } from 'lucide-react'
import { cn } from '../../utils/cn'
import { SkeletonTable } from './Skeleton'

export default function Table({
  columns = [],
  data = [],
  theme = 'light',
  searchable = false,
  searchPlaceholder = 'Search...',
  searchValue = '',
  onSearchChange,
  pagination,
  emptyTitle = 'No data found',
  emptyDescription = 'There are no records to display.',
  loading = false,
  className = '',
}) {
  if (loading) {
    return <SkeletonTable rows={6} theme={theme} />
  }

  return (
    <div className={cn('space-y-4', className)}>
      {searchable && (
        <div className="relative max-w-sm">
          <Search strokeWidth={1.75} className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 z-10 pointer-events-none" />
          <Input
            theme={theme}
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            inputClassName="pl-11"
            className="mb-0"
          />
        </div>
      )}

      {data.length === 0 ? (
        <EmptyState icon={Inbox} title={emptyTitle} description={emptyDescription} theme={theme} />
      ) : (
        <div className="overflow-hidden rounded-card border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 z-10 bg-table-header">
                <tr className="border-b border-border">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={cn(
                        'px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text-muted',
                        col.hideOnMobile && 'hidden sm:table-cell',
                      )}
                      style={{ width: col.width }}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr
                    key={row._id || row.id || i}
                    className="border-b border-divider transition-colors hover:bg-secondary-card/60"
                    style={{ height: '60px' }}
                  >
                    {columns.map((col) => (
                      <td key={col.key} className={cn('px-6 py-4 text-sm text-text-secondary', col.hideOnMobile && 'hidden sm:table-cell')}>
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {pagination && data.length > 0 && (
        <Pagination {...pagination} theme={theme} />
      )}
    </div>
  )
}
