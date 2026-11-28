import { motion } from 'framer-motion'
import { Code2, Compass, Headset, ListOrdered, Search, ShieldCheck, Workflow } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'

const stages = [
  {
    step: '01',
    icon: Search,
    title: 'Discovery & Scope',
    description:
      'We align on your business goals, users, core features, and timeline—documented clearly before development starts.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'UI/UX & Architecture',
    description:
      'Wireframes, brand-matched Figma layouts, data models, and clear milestone deliverables reviewed and approved by you.',
  },
  {
    step: '03',
    icon: Code2,
    title: 'Build in Sprints',
    description:
      'Clean React, Next.js, and Node.js increments shipped regularly with live staging links and Client Portal updates.',
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Test & Harden',
    description:
      'Cross-device mobile QA, speed & SEO optimization, security hardening, and pre-launch checks before going live.',
  },
  {
    step: '05',
    icon: Headset,
    title: 'Launch & Support',
    description:
      'Smooth production deployment, full codebase ownership handover, monitoring, and dedicated post-launch care.',
  },
]

export default function DeliveryProcess() {
  return (
    <SectionContainer id="process">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        className="mb-8 text-center md:mb-14"
      >
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
          <Workflow strokeWidth={2} className="h-3.5 w-3.5 text-[#0F766E]" />
          How We Work
        </span>

        <div className="mb-3 flex items-center justify-center gap-3 sm:mb-4">
          <span
            aria-hidden="true"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BBE5D0] bg-[#E3F5EC] text-[#0F766E] sm:flex"
          >
            <ListOrdered strokeWidth={2} className="h-5 w-5" />
          </span>
          <h2 className="text-2xl font-bold text-[#111827] sm:text-[32px] lg:text-[40px]">
            A Delivery Path <span className="text-[#0F766E]">Without Surprises</span>
          </h2>
        </div>

        <p className="mx-auto max-w-2xl text-sm leading-[160%] text-[#4B5563] sm:text-lg">
          Five clear stages—each with a live preview you can review and approve at every step.
        </p>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
        {stages.map((stage, i) => {
          const spanClass =
            i < 3
              ? 'lg:col-span-2'
              : i === 4
                ? 'sm:col-span-2 lg:col-span-3'
                : 'lg:col-span-3'
          return (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: 'easeOut' }}
              className={`group relative overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white p-4 shadow-[0_2px_12px_rgba(17,24,39,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/40 hover:shadow-[0_14px_34px_rgba(15,118,110,0.09)] sm:rounded-[24px] sm:p-7 ${spanClass}`}
            >
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#E3F5EC]/0 blur-2xl transition-colors duration-300 group-hover:bg-[#E3F5EC]/80" />

              <div className="relative mb-2.5 flex items-center justify-between gap-3 sm:mb-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#BBE5D0] bg-[#E3F5EC] text-[#0F766E] transition-colors duration-300 group-hover:bg-[#0F766E] group-hover:text-white sm:h-9 sm:w-9">
                    <stage.icon strokeWidth={1.9} className="h-4 w-4" />
                  </div>
                  <h3 className="text-[15px] font-bold text-[#111827] sm:text-lg">
                    {stage.title}
                  </h3>
                </div>

                <span className="text-xl font-extrabold tracking-tight text-[#0F766E]/80 transition-colors duration-300 group-hover:text-[#0F766E] sm:text-[28px]">
                  {stage.step}
                </span>
              </div>

              <p className="relative text-sm leading-[165%] text-[#4B5563] sm:text-[15px]">
                {stage.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </SectionContainer>
  )
}
