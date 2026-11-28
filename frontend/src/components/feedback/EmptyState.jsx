import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { cn } from '../../utils/cn'

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  theme = 'light',
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className={cn(
        'flex flex-col items-center justify-center rounded-card border border-border bg-white px-6 py-16 text-center shadow-sm',
        className,
      )}
    >
      {Icon && (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E3F5EC]">
          <Icon strokeWidth={1.75} className="h-8 w-8 text-[#15423B]" />
        </div>
      )}
      <h3 className="mb-2 text-lg font-bold text-text-primary">{title}</h3>
      <p className="mb-6 max-w-sm text-sm leading-[160%] text-text-secondary">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant={theme === 'dark' ? 'primary' : 'light'} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </motion.div>
  )
}
