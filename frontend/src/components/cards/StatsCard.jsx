import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const pastelMap = [
  'bg-[#E3F5EC] text-[#15803D]',
  'bg-[#FDECE4] text-[#EA580C]',
  'bg-[#F3ECFE] text-[#7E22CE]',
  'bg-[#E6F1FE] text-[#2563EB]',
]

export default function StatsCard({ icon: Icon, label, value, change, positive = true, index = 0, className = '' }) {
  const iconStyle = pastelMap[index % pastelMap.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeInOut' }}
      className={cn(
        'rounded-2xl border border-border bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-card sm:p-6',
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        {Icon && (
          <div className={cn('flex h-9 w-9 items-center justify-center rounded-xl sm:h-11 sm:w-11', iconStyle)}>
            <Icon strokeWidth={1.75} className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        )}
        {change && (
          <span className={cn('text-xs font-semibold', positive ? 'text-success' : 'text-danger')}>
            {change}
          </span>
        )}
      </div>
      <p className="text-xs text-text-muted sm:text-sm">{label}</p>
      <p className="mt-0.5 text-xl font-bold text-text-primary sm:mt-1 sm:text-2xl">{value}</p>
    </motion.div>
  )
}
