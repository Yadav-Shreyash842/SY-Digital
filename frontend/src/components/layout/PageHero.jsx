import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

function renderHighlightedTitle(title, accent) {
  if (typeof title !== 'string') return title
  const trimmed = title.trim()

  if (accent && trimmed.endsWith(accent)) {
    const prefix = trimmed.slice(0, trimmed.length - accent.length).trimEnd()
    return (
      <>
        {prefix ? `${prefix} ` : ''}
        <span className="text-[#0F766E]">{accent}</span>
      </>
    )
  }

  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) return trimmed

  return (
    <>
      {trimmed.slice(0, lastSpace)}{' '}
      <span className="text-[#0F766E]">{trimmed.slice(lastSpace + 1)}</span>
    </>
  )
}

export default function PageHero({ title, accent, subtitle, children, className = '' }) {
  return (
    <section className={cn('relative overflow-hidden border-b border-[#E4E8E6] bg-white pt-[74px] pb-6 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12', className)}>
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-35" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <h1 className="text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:text-[42px] lg:text-[50px]">
              {renderHighlightedTitle(title, accent)}
            </h1>
            {subtitle && (
              <p className="mt-2.5 max-w-2xl text-sm leading-[160%] text-[#4B5563] sm:mt-3.5 sm:text-lg">{subtitle}</p>
            )}
            {children && <div className="mt-5 sm:mt-6">{children}</div>}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
