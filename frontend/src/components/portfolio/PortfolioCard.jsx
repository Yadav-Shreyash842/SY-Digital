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
      className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E4E8E6] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#15423B]/40 hover:shadow-[0_20px_40px_rgba(21,66,59,0.10)]"
    >
      {/* Visual Preview */}
      <Link to={`/portfolio/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden border-b border-[#E4E8E6] bg-[#F3F6F5]">
        <ProjectPreviewVisual
          project={project}
          compact
          className={hasImage ? 'transition-transform duration-500 ease-in-out group-hover:scale-105' : ''}
        />
        {hasImage && (
          <div className="absolute right-4 top-4 flex items-center gap-2">
            {project.isMainFeatured ? (
              <span className="flex items-center gap-1 rounded-full bg-[#15423B] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                <Star strokeWidth={2} className="h-3 w-3 fill-[#FDE047] text-[#FDE047]" />
                Main Featured
              </span>
            ) : project.isFeatured ? (
              <span className="flex items-center gap-1 rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3 py-1 text-xs font-semibold text-[#15423B]">
                <Star strokeWidth={2} className="h-3 w-3" />
                Featured
              </span>
            ) : null}
            <span className="rounded-full border border-[#E4E8E6] bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#111827] shadow-sm">
              {project.category}
            </span>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#6B7280]">
          <span>{project.role || project.clientName || project.category}</span>
          <span>{formatYear(project.completionDate) || (project.isMainFeatured ? 'Main Featured' : '')}</span>
        </div>

        <h3 className="mb-1.5 text-xl font-bold text-[#111827]">
          <Link to={`/portfolio/${project.slug}`} className="transition-colors hover:text-[#15423B]">
            {project.title}
          </Link>
        </h3>
        {project.tagline && (
          <p className="mb-2 text-xs font-medium text-[#0D9488] line-clamp-1">{project.tagline}</p>
        )}
        <p className="mb-5 text-sm leading-relaxed text-[#4B5563] line-clamp-2">{project.shortDescription}</p>

        {/* Tech chips */}
        {project.technologies?.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#E4E8E6] bg-[#F6F7F5] px-2.5 py-1 text-[11px] font-semibold text-[#4B5563]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-lg border border-[#E4E8E6] bg-[#F6F7F5] px-2.5 py-1 text-[11px] font-semibold text-[#6B7280]">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-3">
          <Link
            to={`/portfolio/${project.slug}`}
            className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#111827] text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#15423B]"
          >
            Case Study
          </Link>
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#D7DDD9] bg-white text-[13px] font-semibold text-[#111827] transition-all duration-200 hover:border-[#15423B] hover:bg-[#F3F6F5]"
            >
              Live Site
              <ExternalLink strokeWidth={1.75} className="h-3.5 w-3.5 text-[#15423B]" />
            </a>
          ) : (
            <div className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#E4E8E6] bg-[#F6F7F5] text-[13px] font-semibold text-[#9CA3AF]">
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
