import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, ArrowUpRight } from 'lucide-react'
import LazyImage from '../ui/LazyImage'
import Badge from '../ui/Badge'
import { cn } from '../../utils/cn'

export default function BlogCard({ title, excerpt, category, date, slug, image, imageGradient, index = 0, className = '' }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeInOut' }}
      className={cn('group overflow-hidden rounded-2xl border border-[#E4E8E6] bg-white shadow-sm transition-all duration-300 hover:border-[#BBE5D0] hover:shadow-md sm:rounded-[24px]', className)}
    >
      <Link to={`/blog/${slug}`}>
        <LazyImage src={image} gradient={imageGradient} alt={title} aspectRatio="16/9" className="rounded-none border-0" />
        <div className="p-4 sm:p-6">
          <div className="mb-2.5 flex items-center justify-between sm:mb-3">
            <Badge variant="purple">{category}</Badge>
            <span className="flex items-center gap-1 text-xs text-text-muted">
              <Calendar strokeWidth={1.75} className="h-3.5 w-3.5" />
              {date}
            </span>
          </div>
          <h3 className="mb-1.5 text-base font-bold transition-colors group-hover:text-primary sm:mb-2 sm:text-lg">{title}</h3>
          <p className="mb-3 line-clamp-2 text-xs leading-[160%] text-text-secondary sm:mb-4 sm:text-sm">{excerpt}</p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-all group-hover:gap-2 sm:text-sm">
            Read more <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
