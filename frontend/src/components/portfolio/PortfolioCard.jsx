import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, Star } from 'lucide-react'
import ProjectPreviewVisual from './ProjectPreviewVisual'

function formatYear(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).getFullYear().toString()
}

export default function PortfolioCard({ project, index = 0 }) {
  const hasImage = Boolean(project.images?.[0]?.url)
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim())

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeInOut' }}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-white/8 bg-card-bg/75 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_24px_rgba(139,92,246,0.15)]"
    >
      {/* Visual Preview */}
      <Link to={`/portfolio/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-[#0a0d1a]">
        <ProjectPreviewVisual
          project={project}
          compact
          className={hasImage ? 'transition-transform duration-500 ease-in-out group-hover:scale-105' : ''}
        />
        {hasImage && (
          <div className="absolute right-4 top-4 flex items-center gap-2">
            {project.isMainFeatured ? (
              <span className="flex items-center gap-1 rounded-full border border-accent-orange/35 bg-accent-orange/20 px-3 py-1 text-xs font-semibold text-accent-orange backdrop-blur-md">
                <Star strokeWidth={2} className="h-3 w-3 fill-accent-orange" />
                Main Featured
              </span>
            ) : project.isFeatured ? (
              <span className="flex items-center gap-1 rounded-full border border-accent-blue/30 bg-accent-blue/20 px-3 py-1 text-xs font-semibold text-accent-blue backdrop-blur-md">
                <Star strokeWidth={2} className="h-3 w-3" />
                Featured
              </span>
            ) : null}
            <span className="rounded-full border border-white/10 bg-[rgba(15,17,23,0.85)] px-3.5 py-1.5 text-xs font-semibold text-primary backdrop-blur-md">
              {project.category}
            </span>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-text-muted">
          <span>{project.role || project.clientName || project.category}</span>
          <span>{formatYear(project.completionDate) || (project.isMainFeatured ? 'Main Featured' : '')}</span>
        </div>

        <h3 className="mb-1.5 text-xl font-bold text-white">
          <Link to={`/portfolio/${project.slug}`} className="transition-colors hover:text-accent-purple">
            {project.title}
          </Link>
        </h3>
        {project.tagline && (
          <p className="mb-2 text-xs font-medium text-accent-cyan line-clamp-1">{project.tagline}</p>
        )}
        <p className="mb-5 text-sm leading-relaxed text-text-muted line-clamp-2">{project.shortDescription}</p>

        {/* Tech chips */}
        {project.technologies?.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/8 bg-input-bg px-2.5 py-1 text-[11px] font-semibold text-gray-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-lg border border-white/8 bg-input-bg px-2.5 py-1 text-[11px] font-semibold text-text-muted">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-3">
          <Link
            to={`/portfolio/${project.slug}`}
            className="flex h-11 items-center justify-center gap-1.5 rounded-[12px] bg-primary text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-primary-hover"
          >
            Case Study
          </Link>
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-1.5 rounded-[12px] border border-border bg-input-bg text-[13px] font-semibold text-white transition-all duration-200 hover:border-white/15 hover:bg-white/[0.08]"
            >
              Live Site
              <ExternalLink strokeWidth={1.75} className="h-3.5 w-3.5" />
            </a>
          ) : (
            <div className="flex h-11 items-center justify-center gap-1.5 rounded-[12px] border border-border bg-input-bg text-[13px] font-semibold text-text-disabled">
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
