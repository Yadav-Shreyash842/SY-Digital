import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Dropdown({ trigger, items = [], isOpen, onClose, align = 'right', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose?.()
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    const handleScroll = () => {
      if (window.innerWidth >= 768) onClose?.()
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('scroll', handleScroll, true)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('scroll', handleScroll, true)
    }
  }, [isOpen, onClose])

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      {trigger}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Desktop anchored dropdown */}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className={cn(
                'absolute z-50 mt-2 hidden min-w-[200px] overflow-hidden rounded-dropdown border border-border bg-dropdown-bg shadow-lg backdrop-blur-xl md:block',
                align === 'right' ? 'right-0' : 'left-0',
              )}
              role="menu"
            >
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={(e) => { e.stopPropagation(); item.onClick?.(); onClose?.() }}
                  className={cn(
                    'flex w-full items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-secondary-card',
                    item.variant === 'danger' ? 'text-danger hover:text-danger' : 'text-text-secondary hover:text-text-primary',
                  )}
                >
                  {item.icon && <item.icon strokeWidth={1.75} className="h-4 w-4" />}
                  {item.label}
                </button>
              ))}
            </motion.div>

            {/* Mobile bottom-sheet action menu (never clipped or overlapped on scroll) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => { e.stopPropagation(); onClose?.() }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] md:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-[22px] border-t border-border bg-dropdown-bg p-3 pb-6 shadow-xl md:hidden"
              role="menu"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
              <div className="space-y-1">
                {items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    onClick={(e) => { e.stopPropagation(); item.onClick?.(); onClose?.() }}
                    className={cn(
                      'flex min-h-[46px] w-full items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors active:bg-secondary-card',
                      item.variant === 'danger' ? 'text-danger' : 'text-text-primary',
                    )}
                  >
                    {item.icon && <item.icon strokeWidth={1.75} className="h-5 w-5" />}
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
