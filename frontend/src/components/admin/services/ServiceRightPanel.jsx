import { motion } from 'framer-motion'
import {
  BarChart3, Tag, Clock, Star, Users, IndianRupee, ExternalLink,
} from 'lucide-react'
import {
  PieChart, Pie, Cell, Tooltip,
} from 'recharts'
import { cn } from '../../../utils/cn'
import Badge from '../../ui/Badge'
import ChartContainer from '../../ui/ChartContainer'

const RADIAN = Math.PI / 180

function renderCustomizedLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  if (percent < 0.05) return null
  const radius = innerRadius + (outerRadius - innerRadius) * 0.6
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

const PIE_COLORS = ['#15423B', '#EA580C', '#16A34A', '#2563EB', '#D97706', '#7C3AED']

function CategoryChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-[180px] items-center justify-center text-sm text-text-muted">
        No data
      </div>
    )
  }

  return (
    <div>
      <ChartContainer className="h-[180px] w-full" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={78}
            paddingAngle={3}
            dataKey="value"
            label={renderCustomizedLabel}
            labelLine={false}
          >
            {data.map((_, idx) => (
              <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#FFFFFF',
              border: '1px solid #E4E8E6',
              borderRadius: '12px',
              color: '#111827',
              fontSize: '13px',
              boxShadow: '0 8px 24px rgba(17,24,39,0.08)',
            }}
          />
        </PieChart>
      </ChartContainer>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {data.map((entry, idx) => (
          <div key={entry.name} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
            <span className="text-xs text-text-muted">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function QuickInfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-[#F6F7F5] px-4 py-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
        <Icon strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
      </div>
      <div>
        <p className="text-xs text-text-muted">{label}</p>
        <p className="text-sm font-medium text-[#111827]">{value}</p>
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function ServiceRightPanel({ service, categoryDistribution }) {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
          Preview
        </p>
        <h3 className="text-lg font-bold text-[#111827]">
          {service ? service.title : 'Service Overview'}
        </h3>
      </motion.div>

      {service ? (
        <motion.div
          key={service._id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden rounded-[20px] border border-border bg-white shadow-sm"
        >
          {service.image?.url && (
            <div className="relative h-40 w-full overflow-hidden">
              <img
                src={service.image.url}
                alt={service.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className={cn('space-y-4 p-5', !service.image?.url && 'pt-5')}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-lg font-bold text-[#111827]">{service.title}</h4>
                <p className="mt-0.5 text-xs text-text-muted">{service.category}</p>
              </div>
              <Badge variant={service.status === 'published' ? 'success' : service.status === 'archived' ? 'warning' : 'gray'}>
                {service.status}
              </Badge>
            </div>

            {service.shortDescription && (
              <p className="text-sm leading-relaxed text-text-secondary">
                {service.shortDescription}
              </p>
            )}

            <div className="flex items-center gap-3">
              {service.discountPrice > 0 ? (
                <>
                  <span className="text-2xl font-bold text-[#111827]">₹{service.discountPrice.toLocaleString()}</span>
                  <span className="text-sm text-text-muted line-through">₹{service.price.toLocaleString()}</span>
                </>
              ) : (
                <span className="text-2xl font-bold text-[#111827]">₹{service.price.toLocaleString()}</span>
              )}
            </div>

            {service.duration && (
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Clock strokeWidth={1.75} className="h-3.5 w-3.5" />
                {service.duration}
              </div>
            )}

            {service.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {service.technologies.map((t) => (
                  <span key={t} className="rounded-full border border-border bg-[#F6F7F5] px-2.5 py-0.5 text-xs text-text-secondary">
                    {t}
                  </span>
                ))}
              </div>
            )}

            <a
              href={`/services/${service.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-[#F6F7F5] px-4 py-2.5 text-sm font-semibold text-[#111827] transition-all hover:bg-[#EAEEEC]"
            >
              <ExternalLink strokeWidth={1.75} className="h-4 w-4" />
              View on site
            </a>
          </div>
        </motion.div>
      ) : (
        <div className="rounded-[20px] border border-border bg-white p-6 text-center shadow-sm">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6F7F5]">
            <BarChart3 strokeWidth={1.75} className="h-6 w-6 text-text-muted" />
          </div>
          <p className="text-sm text-text-muted">Select a service from the table to preview its details.</p>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.08, ease: 'easeInOut' }}
        className="rounded-[20px] border border-border bg-white p-5 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E3F5EC]">
            <BarChart3 strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
          </div>
          <p className="text-sm font-semibold text-[#111827]">Category Distribution</p>
        </div>
        <CategoryChart data={categoryDistribution} />
      </motion.div>

      {service && (
        <motion.div
          key={`info-${service._id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12, ease: 'easeInOut' }}
          className="space-y-3 rounded-[20px] border border-border bg-white p-5 shadow-sm"
        >
          <p className="mb-3 text-sm font-semibold text-[#111827]">Quick Info</p>
          <QuickInfoRow icon={Tag} label="Category" value={service.category} />
          <QuickInfoRow icon={IndianRupee} label="Price" value={`₹${service.price.toLocaleString()}`} />
          <QuickInfoRow icon={Star} label="Rating" value={service.rating > 0 ? `${service.rating.toFixed(1)} / 5` : 'No ratings'} />
          <QuickInfoRow icon={Users} label="Bookings" value={String(service.bookings || 0)} />
          <QuickInfoRow icon={Clock} label="Created" value={formatDate(service.createdAt)} />
        </motion.div>
      )}
    </div>
  )
}
