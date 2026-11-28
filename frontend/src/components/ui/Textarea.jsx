import { cn } from '../../utils/cn'

export default function Textarea({
  label,
  error,
  hint,
  className = '',
  theme = 'light',
  id,
  rows = 4,
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label htmlFor={inputId} className={cn('block text-sm font-medium', theme === 'dark' ? 'text-text-primary' : 'text-gray-700')}>
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={cn(
          'w-full resize-none rounded-input border px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-2',
          'border-border bg-white text-text-primary placeholder:text-text-placeholder focus:border-primary focus:ring-primary/15',
          error && 'border-danger',
        )}
        aria-invalid={!!error}
        {...props}
      />
      {error && <p className="text-sm text-danger" role="alert">{error}</p>}
      {hint && !error && <p className="text-sm text-text-muted">{hint}</p>}
    </div>
  )
}
