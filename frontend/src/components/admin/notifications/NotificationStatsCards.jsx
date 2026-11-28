import { motion } from 'framer-motion'
import { Bell, CheckCheck, BellRing } from 'lucide-react'

const cards = [
  {
    key: 'total',
    icon: Bell,
    label: 'Total Notifications',
    tint: 'from-primary to-accent-orange',
    glow: 'rgba(239,68,68,0.25)',
  },
  {
    key: 'read',
    icon: CheckCheck,
    label: 'Read',
    tint: 'from-success to-emerald-400',
    glow: 'rgba(34,197,94,0.25)',
  },
  {
    key: 'unread',
    icon: BellRing,
    label: 'Unread',
    tint: 'from-warning to-orange-400',
    glow: 'rgba(245,158,11,0.25)',
  },
]

export default function NotificationStatsCards({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-card border border-border bg-card-bg p-5 shadow-sm">
            <div className="mb-4 h-10 w-10 rounded-btn bg-[#E5EAE7]" />
            <div className="mb-2 h-3 w-20 rounded bg-[#E5EAE7]" />
            <div className="h-6 w-16 rounded bg-[#E5EAE7]" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {cards.map((card, i) => {
        const val = stats?.[card.key] ?? 0
        const iconBg = [
          'bg-[#E3F5EC] text-[#15423B]',
          'bg-[#FEF3C7] text-[#D97706]',
          'bg-[#DCFCE7] text-[#15803D]',
        ][i % 3]
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05, ease: 'easeInOut' }}
            className="group rounded-card border border-border bg-card-bg p-5 shadow-sm transition-all duration-300 hover:-translate-y-[3px] hover:shadow-md"
          >
            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
              <card.icon strokeWidth={1.75} className="h-5 w-5" />
            </div>
            <p className="mb-1 text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
              {card.label}
            </p>
            <p className="text-xl font-bold text-[#111827]">{val}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
