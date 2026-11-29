import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'

export default function CTA() {
  return (
    <section className="mx-auto w-full max-w-[1360px] px-3 pb-10 sm:px-6 sm:pb-16 md:pb-20 lg:px-8 lg:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-2xl border border-[#DCE5DF] bg-gradient-to-br from-[#ECF6F0] via-[#F3F8F5] to-[#FFFFFF] p-5 text-[#111827] shadow-[0_18px_45px_rgba(17,24,39,0.06)] sm:rounded-[28px] sm:p-12 lg:p-16"
      >
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#16A34A]/14 blur-[95px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#0D9488]/12 blur-[95px]" />

        <div className="relative text-center">
          <h2 className="mb-3 text-xl font-bold text-[#111827] sm:mb-4 sm:text-[32px] lg:text-[40px]">
            Let&apos;s Build Something <span className="text-[#0F766E]">Amazing</span> Together
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-sm leading-[160%] text-[#4B5563] sm:mb-8 sm:text-lg">
            Have a project in mind? Partner directly with SY Digital to turn your business idea into a fast, trustworthy digital product.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link to="/schedule-meeting">
              <Button variant="primary" className="w-full sm:w-auto">
                Get In Touch →
              </Button>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#D1DCD6] bg-white px-6 text-sm font-semibold text-[#111827] shadow-sm transition-all duration-300 hover:border-[#0F766E] hover:text-[#0F766E] hover:gap-3"
            >
              View Case Studies
              <ArrowUpRight strokeWidth={1.75} className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
