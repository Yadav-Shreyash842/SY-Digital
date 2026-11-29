import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Dropdown({ trigger, items = [], isOpen, onClose, align = 'right', className = '' }) {
  const ref = useRef(null)
  const desktopMenuRef = useRef(null)
  const mobileMenuRef = useRef(null)
  const [menuStyle, setMenuStyle] = useState(null)

  const updatePosition = useCallback(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const estimatedHeight = items.length * 44 + 12
    const spaceBelow = window.innerHeight - rect.bottom
    const openUp = spaceBelow < estimatedHeight + 12 && rect.top > estimatedHeight + 12

    const nextStyle = {
      position: 'fixed',
      zIndex: 100,
      ...(openUp
        ? { bottom: Math.max(8, window.innerHeight - rect.top + 8) }
        : { top: Math.min(window.innerHeight - 16, rect.bottom + 8) }),
      ...(align === 'right'
        ? { right: Math.max(8, window.innerWidth - rect.right) }
        : { left: Math.max(8, rect.left) }),
    }
    setMenuStyle(nextStyle)
  }, [align, items.length])

  useLayoutEffect(() => {
    if (!isOpen) {
      setMenuStyle(null)
      return
    }
    updatePosition()
  }, [isOpen, updatePosition])

  useEffect(() => {
    if (!isOpen) return
    const handleClick = (e) => {
      const target = e.target
      if (
        ref.current?.contains(target) ||
        desktopMenuRef.current?.contains(target) ||
        mobileMenuRef.current?.contains(target)
      ) {
        return
      }
      onClose?.()
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    const handleScroll = (e) => {
      if (desktopMenuRef.current?.contains(e.target) || mobileMenuRef.current?.contains(e.target)) return
      if (window.innerWidth >= 768) onClose?.()
    }
    const handleResize = () => updatePosition()

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('scroll', handleScroll, true)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('scroll', handleScroll, true)
      window.removeEventListener('resize', handleResize)
    }
  }, [isOpen, onClose, updatePosition])

  const menus = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Desktop viewport-portaled dropdown (escapes overflow-hidden/x-auto containers) */}
          {menuStyle && (
            <motion.div
              ref={desktopMenuRef}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              style={menuStyle}
              className="hidden min-w-[200px] overflow-hidden rounded-dropdown border border-border bg-dropdown-bg shadow-xl backdrop-blur-xl md:block"
              role="menu"
            >
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={(e) => { e.stopPropagation(); item.onClick?.(); onClose?.() }}
                  className={cn(
                    'flex w-full items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-secondary-card cursor-pointer',
                    item.variant === 'danger' ? 'text-danger hover:text-danger' : 'text-text-secondary hover:text-text-primary',
                  )}
                >
                  {item.icon && <item.icon strokeWidth={1.75} className="h-4 w-4 shrink-0" />}
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}

          {/* Mobile bottom-sheet action menu */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { e.stopPropagation(); onClose?.() }}
            className="fixed inset-0 z-[99] bg-black/50 backdrop-blur-[2px] md:hidden"
            aria-hidden="true"
          />
          <motion.div
            ref={mobileMenuRef}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-x-0 bottom-0 z-[100] rounded-t-[22px] border-t border-border bg-dropdown-bg p-3 pb-6 shadow-xl md:hidden"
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
                  {item.icon && <item.icon strokeWidth={1.75} className="h-5 w-5 shrink-0" />}
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      {trigger}
      {typeof document !== 'undefined' ? createPortal(menus, document.body) : null}
    </div>
  )
}
