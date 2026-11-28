import { Globe, Layers, Sparkles, Terminal } from 'lucide-react'
import { cn } from '../../utils/cn'

function getHostLabel(liveUrl = '') {
  if (!liveUrl) return 'production.app'
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, '')
  } catch {
    return liveUrl.replace(/^https?:\/\//, '').split('/')[0]
  }
}

function optimizeCloudinaryUrl(url = '', width = 800) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url
  }
  if (url.includes('/image/upload/f_auto') || url.includes('/image/upload/q_auto')) {
    return url
  }
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width},c_limit/`)
}

export default function ProjectPreviewVisual({ project, compact = false, className = '' }) {
  const rawImageUrl = project?.images?.[0]?.url
  const imageUrl = optimizeCloudinaryUrl(rawImageUrl, compact ? 800 : 1200)
  const host = getHostLabel(project?.liveUrl)
  const techs = Array.isArray(project?.technologies) ? project.technologies : []
  const metrics = Array.isArray(project?.metrics) ? project.metrics : []
  const isMain = Boolean(project?.isMainFeatured)

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={project?.title || 'Project preview'}
        loading="lazy"
        decoding="async"
        className={cn('h-full w-full object-cover', className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0a0d1a] p-4 sm:p-5',
        className,
      )}
    >
      {/* Ambient gradient mesh */}
      <div
        className={cn(
          'pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full blur-[65px]',
          isMain ? 'bg-accent-orange/25' : 'bg-accent-purple/25',
        )}
      />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-accent-cyan/15 blur-[65px]" />

      {/* Top mini browser bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-black/30 px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
          <Globe strokeWidth={1.75} className="h-3 w-3 shrink-0 text-accent-cyan" />
          <span className="truncate">{host}</span>
        </div>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
            isMain
              ? 'bg-accent-orange/15 text-accent-orange border border-accent-orange/30'
              : 'bg-accent-purple/15 text-accent-purple border border-accent-purple/30',
          )}
        >
          {isMain ? 'Flagship' : 'Live'}
        </span>
      </div>

      {/* Center showcase block */}
      <div className={cn('relative z-10 my-auto', compact ? 'space-y-2.5 py-2' : 'space-y-4 py-4')}>
        {!compact && (
          <div className="flex items-center gap-2 text-xs font-medium text-accent-cyan">
            {isMain ? (
              <Sparkles strokeWidth={1.75} className="h-3.5 w-3.5 text-accent-orange" />
            ) : (
              <Terminal strokeWidth={1.75} className="h-3.5 w-3.5 text-accent-purple" />
            )}
            <span className="truncate">{project?.category || 'Web Application'}</span>
          </div>
        )}

        <div>
          <h4 className={cn('font-extrabold tracking-tight text-white', compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl')}>
            {project?.title}
          </h4>
          {!compact && project?.tagline && (
            <p className="mt-1 line-clamp-2 text-xs sm:text-sm text-text-secondary">
              {project.tagline}
            </p>
          )}
        </div>

        {metrics.length > 0 && (
          <div className={cn('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
            {metrics.slice(0, compact ? 2 : 4).map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 backdrop-blur-sm"
              >
                <p className="text-[10px] uppercase tracking-wider text-text-muted">{m.label}</p>
                <p className="mt-0.5 truncate text-xs font-bold text-white">{m.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom tech tags strip (full preview only to avoid repeating card chips) */}
      {!compact && (
        <div className="relative z-10 flex flex-wrap items-center gap-1.5">
          <Layers strokeWidth={1.75} className="mr-1 h-3.5 w-3.5 text-text-muted" />
          {techs.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold text-text-secondary"
            >
              {tech}
            </span>
          ))}
          {techs.length > 5 && (
            <span className="text-[10px] font-semibold text-text-muted">
              +{techs.length - 5}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
