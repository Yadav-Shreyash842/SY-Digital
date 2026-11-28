import { cn } from '../../utils/cn'

export default function Timeline({ items = [], theme = 'light', className = '' }) {
  return (
    <div className={cn('space-y-0', className)}>
      {items.map((item, i) => (
        <div key={item.title || i} className="relative flex gap-4 pb-8 last:pb-0">
          {i < items.length - 1 && (
            <div className={cn('absolute left-[19px] top-10 h-[calc(100%-24px)] w-px', theme === 'dark' ? 'bg-white/10' : 'bg-[#E4E8E6]')} />
          )}
          <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EC]">
            {item.icon ? (
              <item.icon strokeWidth={1.75} className="h-5 w-5 text-[#15423B]" />
            ) : (
              <span className="text-xs font-bold text-[#15423B]">{i + 1}</span>
            )}
          </div>
          <div className="pt-1">
            <p className={cn('text-xs font-medium', theme === 'dark' ? 'text-text-muted' : 'text-[#6B7280]')}>{item.date}</p>
            <h4 className={cn('mt-1 font-bold', theme === 'dark' ? 'text-white' : 'text-[#111827]')}>{item.title}</h4>
            {item.description && (
              <p className={cn('mt-1 text-sm leading-[160%]', theme === 'dark' ? 'text-text-secondary' : 'text-[#4B5563]')}>
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
