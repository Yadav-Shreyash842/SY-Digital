import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { cn } from '../../utils/cn'

export default function ReviewCard({ name, role, content, rating = 5, index = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeInOut' }}
      className={cn('glass-card rounded-2xl p-5 sm:rounded-[24px] sm:p-8', className)}
    >
      <Quote strokeWidth={1.75} className="mb-3 h-6 w-6 text-primary/50 sm:mb-4 sm:h-8 sm:w-8" />
      <p className="mb-4 text-sm leading-[160%] text-text-secondary sm:mb-6 sm:text-base">{content}</p>
      <div className="mb-3 flex gap-1 sm:mb-4">
        {Array.from({ length: rating }).map((_, j) => (
          <Star key={j} strokeWidth={1.75} className="h-4 w-4 fill-warning text-warning" />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Avatar name={name} size="md" />
        <div>
          <p className="text-sm font-semibold sm:text-base">{name}</p>
          <p className="text-xs text-text-muted sm:text-sm">{role}</p>
        </div>
      </div>
    </motion.div>
  )
}
