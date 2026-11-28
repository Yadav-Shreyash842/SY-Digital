import { motion } from 'framer-motion'
import { Users, Shield, User, CheckCircle2 } from 'lucide-react'

const cards = [
  {
    key: 'total',
    icon: Users,
    label: 'Total Users',
    tint: 'from-primary to-accent-orange',
    glow: 'rgba(239,68,68,0.25)',
  },
  {
    key: 'admins',
    icon: Shield,
    label: 'Admins',
    tint: 'from-primary/80 to-primary',
    glow: 'rgba(239,68,68,0.2)',
  },
  {
    key: 'clients',
    icon: User,
    label: 'Clients',
    tint: 'from-accent-blue to-accent-cyan',
    glow: 'rgba(59,130,246,0.25)',
  },
  {
    key: 'verified',
    icon: CheckCircle2,
    label: 'Verified',
    tint: 'from-success to-emerald-400',
    glow: 'rgba(34,197,94,0.25)',
  },
]

export default function UserStatsCards({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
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
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {cards.map((card, i) => {
        const val = stats?.[card.key] ?? 0
        const iconBg = [
          'bg-[#E3F5EC] text-[#15423B]',
          'bg-[#E6F1FE] text-[#2563EB]',
          'bg-[#DCFCE7] text-[#15803D]',
          'bg-[#F3ECFE] text-[#7C3AED]',
        ][i % 4]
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
