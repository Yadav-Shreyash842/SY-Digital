import { motion } from 'framer-motion'
import {
  FolderKanban, CheckCircle2, FileEdit, Archive, Star, IndianRupee,
} from 'lucide-react'

const cards = [
  {
    key: 'totalProjects',
    icon: FolderKanban,
    label: 'Total Projects',
    tint: 'from-primary to-accent-orange',
    glow: 'rgba(239,68,68,0.25)',
  },
  {
    key: 'publishedProjects',
    icon: CheckCircle2,
    label: 'Published',
    tint: 'from-success to-emerald-400',
    glow: 'rgba(34,197,94,0.25)',
  },
  {
    key: 'draftProjects',
    icon: FileEdit,
    label: 'Drafts',
    tint: 'from-warning to-orange-400',
    glow: 'rgba(245,158,11,0.25)',
  },
  {
    key: 'archivedProjects',
    icon: Archive,
    label: 'Archived',
    tint: 'from-slate-400 to-slate-500',
    glow: 'rgba(148,163,184,0.2)',
  },
  {
    key: 'featuredProjects',
    icon: Star,
    label: 'Featured',
    tint: 'from-accent-blue to-accent-cyan',
    glow: 'rgba(59,130,246,0.25)',
  },
  {
    key: 'totalRevenue',
    icon: IndianRupee,
    label: 'Revenue Generated',
    prefix: '₹',
    tint: 'from-accent-orange to-primary',
    glow: 'rgba(239,68,68,0.25)',
  },
]

function animateValue(val) {
  if (typeof val !== 'number') return '0'
  if (val >= 10000000) return `${(val / 10000000).toFixed(1)}Cr`
  if (val >= 100000) return `${(val / 100000).toFixed(1)}L`
  if (val >= 1000) return `${(val / 1000).toFixed(1)}K`
  return val.toLocaleString()
}

export default function ProjectStatsCards({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-card border border-border bg-card-bg p-3.5 shadow-sm sm:p-5">
            <div className="mb-3 h-9 w-9 rounded-btn bg-[#E5EAE7] sm:mb-4 sm:h-10 sm:w-10" />
            <div className="mb-2 h-3 w-20 rounded bg-[#E5EAE7]" />
            <div className="h-6 w-16 rounded bg-[#E5EAE7]" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card, i) => {
        const val = stats?.[card.key] ?? 0
        const display = card.prefix ? `${card.prefix}${animateValue(val)}` : animateValue(val)
        const iconBg = [
          'bg-[#E3F5EC] text-[#15423B]',
          'bg-[#DCFCE7] text-[#15803D]',
          'bg-[#FEF3C7] text-[#D97706]',
          'bg-[#F1F4F2] text-[#4B5563]',
          'bg-[#E6F1FE] text-[#2563EB]',
          'bg-[#FDECE4] text-[#EA580C]',
        ][i % 6]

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
            <p className="text-xl font-bold text-[#111827]">{display}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
