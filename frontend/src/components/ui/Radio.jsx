import { cn } from '../../utils/cn'

export default function Radio({ label, className = '', theme = 'light', id, ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label htmlFor={inputId} className={cn('flex cursor-pointer items-center gap-3', className)}>
      <input
        id={inputId}
        type="radio"
        className="h-5 w-5 border-[#D1D5DB] bg-white text-[#15423B] focus:ring-2 focus:ring-[#15423B]/30 focus:ring-offset-0"
        {...props}
      />
      {label && (
        <span className={cn('text-sm', theme === 'dark' ? 'text-text-secondary' : 'text-[#374151]')}>
          {label}
        </span>
      )}
    </label>
  )
}
