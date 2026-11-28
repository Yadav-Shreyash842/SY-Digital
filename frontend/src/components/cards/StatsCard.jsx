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
        'rounded-card border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md',
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        {Icon && (
          <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', iconStyle)}>
            <Icon strokeWidth={1.75} className="h-5 w-5" />
          </div>
        )}
        {change && (
          <span className={cn('text-xs font-semibold', positive ? 'text-success' : 'text-danger')}>
            {change}
          </span>
        )}
      </div>
      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-text-primary">{value}</p>
    </motion.div>
  )
}
