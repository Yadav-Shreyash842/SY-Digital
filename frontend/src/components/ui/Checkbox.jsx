import { cn } from '../../utils/cn'

export default function Checkbox({ label, className = '', id, ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <label htmlFor={inputId} className={cn('flex cursor-pointer items-center gap-3', className)}>
      <input
        id={inputId}
        type="checkbox"
        className="h-5 w-5 rounded-md border-border bg-white text-primary accent-[#15423B] focus:ring-2 focus:ring-primary/20 focus:ring-offset-0"
        {...props}
      />
      {label && (
        <span className="text-sm text-text-secondary">
          {label}
        </span>
      )}
    </label>
  )
}
