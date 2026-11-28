import { Search, RotateCcw } from 'lucide-react'
import Select from '../../ui/Select'

const roleOptions = [
  { value: '', label: 'All Roles' },
  { value: 'admin', label: 'Admin' },
  { value: 'client', label: 'Client' },
]

export default function UserFilterBar({
  search, onSearchChange,
  role, onRoleChange,
}) {
  const hasFilters = search || role

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-card border border-border bg-white p-4 shadow-sm">
      <div className="relative min-w-[220px] flex-1">
        <Search strokeWidth={1.75} className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-11 w-full rounded-input border border-border bg-[#F6F7F5] pl-10 pr-4 text-sm text-[#111827] placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <Select
        options={roleOptions}
        value={role}
        onChange={onRoleChange}
        className="!mb-0 min-w-[150px]"
        placeholder="Role"
        theme="light"
      />

      {hasFilters && (
        <button
          type="button"
          onClick={() => {
            onSearchChange('')
            onRoleChange('')
          }}
          className="inline-flex items-center gap-2 rounded-btn border border-border px-4 py-2.5 text-sm font-medium text-text-secondary transition-all hover:bg-[#F6F7F5] hover:text-[#111827]"
        >
          <RotateCcw strokeWidth={1.75} className="h-3.5 w-3.5" />
          Reset
        </button>
      )}
    </div>
  )
}
