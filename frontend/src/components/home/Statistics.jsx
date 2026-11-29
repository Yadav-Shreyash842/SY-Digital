import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Rocket, Globe2, HeartHandshake } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const numericValue = parseInt(String(value).replace(/\D/g, ''), 10)
  const isNumeric = Number.isFinite(numericValue) && numericValue > 0
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView || !isNumeric) return
    let start = 0
    const duration = 1200
    const step = Math.max(1, numericValue / (duration / 16))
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
  }, [isInView, isNumeric, numericValue])

  if (!isNumeric) {
    return <span ref={ref}>{value}</span>
  }

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

const stats = [
  { icon: Award, value: '2', suffix: '+', label: 'Live Projects Completed' },
  { icon: HeartHandshake, value: '100', suffix: '%', label: 'Client Satisfaction' },
  { icon: Globe2, value: 'India', suffix: '', label: 'Primary Base (+ Global Remote)' },
  { icon: Rocket, value: '1', suffix: '+ Yr', label: 'Hands-On Experience' },
]

export default function Statistics() {
  return (
    <SectionContainer id="statistics">
      <div className="relative overflow-hidden rounded-2xl border border-[#DCE5DF] bg-gradient-to-br from-[#ECF6F0] via-[#F3F8F5] to-[#FFFFFF] p-4 text-[#111827] shadow-[0_18px_45px_rgba(17,24,39,0.06)] sm:rounded-[28px] sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute -top-12 -right-12 h-72 w-72 rounded-full bg-[#16A34A]/14 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-72 w-72 rounded-full bg-[#0D9488]/12 blur-[90px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="relative mb-6 text-center sm:mb-12"
        >
          <span className="mb-2 inline-block rounded-full border border-[#BBE5D0] bg-white/90 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-[#0F766E] sm:mb-3 sm:px-3.5 sm:py-1 sm:text-xs">
            By The Numbers
          </span>
          <h2 className="text-xl font-bold text-[#111827] sm:text-[32px] lg:text-[40px]">
            Results That Speak <span className="text-[#0F766E]">Volumes</span>
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
              className="rounded-2xl border border-[#DCE5DF] bg-white/95 p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0F766E]/35 hover:shadow-[0_14px_34px_rgba(15,118,110,0.09)] sm:rounded-[24px] sm:p-6"
            >
              <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#BBE5D0] bg-[#E3F5EC] sm:mb-5 sm:h-12 sm:w-12">
                <stat.icon strokeWidth={1.75} className="h-4 w-4 text-[#0F766E] sm:h-6 sm:w-6" />
              </div>
              <div className="mb-0.5 text-2xl font-extrabold text-[#111827] sm:mb-1 sm:text-4xl lg:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs font-medium text-[#4B5563] sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
