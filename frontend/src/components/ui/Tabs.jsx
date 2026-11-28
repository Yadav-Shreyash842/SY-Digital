import { cn } from '../../utils/cn'

export default function Tabs({ tabs = [], activeTab, onChange, className = '' }) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onChange?.(tab.id)}
          className={cn(
            'rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300',
            activeTab === tab.id
              ? 'bg-primary text-white shadow-sm'
              : 'text-text-secondary hover:bg-secondary-card hover:text-text-primary',
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
