import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Rocket, Globe2, HeartHandshake } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)
  const numericValue = parseInt(value.replace(/\D/g, ''), 10)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const step = numericValue / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= numericValue) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, numericValue])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

const stats = [
  { icon: Award, value: '250', suffix: '+', label: 'Projects Completed' },
  { icon: Rocket, value: '98', suffix: '%', label: 'Success Rate' },
  { icon: Globe2, value: '40', suffix: '+', label: 'Countries Served' },
  { icon: HeartHandshake, value: '500', suffix: '+', label: 'Happy Clients' },
]

export default function Statistics() {
  return (
    <SectionContainer id="statistics">
      <div className="relative overflow-hidden rounded-[28px] bg-[#143D36] p-8 sm:p-12 lg:p-16 text-white shadow-[0_24px_60px_rgba(20,61,54,0.22)]">
        <div className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-white/[0.06] blur-[90px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#2C7A6B]/30 blur-[90px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="relative mb-12 text-center"
        >
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#86EFAC]">
            By The Numbers
          </span>
          <h2 className="text-2xl font-bold text-white sm:text-[32px] lg:text-[40px]">
            Results That Speak Volumes
          </h2>
        </motion.div>

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
              className="rounded-[24px] border border-white/15 bg-white/[0.07] p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.11]"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <stat.icon strokeWidth={1.75} className="h-6 w-6 text-[#86EFAC]" />
              </div>
              <div className="mb-1 text-4xl font-extrabold text-white lg:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-white/75">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
