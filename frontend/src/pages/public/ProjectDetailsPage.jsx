import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  ArrowLeft,
  Layers,
  Target,
  Lightbulb,
  Rocket,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  X,
  GitBranch,
  Sparkles,
  Server,
  Code2,
  Terminal,
  Star,
} from 'lucide-react'
import PageHero from '../../components/layout/PageHero'
import SectionContainer from '../../components/ui/SectionContainer'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Skeleton from '../../components/ui/Skeleton'
import NotFoundPage from './NotFoundPage'
import ProjectPreviewVisual from '../../components/portfolio/ProjectPreviewVisual'
import ProjectRequestOverlay from '../../components/forms/ProjectRequestOverlay'
import { useDisclosure } from '../../hooks/useDisclosure'
import { projectService } from '../../services/project.service'

function formatYear(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).getFullYear().toString()
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeInOut' } },
}

export default function ProjectDetailsPage() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const { isOpen, open, close } = useDisclosure()

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await projectService.getBySlug(slug)
        setProject(res?.data || null)
      } catch (err) {
        if (err?.response?.status === 404) {
          setProject(null)
        } else {
          setError(err?.response?.data?.message || 'Failed to load project details.')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchProject()
  }, [slug])

  const galleryImages = project?.images?.slice(1) || []
  const sourceUrl = project?.githubUrl || project?.sourceUrl || ''
  const features = Array.isArray(project?.features) ? project.features : []
  const highlights = Array.isArray(project?.highlights) ? project.highlights : []
  const metrics = Array.isArray(project?.metrics) ? project.metrics : []
  const arch = project?.architecture || {}
  const hasArchitecture =
    (arch.frontend?.length || 0) > 0 ||
    (arch.backend?.length || 0) > 0 ||
    (arch.modules?.length || 0) > 0

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
  }, [])

  const goToPrev = useCallback(() => {
    setLightboxIndex((i) => (i > 0 ? i - 1 : galleryImages.length - 1))
  }, [galleryImages.length])

  const goToNext = useCallback(() => {
    setLightboxIndex((i) => (i < galleryImages.length - 1 ? i + 1 : 0))
  }, [galleryImages.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goToPrev()
      if (e.key === 'ArrowRight') goToNext()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen, closeLightbox, goToPrev, goToNext])

  if (loading) {
    return (
      <>
        <PageHero
          title="Loading..."
          subtitle=""
          breadcrumbs={[{ label: 'Portfolio', href: '/portfolio' }, { label: '...' }]}
        />
        <SectionContainer>
          <Skeleton className="mb-12 aspect-[21/9] w-full rounded-2xl" />
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="space-y-4 rounded-[24px] border border-white/8 bg-card-bg p-6">
              <div><Skeleton className="mb-1 h-4 w-16" /><Skeleton className="h-5 w-32" /></div>
              <div><Skeleton className="mb-1 h-4 w-16" /><Skeleton className="h-6 w-24 rounded-full" /></div>
              <div><Skeleton className="mb-1 h-4 w-16" /><Skeleton className="h-5 w-16" /></div>
              <Skeleton className="h-12 w-full rounded-btn" />
            </div>
          </div>
        </SectionContainer>
      </>
    )
  }

  if (error) {
    return (
      <>
        <PageHero title="Error" subtitle="" breadcrumbs={[{ label: 'Portfolio', href: '/portfolio' }]} />
        <SectionContainer>
          <p className="py-12 text-center text-text-secondary">{error}</p>
        </SectionContainer>
      </>
    )
  }

  if (!project) return <NotFoundPage />

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-24 md:pt-28 lg:pt-[120px] pb-12 md:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute -top-40 -left-40 h-80 w-80 rounded-full bg-accent-purple/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent-orange/10 blur-[120px]" />

        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
              {/* Left column */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-text-muted">
                  <Link to="/" className="transition-colors hover:text-white">Home</Link>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <Link to="/portfolio" className="transition-colors hover:text-white">Portfolio</Link>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <span className="text-white/70">{project.title}</span>
                </nav>

                <div className="mb-5 flex flex-wrap items-center gap-2.5">
                  {project.isMainFeatured && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-orange/35 bg-accent-orange/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-orange">
                      <Star className="h-3.5 w-3.5 fill-accent-orange" />
                      Main Featured
                    </span>
                  )}
                  <Badge variant="primary">{project.category}</Badge>
                  {project.role && (
                    <span className="rounded-full border border-accent-cyan/25 bg-accent-cyan/10 px-3 py-1 text-xs font-medium text-accent-cyan">
                      {project.role}
                    </span>
                  )}
                </div>

                <h1 className="mb-3 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>

                {project.tagline && (
                  <p className="mb-4 text-base font-semibold text-accent-purple sm:text-lg">
                    {project.tagline}
                  </p>
                )}

                <p className="mb-7 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                  {project.shortDescription}
                </p>

                {project.technologies?.length > 0 && (
                  <div className="mb-8 flex flex-wrap gap-2.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <div
                        key={tech}
                        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-text-secondary"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent-purple" />
                        {tech}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-4">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="primary" size="lg">
                        Live Demo
                        <ExternalLink strokeWidth={1.75} className="h-5 w-5" />
                      </Button>
                    </a>
                  )}
                  {sourceUrl && (
                    <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="lg">
                        Source Code
                        <GitBranch strokeWidth={1.75} className="h-5 w-5" />
                      </Button>
                    </a>
                  )}
                </div>
              </motion.div>

              {/* Right column — visual browser preview */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="relative"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-accent-purple/30 bg-[#0a0d1a] shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
                  <ProjectPreviewVisual project={project} />
                </div>
              </motion.div>
            </div>

            {/* Metrics Bar */}
            {metrics.length > 0 && (
              <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[18px] border border-white/[0.07] bg-white/[0.03] px-5 py-4 backdrop-blur-xl"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-base font-bold text-white sm:text-lg">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <SectionContainer>
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* ===== LEFT COLUMN ===== */}
          <div className="space-y-10">
            {/* Overview */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-[24px] border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-xl md:p-10"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                  <Layers strokeWidth={1.75} className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Project Overview</h2>
              </div>
              <p className="whitespace-pre-line text-base leading-[180%] text-text-secondary">
                {project.description}
              </p>
            </motion.div>

            {/* Key Highlights / Resume Summary */}
            {highlights.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-[24px] border border-accent-purple/20 bg-white/[0.025] p-8 backdrop-blur-xl md:p-10"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-purple/15">
                    <Sparkles strokeWidth={1.75} className="h-5 w-5 text-accent-purple" />
                  </div>
                  <h2 className="text-2xl font-bold">Key Highlights &amp; Impact</h2>
                </div>
                <ul className="space-y-3.5">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-text-secondary">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-purple" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Challenge & Solution */}
            {(project.challenge || project.solution) && (
              <div className="grid gap-6 md:grid-cols-2">
                {project.challenge && (
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="rounded-[24px] border border-white/[0.06] bg-white/[0.02] p-7 backdrop-blur-xl"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-orange/15">
                        <Target strokeWidth={1.75} className="h-5 w-5 text-accent-orange" />
                      </div>
                      <h2 className="text-xl font-bold">The Challenge</h2>
                    </div>
                    <p className="text-sm leading-[180%] text-text-secondary sm:text-base">
                      {project.challenge}
                    </p>
                  </motion.div>
                )}

                {project.solution && (
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="rounded-[24px] border border-white/[0.06] bg-white/[0.02] p-7 backdrop-blur-xl"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-green/15">
                        <Lightbulb strokeWidth={1.75} className="h-5 w-5 text-accent-green" />
                      </div>
                      <h2 className="text-xl font-bold">The Solution</h2>
                    </div>
                    <p className="text-sm leading-[180%] text-text-secondary sm:text-base">
                      {project.solution}
                    </p>
                  </motion.div>
                )}
              </div>
            )}

            {/* Key Features */}
            {features.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-cyan/15">
                    <Rocket strokeWidth={1.75} className="h-5 w-5 text-accent-cyan" />
                  </div>
                  <h2 className="text-2xl font-bold">Core Features</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {features.map((f) => (
                    <motion.div
                      key={f.title}
                      whileHover={{ y: -4 }}
                      className="rounded-[18px] border border-white/[0.07] bg-white/[0.025] p-5 transition-colors hover:border-accent-purple/35"
                    >
                      {f.category && (
                        <span className="mb-2.5 inline-block rounded-full border border-accent-purple/25 bg-accent-purple/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-purple">
                          {f.category}
                        </span>
                      )}
                      <h3 className="mb-1.5 text-sm font-bold text-white">{f.title}</h3>
                      <p className="text-xs leading-relaxed text-text-secondary">{f.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Architecture & API Modules */}
            {hasArchitecture && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-[24px] border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-xl"
              >
                <h2 className="mb-6 text-2xl font-bold">Architecture &amp; Stack Breakdown</h2>
                <div className="grid gap-6 md:grid-cols-3">
                  {arch.frontend?.length > 0 && (
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-accent-cyan">
                        <Code2 className="h-4 w-4" />
                        Frontend
                      </div>
                      <ul className="space-y-1.5 text-xs text-text-secondary">
                        {arch.frontend.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {arch.backend?.length > 0 && (
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-accent-purple">
                        <Server className="h-4 w-4" />
                        Backend
                      </div>
                      <ul className="space-y-1.5 text-xs text-text-secondary">
                        {arch.backend.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {arch.modules?.length > 0 && (
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-accent-orange">
                        <Terminal className="h-4 w-4" />
                        Endpoints &amp; Modules
                      </div>
                      <ul className="space-y-1.5 font-mono text-[11px] text-text-secondary">
                        {arch.modules.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Full Technology Stack */}
            {project.technologies?.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/15">
                    <Rocket strokeWidth={1.75} className="h-5 w-5 text-accent-blue" />
                  </div>
                  <h2 className="text-2xl font-bold">Technology Stack</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2 }}
                      className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-gray-300 backdrop-blur-xl transition-colors hover:border-accent-purple/30"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Gallery */}
            {galleryImages.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h2 className="mb-6 text-2xl font-bold">Gallery</h2>
                <div className="relative">
                  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2">
                    {galleryImages.map((img, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => openLightbox(i)}
                        className="snap-start shrink-0 overflow-hidden rounded-[16px] border border-white/10 transition-colors hover:border-accent-purple/30 focus:outline-none"
                        style={{ height: 200, width: 320 }}
                      >
                        <img
                          src={img.url}
                          alt={`${project.title} screenshot ${i + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </motion.button>
                    ))}
                  </div>
                  {galleryImages.length > 3 && (
                    <>
                      <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-primary-bg via-primary-bg/80 to-transparent pr-6">
                        <ChevronLeft className="h-6 w-6 text-text-muted" />
                      </div>
                      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-l from-primary-bg via-primary-bg/80 to-transparent pl-6">
                        <ChevronRight className="h-6 w-6 text-text-muted" />
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* ===== SIDEBAR ===== */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-[24px] border border-accent-purple/20 bg-white/[0.02] p-7 backdrop-blur-xl shadow-[0_10px_30px_rgba(139,92,246,0.1)]">
              <div>
                <p className="text-sm text-text-muted">Client / Organization</p>
                <p className="mt-1 font-semibold">{project.clientName || 'Independent'}</p>
              </div>
              {project.role && (
                <div className="mt-5">
                  <p className="text-sm text-text-muted">Role</p>
                  <p className="mt-1 font-semibold">{project.role}</p>
                </div>
              )}
              <div className="mt-5">
                <p className="text-sm text-text-muted">Category</p>
                <div className="mt-1.5">
                  <Badge variant="primary">{project.category}</Badge>
                </div>
              </div>
              {project.completionDate && (
                <div className="mt-5">
                  <p className="text-sm text-text-muted">Year</p>
                  <p className="mt-1 font-semibold">{formatYear(project.completionDate)}</p>
                </div>
              )}
              {project.liveUrl && (
                <div className="mt-5">
                  <p className="text-sm text-text-muted">Live Demo</p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-semibold text-accent-purple transition-colors hover:text-accent-orange"
                  >
                    Visit Live Site
                    <ExternalLink strokeWidth={1.75} className="h-4 w-4" />
                  </a>
                </div>
              )}
              {sourceUrl && (
                <div className="mt-5">
                  <p className="text-sm text-text-muted">Repository</p>
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-semibold text-accent-cyan transition-colors hover:text-white"
                  >
                    View Source
                    <GitBranch strokeWidth={1.75} className="h-4 w-4" />
                  </a>
                </div>
              )}
              <hr className="my-5 border-white/8" />
              <Button variant="primary" className="w-full" onClick={open}>
                Start Similar Project
                <ArrowUpRight strokeWidth={1.75} className="h-5 w-5" />
              </Button>
              <Link
                to="/portfolio"
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-[16px] border border-white/20 bg-white/[0.04] text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.08]"
              >
                <ArrowLeft strokeWidth={1.75} className="h-4 w-4" />
                Back to Portfolio
              </Link>
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* ===== CTA ===== */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-16 md:pb-20 lg:pb-[120px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[24px] border border-accent-purple/20 p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_rgba(99,102,241,0.3)]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/30 via-primary-bg to-accent-orange/20" />
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent-purple/20 blur-[80px]" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent-orange/20 blur-[80px]" />

          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold sm:text-[32px] lg:text-[40px]">
                Like What You See?
              </h2>
              <p className="mt-3 text-base leading-[160%] text-white/80 sm:text-lg">
                Ready to build something amazing? Let&apos;s turn your vision into a premium digital experience.
              </p>
            </div>
            <Button
              variant="secondary"
              className="!bg-white !text-primary !border-white shrink-0 hover:!bg-white/90"
              onClick={open}
            >
              Start Your Project
              <ArrowUpRight strokeWidth={1.75} className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      {lightboxOpen && galleryImages.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-2xl">
          <button
            onClick={closeLightbox}
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl transition-colors hover:bg-white/20"
          >
            <X strokeWidth={2} className="h-5 w-5" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                onClick={goToPrev}
                className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl transition-colors hover:bg-white/20"
              >
                <ChevronLeft strokeWidth={2} className="h-6 w-6" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl transition-colors hover:bg-white/20"
              >
                <ChevronRight strokeWidth={2} className="h-6 w-6" />
              </button>
            </>
          )}

          <motion.img
            key={lightboxIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            src={galleryImages[lightboxIndex]?.url}
            alt={`${project.title} screenshot ${lightboxIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
          />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-1.5 text-sm text-white/80 backdrop-blur-xl">
            {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      <ProjectRequestOverlay isOpen={isOpen} onClose={close} />
    </>
  )
}
