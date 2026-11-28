import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function ServiceCard({ icon: Icon, title, description, tags = [], href = '#', index = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3), ease: 'easeInOut' }}
      className={cn(
        'group rounded-2xl border border-[#E4E8E6] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#BBE5D0] hover:shadow-md sm:rounded-[24px] sm:p-8',
        className,
      )}
    >
      {Icon && (
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E3F5EC] transition-all duration-300 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
          <Icon strokeWidth={1.75} className="h-5 w-5 text-[#0F766E] sm:h-7 sm:w-7" />
        </div>
      )}
      <h3 className="mb-2 text-lg font-bold text-[#111827] sm:mb-3 sm:text-xl">{title}</h3>
      <p className="mb-4 text-sm leading-[160%] text-text-secondary sm:mb-6 sm:text-base">{description}</p>
      {tags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563] sm:px-3 sm:py-1 sm:text-xs">
              {tag}
            </span>
          ))}
        </div>
      )}
      <Link to={href} className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F766E] transition-all group-hover:gap-2">
        Learn more <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
      </Link>
    </motion.div>
  )
}
