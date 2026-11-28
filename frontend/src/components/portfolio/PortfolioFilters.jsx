import { Search } from 'lucide-react'
import { cn } from '../../utils/cn'

const defaultCategories = [
  'All Projects',
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Branding',
  'E-Commerce',
]

export default function PortfolioFilters({
  searchValue = '',
  onSearchChange,
  activeCategory = 'All Projects',
  onCategoryChange,
  categories = defaultCategories,
}) {
  return (
    <div className="space-y-6">
      <div className="relative w-full">
        <Search strokeWidth={1.75} className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search projects by title, technology, or industry..."
          className="h-14 w-full rounded-input border border-[#E4E8E6] bg-white pl-13 pr-5 text-base text-[#111827] placeholder:text-text-muted transition-all duration-300 focus:border-[#15423B] focus:outline-none focus:ring-2 focus:ring-[#15423B]/15"
        />
      </div>

      <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange?.(cat)}
            className={cn(
              'flex h-12 shrink-0 items-center rounded-full border px-5.5 text-sm font-semibold transition-all duration-200',
              activeCategory === cat
                ? 'border-[#15423B] bg-[#15423B] text-white shadow-sm'
                : 'border-[#E4E8E6] bg-white text-[#4B5563] hover:border-[#15423B]/40 hover:text-[#111827]',
            )}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
