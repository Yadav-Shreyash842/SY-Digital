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
        'relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F1F5F3] p-3 sm:p-5',
        className,
      )}
    >
      {/* Subtle architectural tint */}
      <div
        className={cn(
          'pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full blur-[65px]',
          isMain ? 'bg-[#15423B]/20' : 'bg-[#16A34A]/15',
        )}
      />

      {/* Top mini browser bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-[#DCE3DF] bg-white/90 px-3 py-2 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-[#F3F6F5] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563]">
          <Globe strokeWidth={1.75} className="h-3 w-3 shrink-0 text-[#0F766E]" />
          <span className="truncate">{host}</span>
        </div>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
            isMain
              ? 'bg-[#0F766E] text-white'
              : 'bg-[#E3F5EC] text-[#0F766E]',
          )}
        >
          {isMain ? 'Flagship' : 'Live'}
        </span>
      </div>

      {/* Center showcase block */}
      <div className={cn('relative z-10 my-auto', compact ? 'space-y-2 py-0.5 sm:space-y-2.5 sm:py-1.5' : 'space-y-4 py-4')}>
        {!compact ? (
          <>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              {isMain ? (
                <Sparkles strokeWidth={1.75} className="h-3.5 w-3.5 text-[#EA580C]" />
              ) : (
                <Terminal strokeWidth={1.75} className="h-3.5 w-3.5 text-[#0F766E]" />
              )}
              <span className="truncate">{project?.category || 'Web Application'}</span>
            </div>

            <div>
              <h4 className="font-extrabold tracking-tight text-[#111827] text-xl sm:text-2xl">
                {project?.title}
              </h4>
              {project?.tagline && (
                <p className="mt-1 line-clamp-2 text-xs sm:text-sm text-[#4B5563]">
                  {project.tagline}
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE3DF]/80 bg-white/75 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              {isMain ? (
                <Sparkles strokeWidth={1.75} className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
              ) : (
                <Terminal strokeWidth={1.75} className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
              )}
              <span className="truncate text-[11px] font-semibold text-[#374151]">
                {project?.role || project?.clientName || project?.category || 'Production Web Build'}
              </span>
            </div>
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" />
          </div>
        )}

        {metrics.length > 0 && (
          <div className={cn('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
            {metrics.slice(0, compact ? 2 : 4).map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[#DCE3DF] bg-white px-3 py-2 shadow-sm"
              >
                <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">{m.label}</p>
                <p className="mt-0.5 truncate text-xs font-bold text-[#111827]">{m.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom tech tags strip */}
      {!compact && (
        <div className="relative z-10 flex flex-wrap items-center gap-1.5">
          <Layers strokeWidth={1.75} className="mr-1 h-3.5 w-3.5 text-[#6B7280]" />
          {techs.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#DCE3DF] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#4B5563]"
            >
              {tech}
            </span>
          ))}
          {techs.length > 5 && (
            <span className="text-[10px] font-semibold text-[#6B7280]">
              +{techs.length - 5}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
