import { motion } from 'framer-motion'
import Spinner from './Spinner'
import { cn } from '../../utils/cn'

const sizeClasses = {
  xs: 'h-8 px-4 text-xs gap-1.5',
  sm: 'h-10 px-5 text-sm gap-2',
  md: 'h-12 px-6 text-sm gap-2',
  lg: 'h-14 px-8 text-base gap-2.5',
  xl: 'h-16 px-10 text-base gap-3',
}

const variants = {
  primary: 'bg-[#111827] text-white shadow-[0_8px_22px_rgba(17,24,39,0.16)] hover:bg-[#0F766E]',
  secondary: 'border border-[#D7DDD9] bg-white text-[#111827] hover:border-[#0F766E]/45 hover:bg-[#F3F8F5]',
  ghost: 'text-text-secondary hover:bg-black/5 hover:text-[#111827]',
  outline: 'border border-[#D7DDD9] bg-transparent text-[#111827] hover:bg-black/5',
  danger: 'bg-danger text-white hover:opacity-90',
  nav: 'bg-[#111827] text-white shadow-[0_6px_18px_rgba(17,24,39,0.15)] hover:bg-[#0F766E]',
  light: 'bg-[#0F766E] text-white shadow-[0_6px_18px_rgba(15,118,110,0.2)] hover:bg-[#0D625B]',
  lightOutline: 'border border-[#D7DDD9] bg-white text-[#111827] hover:bg-[#F3F8F5]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as = 'button',
  href,
  loading = false,
  disabled = false,
  ...props
}) {
  const isDisabled = disabled || loading
  const classes = cn(
    variants[variant] || variants.primary,
    sizeClasses[size] || sizeClasses.md,
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 cursor-pointer',
    isDisabled && 'pointer-events-none opacity-60',
    className,
  )

  const content = (
    <>
      {loading && <Spinner size="sm" />}
      {children}
    </>
  )

  const handleClick = (e) => {
    if (isDisabled) {
      e?.preventDefault()
    }
  }

  if (as === 'a' || href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={isDisabled ? undefined : { scale: 1.03 }}
        whileTap={isDisabled ? undefined : { scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        aria-disabled={isDisabled}
        onClick={handleClick}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type="button"
      className={classes}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { scale: 1.03 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      onClick={handleClick}
      {...props}
    >
      {content}
    </motion.button>
  )
}
