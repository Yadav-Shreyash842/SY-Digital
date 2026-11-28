import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Breadcrumb({ items = [], theme = 'light', className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-2 text-sm', className)}>
      <Link
        to="/"
        className={cn('flex items-center gap-1 transition-colors hover:text-primary', 'text-text-muted')}
      >
        <Home strokeWidth={1.75} className="h-4 w-4" />
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-2">
          <ChevronRight strokeWidth={1.75} className="h-4 w-4 text-text-muted" />
          {item.href ? (
            <Link
              to={item.href}
              className="text-text-secondary transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ) : (
            <span className={theme === 'dark' ? 'font-medium text-text-primary' : 'font-medium text-gray-900'}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
