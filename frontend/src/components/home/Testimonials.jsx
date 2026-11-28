import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, TechVentures',
    content: 'SY Digital transformed our entire digital presence. Their attention to detail and strategic approach exceeded every expectation.',
    rating: 5,
  },
  {
    name: 'Marcus Williams',
    role: 'Founder, Elevate Labs',
    content: 'Working with SY Digital felt like having an elite in-house team. Premium quality, seamless communication, outstanding results.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'CMO, Nova Brands',
    content: 'The dashboard they built for us is world-class. Our client satisfaction scores jumped 40% within the first quarter.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <SectionContainer id="testimonials">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="mb-8 text-center sm:mb-16"
      >
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
          Testimonials
        </span>
        <h2 className="mb-3 text-2xl font-bold text-[#111827] sm:mb-6 sm:text-[32px] lg:text-[40px]">
          What Our <span className="text-[#0F766E]">Clients Say</span>
        </h2>
      </motion.div>

      <div className="grid gap-3.5 md:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {testimonials.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
            className="rounded-2xl border border-[#E4E8E6] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/35 hover:shadow-md sm:rounded-[24px] sm:p-8"
          >
            <Quote strokeWidth={1.75} className="mb-2.5 h-6 w-6 text-[#0F766E]/30 sm:mb-4 sm:h-8 sm:w-8" />
            <p className="mb-4 text-sm leading-[160%] text-[#4B5563] sm:mb-6 sm:text-base">{item.content}</p>
            <div className="mb-3 flex gap-1 sm:mb-4">
              {Array.from({ length: item.rating }).map((_, j) => (
                <Star key={j} strokeWidth={1.75} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#BBE5D0] bg-[#E3F5EC] text-xs font-bold text-[#0F766E] sm:h-11 sm:w-11 sm:text-sm">
                {item.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-[#111827]">{item.name}</p>
                <p className="text-sm text-[#6B7280]">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}
