import { cn } from '../../utils/cn'

const variants = {
  default: 'bg-[#F1F4F2] text-[#4B5563] border-[#E4E8E6]',
  primary: 'bg-[#E3F5EC] text-[#15423B] border-[#BBE5D0]',
  purple: 'bg-[#E3F5EC] text-[#15423B] border-[#BBE5D0]',
  success: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]',
  warning: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
  danger: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FECACA]',
  info: 'bg-[#E6F1FE] text-[#1D4ED8] border-[#BFDBFE]',
  gray: 'bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB]',
}

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
