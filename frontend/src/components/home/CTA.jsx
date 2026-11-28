import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'

export default function CTA() {
  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pb-16 md:pb-20 lg:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-[28px] bg-[#143D36] p-8 sm:p-12 lg:p-16 text-white shadow-[0_24px_60px_rgba(20,61,54,0.22)]"
      >
        <div className="pointer-events-none absolute -top-40 -left-40 h-80 w-80 rounded-full bg-white/[0.07] blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-[#2C7A6B]/30 blur-[100px]" />

        <div className="relative text-center">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-[32px] lg:text-[40px]">
            Let&apos;s Build Something Amazing Together
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base leading-[160%] text-white/80 sm:text-lg">
            Have a project in mind? Join 500+ brands that trust SY Digital to turn ideas into reality.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/schedule-meeting">
              <Button variant="secondary" className="w-full sm:w-auto !border-white !bg-white !text-[#111827] hover:!bg-[#E3F5EC]">
                Get In Touch →
              </Button>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/20 hover:gap-3"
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
