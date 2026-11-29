import { motion } from 'framer-motion'

const stats = [
  { value: '2+', label: 'Projects Delivered' },
  { value: '1+ Year', label: 'Experience' },
  { value: 'India', label: 'Serving India & Remote' },
  { value: '100%', label: 'Client Satisfaction' },
]

export default function PortfolioHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E4E8E6] bg-white pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
      <div className="absolute inset-0 grid-pattern opacity-35" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
          >
            <h1 className="mb-3 text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:mb-4 sm:text-[42px] lg:text-[50px]">
              Explore Our{' '}
              <span className="text-[#0F766E]">
                Featured Work
              </span>
            </h1>
            <p className="mb-6 max-w-xl text-sm leading-[160%] text-[#4B5563] sm:mb-8 sm:text-lg">
              We help brands transform ideas into premium digital products through strategy, design, and high-performance engineering.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: 'easeOut' }}
                  className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 transition-colors duration-200 hover:border-[#0F766E]/30 sm:p-5"
                >
                  <div className="text-xl font-extrabold text-[#111827] sm:text-3xl">{stat.value}</div>
                  <div className="mt-1 text-xs text-[#6B7280] sm:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeInOut' }}
            className="hidden items-center justify-center lg:flex"
          >
            <div
              className="relative h-[280px] w-[280px] rounded-[36px] border border-[#A7DFC6] bg-gradient-to-br from-[#ECF6F0] via-[#F3F8F5] to-[#FFFFFF] shadow-[0_18px_45px_rgba(15,118,110,0.10)]"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-full flex-col items-center justify-center"
              >
                <span className="text-[72px] font-black leading-none tracking-tighter text-white">
                  SY
                </span>
                <p className="mt-2 text-[13px] font-bold tracking-[2px] text-[#9BC4B7]">DIGITAL WORK</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
