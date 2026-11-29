import { Search, RotateCcw } from 'lucide-react'
import Select from '../../ui/Select'

const categoryOptions = [
  { value: '', label: 'All Categories' },
  { value: 'Enterprise Web Platform', label: 'Enterprise Web Platform' },
  { value: 'Full-Stack Real-Time App', label: 'Full-Stack Real-Time App' },
  { value: 'Web App', label: 'Web App' },
  { value: 'Web Development', label: 'Web Development' },
  { value: 'SaaS Platform', label: 'SaaS Platform' },
  { value: 'E-Commerce', label: 'E-Commerce' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Mobile App', label: 'Mobile App' },
  { value: 'Branding', label: 'Branding' },
  { value: 'Campaign', label: 'Campaign' },
]

const statusOptions = [
  { value: '', label: 'All Statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
]

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'title', label: 'Title A-Z' },
  { value: 'updated', label: 'Recently Updated' },
  { value: 'completed', label: 'Completion Date' },
]

export default function ProjectFilterBar({
  search, onSearchChange,
  category, onCategoryChange,
  status, onStatusChange,
  sort, onSortChange,
}) {
  const hasFilters = Boolean(search || category || status || (sort && sort !== 'newest'))

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-card border border-border bg-white p-4 shadow-sm">
      <div className="relative min-w-[220px] flex-1">
        <Search strokeWidth={1.75} className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-12 w-full rounded-input border border-border bg-[#F6F7F5] pl-10 pr-4 text-sm text-[#111827] placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <Select
        options={categoryOptions}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="!mb-0 min-w-[150px]"
        placeholder="Category"
        theme="light"
      />

      <Select
        options={statusOptions}
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="!mb-0 min-w-[130px]"
        placeholder="Status"
        theme="light"
      />

      <Select
        options={sortOptions}
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="!mb-0 min-w-[150px]"
        placeholder="Sort"
        theme="light"
      />

      {hasFilters && (
        <button
          type="button"
          onClick={() => {
            onSearchChange('')
            onCategoryChange('')
            onStatusChange('')
            onSortChange('newest')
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
