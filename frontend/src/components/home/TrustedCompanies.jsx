import { motion } from 'framer-motion'

const companies = [
  'Stripe', 'Vercel', 'Linear', 'Notion', 'Framer', 'Raycast',
]

export default function TrustedCompanies() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.05] bg-white/[0.01] py-12 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1360px]">
        <div className="absolute left-1/4 top-0 h-full w-64 bg-accent-purple/10 blur-[80px]" />
        <div className="absolute right-1/4 top-0 h-full w-64 bg-accent-orange/10 blur-[80px]" />
      </div>
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-text-muted">
          Trusted by industry leaders
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
          {companies.map((company, i) => (
            <motion.span
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-xl font-semibold tracking-tight text-white/40 transition-colors duration-300 hover:text-white/80"
            >
              {company}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
