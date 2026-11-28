import { motion } from 'framer-motion'

const companies = [
  'Stripe', 'Vercel', 'Linear', 'Notion', 'Framer', 'Raycast',
]

export default function TrustedCompanies() {
  return (
    <section className="relative overflow-hidden border-y border-[#E4E8E6] bg-white py-10">
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <p className="mb-7 text-center text-xs font-semibold uppercase tracking-widest text-[#6B7280]">
          Trusted by innovative companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
          {companies.map((company, i) => (
            <motion.span
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-xl font-bold tracking-tight text-[#6B7280] transition-colors duration-300 hover:text-[#111827]"
            >
              {company}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
