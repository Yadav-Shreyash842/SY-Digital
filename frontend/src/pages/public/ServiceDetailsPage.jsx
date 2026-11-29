import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MessageSquare, CheckCircle2, Clock, IndianRupee, Layers } from 'lucide-react'
import SectionContainer from '../../components/ui/SectionContainer'
import Button from '../../components/ui/Button'
import Accordion from '../../components/ui/Accordion'
import Skeleton from '../../components/ui/Skeleton'
import ProjectRequestOverlay from '../../components/forms/ProjectRequestOverlay'
import { useDisclosure } from '../../hooks/useDisclosure'
import useSEO from '../../hooks/useSEO'
import { serviceService } from '../../services/service.service'
import serviceDetails from '../../data/serviceDetails'
import NotFoundPage from './NotFoundPage'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeInOut' } },
}

function SectionHeader({ tag, title }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mb-12 text-center"
    >
      <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[1.5px] text-primary">{tag}</span>
      <h2 className="text-[26px] font-extrabold leading-tight tracking-tight sm:text-[32px] lg:text-[38px]">{title}</h2>
    </motion.div>
  )
}

export default function ServiceDetailsPage() {
  const { slug } = useParams()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isOpen, open, close } = useDisclosure()

  const content = serviceDetails[slug]

  useSEO({
    title: service?.title || content?.title || 'Service Details',
    description: service?.shortDescription || content?.tagline || 'Custom digital engineering and design service by SY Digital.',
    path: `/services/${slug}`,
    jsonLd: (service || content)
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service?.title || content?.title,
          description: service?.shortDescription || content?.tagline,
          provider: { '@type': 'Organization', name: 'SY Digital', url: 'https://sy-digital.dev' },
          url: `https://sy-digital.dev/services/${slug}`,
        }
      : null,
  })

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await serviceService.get(slug)
        setService(res?.data || null)
      } catch (err) {
        if (err?.response?.status === 404) {
          setService(null)
        } else if (err?.response?.status === 401 || err?.response?.status === 403) {
          setService(null)
        } else {
          setError(err?.response?.data?.message || 'Failed to load service details.')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchService()
  }, [slug])

  if (loading) {
    return (
      <>
        <section className="relative overflow-hidden border-b border-border pt-28 pb-16 md:pt-32 md:pb-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent-blue/5 to-transparent opacity-80" />
          <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1200px]">
              <Skeleton className="mb-4 h-4 w-32" />
              <Skeleton className="mb-6 h-12 w-96" />
              <Skeleton className="h-5 w-[500px] max-w-full" />
            </div>
          </div>
        </section>
        <SectionContainer>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        </SectionContainer>
      </>
    )
  }

  if (error) {
    return (
      <SectionContainer>
        <p className="py-12 text-center text-text-secondary">{error}</p>
      </SectionContainer>
    )
  }

  if (!service && !content) return <NotFoundPage />

  const title = content?.heroTitle || service?.title || slug
  const description = content?.heroDescription || service?.shortDescription || ''
  const overview = content?.overview || service?.description || ''
  const deliverables = content?.deliverables || []
  const proofLinks = content?.proofLinks || []
  const offerings = content?.offerings || []
  const techStack = content?.techStack || service?.technologies || []
  const process = content?.process || []
  const faqs = content?.faqs || []
  const startingPrice = content?.startingPrice || (service?.price ? `₹${service.price}` : 'Custom Quote')
  const typicalTimeline = content?.typicalTimeline || service?.duration || '2–4 Weeks'
  const bestFor = content?.bestFor || 'Growing Businesses & Startups'

  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-[#E4E8E6] bg-white pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
        <div className="absolute inset-0 grid-pattern opacity-35" />

        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <div className="mb-6">
                <Link to="/services" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7280] transition-colors hover:text-[#111827]">
                  ← Back to Services
                </Link>
              </div>
              <h1 className="mb-5 text-[36px] font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:text-[44px] lg:text-[52px]">
                {title.split(' ').map((word, i) => {
                  const highlightWords = ['Web', 'UI/UX', 'Digital', 'Development', 'Design', 'Marketing']
                  return highlightWords.includes(word) ? (
                    <span key={i} className="text-[#15423B]">{word} </span>
                  ) : (
                    <span key={i}>{word} </span>
                  )
                })}
              </h1>
              <p className="mb-8 max-w-xl text-base leading-[160%] text-[#4B5563] sm:text-lg">{description}</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button variant="primary" className="w-full sm:w-auto" onClick={open}>
                  Start Your Project
                  <ArrowUpRight strokeWidth={1.75} className="h-5 w-5" />
                </Button>
                <Link to="/contact">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    Talk to an Expert
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeInOut' }}
              className="hidden lg:block"
            >
              <div className="rounded-[24px] border border-[#DCE5DF] bg-gradient-to-br from-[#E7F5EE] via-[#F3F8F5] to-[#FFFFFF] p-7 shadow-sm">
                <div className="rounded-2xl border border-[#143D36] bg-[#143D36] p-6 text-white shadow-[0_20px_40px_rgba(20,61,54,0.18)]">
                  <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#86EFAC]">Service Snapshot</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#E3F5EC]">Client Portal Included</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]" />
                      <div>
                        <p className="text-xs text-[#9BC4B7]">Starting Investment</p>
                        <p className="text-base font-bold text-white">{startingPrice}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]" />
                      <div>
                        <p className="text-xs text-[#9BC4B7]">Typical Delivery Timeline</p>
                        <p className="text-base font-bold text-white">{typicalTimeline}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]" />
                      <div>
                        <p className="text-xs text-[#9BC4B7]">Best Suited For</p>
                        <p className="text-sm font-semibold text-white">{bestFor}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OVERVIEW */}
      <SectionContainer>
        <SectionHeader tag="Overview" title="How We Deliver This End-to-End" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-[1200px] rounded-[24px] border border-[#E4E8E6] bg-white p-8 shadow-sm sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
            <div>
              <p className="text-base leading-[180%] text-[#4B5563] sm:text-lg">{overview}</p>
              {proofLinks.length > 0 && (
                <div className="mt-6 border-t border-[#E4E8E6] pt-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0F766E]">Live Client Proof</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {proofLinks.map((proof) => (
                      <Link
                        key={proof.title}
                        to={proof.href}
                        className="group flex items-center justify-between rounded-xl border border-[#E4E8E6] bg-[#F8FAF9] px-4 py-3 transition-colors hover:border-[#0F766E]"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#111827] group-hover:text-[#0F766E]">{proof.title}</p>
                          <p className="text-xs text-[#6B7280]">{proof.subtitle}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {deliverables.length > 0 && (
              <div className="rounded-2xl border border-[#DCE5DF] bg-[#F6F9F7] p-6">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#15423B]">Key Deliverables</h3>
                <ul className="space-y-3">
                  {deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#374151]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      </SectionContainer>

      {/* SECTION 3: WHAT WE OFFER */}
      {offerings.length > 0 && (
        <SectionContainer className="!pt-0">
          <SectionHeader tag="What We Offer" title="Tailored Solutions" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {offerings.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-[24px] border border-[#E4E8E6] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#15423B]/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F5EC]">
                  <item.icon strokeWidth={1.75} className="h-6 w-6 text-[#15423B]" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#111827]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#6B7280]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </SectionContainer>
      )}

      {/* SECTION 4: TECH STACK */}
      {techStack.length > 0 && (
        <SectionContainer className="!pt-0">
          <SectionHeader tag="Tech Stack" title="Technologies We Master" />
          <div className="mx-auto grid max-w-[900px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {techStack.map((tech) => (
              <motion.div
                key={tech}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center justify-center rounded-[18px] border border-[#E4E8E6] bg-white p-5 text-center text-sm font-bold text-[#111827] shadow-sm transition-all duration-200 hover:border-[#15423B] hover:scale-105"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </SectionContainer>
      )}

      {/* SECTION 5: PROCESS */}
      {process.length > 0 && (
        <SectionContainer className="!pt-0">
          <SectionHeader tag="Development Process" title="Our Proven Execution Framework" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {process.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-[24px] border border-[#E4E8E6] bg-white p-7 shadow-sm"
              >
                <div className="mb-3 text-[36px] font-black text-[#15423B]/25">{step.number}</div>
                <h3 className="mb-2 text-lg font-bold text-[#111827]">{step.title}</h3>
                <p className="text-[13px] leading-relaxed text-[#6B7280]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </SectionContainer>
      )}

      {/* SECTION 6: FAQS */}
      {faqs.length > 0 && (
        <SectionContainer className="!pt-0">
          <SectionHeader tag="FAQs" title="Frequently Asked Questions" />
          <div className="mx-auto max-w-[800px]">
            <Accordion
              items={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </SectionContainer>
      )}

      {/* SECTION 8: FINAL CTA */}
      <SectionContainer className="!pt-0">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-[#143D36] p-8 text-white shadow-[0_24px_60px_rgba(20,61,54,0.22)] sm:p-12 lg:p-16"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="text-[26px] font-extrabold text-white sm:text-[32px] lg:text-[36px]">Ready to Build?</h2>
            <p className="max-w-lg text-base leading-relaxed text-[#C5DAD4]">
              Let&apos;s discuss your project requirements and build something extraordinary together.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button variant="secondary" className="w-full sm:w-auto !bg-white !text-[#143D36] !border-white hover:!bg-[#E3F5EC]" onClick={open}>
                Start Your Project
                <ArrowUpRight strokeWidth={1.75} className="h-5 w-5" />
              </Button>
              <Link to="/contact">
                <Button variant="outline" className="w-full sm:w-auto !border-white/30 !bg-transparent !text-white hover:!bg-white/10">
                  <MessageSquare strokeWidth={1.75} className="h-4 w-4" />
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </SectionContainer>

      <ProjectRequestOverlay isOpen={isOpen} onClose={close} />
    </>
  )
}
