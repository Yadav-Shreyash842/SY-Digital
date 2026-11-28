import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function FeatureCard({ icon: Icon, title, description, index = 0, theme = 'dark', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeInOut' }}
      className={cn(
        'rounded-2xl border p-4 shadow-sm sm:rounded-[24px] sm:p-8',
        theme === 'dark' ? 'border-[#E4E8E6] bg-white' : 'border-[#E4E8E6] bg-white',
        className,
      )}
    >
      {Icon && (
        <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F5EC] sm:mb-5 sm:h-12 sm:w-12 sm:rounded-2xl">
          <Icon strokeWidth={1.75} className="h-5 w-5 text-[#0F766E] sm:h-6 sm:w-6" />
        </div>
      )}
      <h3 className="mb-1.5 text-base font-bold text-[#111827] sm:mb-2 sm:text-lg">{title}</h3>
      <p className="text-sm leading-[160%] text-[#4B5563] sm:text-base">
        {description}
      </p>
    </motion.div>
  )
}
