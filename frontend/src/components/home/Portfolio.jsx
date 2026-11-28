import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionContainer from '../ui/SectionContainer'
import Skeleton from '../ui/Skeleton'
import ProjectPreviewVisual from '../portfolio/ProjectPreviewVisual'
import { projectService } from '../../services/project.service'

const FEATURED_CACHE_KEY = 'sy_digital_featured_projects_v1'
const FEATURED_CACHE_TTL_MS = 60 * 60 * 1000 // 1 hour stale-while-revalidate

const readFeaturedCache = () => {
  try {
    const raw = localStorage.getItem(FEATURED_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed?.data) || parsed.data.length === 0) return null
    if (parsed.savedAt && Date.now() - parsed.savedAt > FEATURED_CACHE_TTL_MS) return null
    return parsed.data
  } catch {
    return null
  }
}

const writeFeaturedCache = (list) => {
  try {
    localStorage.setItem(
      FEATURED_CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), data: list })
    )
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export default function Portfolio() {
  const [projects, setProjects] = useState(() => readFeaturedCache() || [])
  const [loading, setLoading] = useState(() => !readFeaturedCache())

  useEffect(() => {
    let active = true

    projectService.featured()
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data) ? res.data : []
        setProjects(list)
        if (list.length > 0) {
          writeFeaturedCache(list)
        }
      })
      .catch(() => {
        if (active) setProjects((prev) => (prev.length > 0 ? prev : []))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <SectionContainer id="portfolio" className="bg-section-bg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
      >
        <div className="max-w-2xl">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#15423B]">
            <Sparkles className="h-3.5 w-3.5" />
            Selected Work
          </span>
          <h2 className="mb-4 text-2xl font-bold text-[#111827] sm:text-[32px] lg:text-[42px] leading-tight">
            Our Recent{' '}
            <span className="text-[#15423B]">Featured Projects</span>
          </h2>
          <p className="text-base leading-[160%] text-[#4B5563] sm:text-lg">
            Real-world systems engineered for scale, real-time performance, and modern user experiences.
          </p>
        </div>

        <Link
          to="/portfolio"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D7DDD9] bg-white px-5 py-3 text-sm font-semibold text-[#111827] shadow-sm transition-all duration-300 hover:border-[#15423B] hover:bg-[#E3F5EC]/40"
        >
          View All Projects
          <ArrowUpRight strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
        </Link>
      </motion.div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-[460px] rounded-[24px]" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-[24px] border border-[#E4E8E6] bg-white p-12 text-center shadow-sm">
          <p className="text-[#4B5563]">Featured projects will appear here once published.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const isMain = Boolean(project.isMainFeatured)
            return (
              <motion.article
                key={project._id || project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeInOut' }}
                className={`group flex h-full flex-col overflow-hidden rounded-[24px] border bg-white transition-all duration-300 hover:-translate-y-1.5 ${
                  isMain
                    ? 'border-[#15423B]/45 shadow-[0_18px_45px_rgba(21,66,59,0.12)] hover:border-[#15423B]'
                    : 'border-[#E4E8E6] shadow-sm hover:border-[#15423B]/35 hover:shadow-[0_16px_38px_rgba(17,24,39,0.08)]'
                }`}
              >
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="block aspect-[16/10] overflow-hidden border-b border-[#E4E8E6] bg-[#F3F6F5]"
                >
                  <ProjectPreviewVisual project={project} compact />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {isMain && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#15423B] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                          <Star className="h-3 w-3 fill-[#FDE047] text-[#FDE047]" />
                          Main Featured
                        </span>
                      )}
                      <span className="rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3 py-0.5 text-xs font-semibold text-[#15423B]">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <h3 className="mb-1.5 text-xl font-bold text-[#111827] transition-colors group-hover:text-[#15423B]">
                    <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
                  </h3>

                  {project.tagline && (
                    <p className="mb-2 text-xs font-medium text-[#0D9488] line-clamp-1">
                      {project.tagline}
                    </p>
                  )}

                  <p className="mb-5 text-sm leading-relaxed text-[#4B5563] line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {project.technologies?.length > 0 && (
                    <div className="mb-6 flex flex-wrap gap-1.5">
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

                  <div className="mt-auto grid grid-cols-2 gap-3">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#111827] text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#15423B]"
                    >
                      Details
                      <ArrowUpRight strokeWidth={1.75} className="h-3.5 w-3.5" />
                    </Link>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#D7DDD9] bg-white text-[13px] font-semibold text-[#111827] transition-all duration-200 hover:border-[#15423B] hover:bg-[#F3F6F5]"
                      >
                        Live Demo
                        <ExternalLink strokeWidth={1.75} className="h-3.5 w-3.5 text-[#15423B]" />
                      </a>
                    ) : (
                      <div className="flex h-11 items-center justify-center rounded-full border border-[#E4E8E6] bg-[#F6F7F5] text-[13px] font-semibold text-[#9CA3AF]">
                        Coming Soon
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      )}
    </SectionContainer>
  )
}
