import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, CheckCircle2 } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'
import { reviewService } from '../../services/review.service'

const verifiedHighlights = [
  {
    name: 'Gujaratmitra',
    role: 'Live Digital News & Media Platform',
    content: 'Engineered for high-traffic daily publishing with fast article loading, structured SEO architecture, and responsive reading across mobile and desktop.',
    badge: 'Live Production Project',
  },
  {
    name: 'TheUnitySafar',
    role: 'Statue of Unity & Travel Booking Platform',
    content: 'Built with Next.js for instant package discovery, ticket booking clarity, mobile-first browsing, and smooth customer inquiry flows.',
    badge: 'Live Production Project',
  },
  {
    name: 'SY Digital Client Portal',
    role: 'Transparent Project & Billing Workflow',
    content: 'Every client receives milestone tracking, direct team chat, scheduled meeting visibility, and transparent invoicing in one dedicated workspace.',
    badge: 'Included With Every Build',
  },
]

export default function Testimonials() {
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    let active = true
    reviewService.featured()
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data) ? res.data : []
        setReviews(list.slice(0, 3))
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const hasVerifiedReviews = reviews.length > 0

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
          {hasVerifiedReviews ? 'Testimonials' : 'Proven Trust & Delivery'}
        </span>
        <h2 className="mb-3 text-2xl font-bold text-[#111827] sm:mb-6 sm:text-[32px] lg:text-[40px]">
          {hasVerifiedReviews ? (
            <>What Our <span className="text-[#0F766E]">Clients Say</span></>
          ) : (
            <>Built for Real <span className="text-[#0F766E]">Business Results</span></>
          )}
        </h2>
      </motion.div>

      <div className="grid gap-3.5 md:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {hasVerifiedReviews
          ? reviews.map((item, i) => (
              <motion.div
                key={item._id || item.clientName}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
                className="rounded-2xl border border-[#E4E8E6] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/35 hover:shadow-md sm:rounded-[24px] sm:p-8"
              >
                <Quote strokeWidth={1.75} className="mb-2.5 h-6 w-6 text-[#0F766E]/30 sm:mb-4 sm:h-8 sm:w-8" />
                <p className="mb-4 text-sm leading-[160%] text-[#4B5563] sm:mb-6 sm:text-base">{item.review}</p>
                <div className="mb-3 flex gap-1 sm:mb-4">
                  {Array.from({ length: item.rating || 5 }).map((_, j) => (
                    <Star key={j} strokeWidth={1.75} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#BBE5D0] bg-[#E3F5EC] text-xs font-bold text-[#0F766E] sm:h-11 sm:w-11 sm:text-sm">
                    {item.clientName?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#111827]">{item.clientName}</p>
                    <p className="text-sm text-[#6B7280]">{item.company}</p>
                  </div>
                </div>
              </motion.div>
            ))
          : verifiedHighlights.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
                className="rounded-2xl border border-[#E4E8E6] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/35 hover:shadow-md sm:rounded-[24px] sm:p-8"
              >
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3 py-1 text-[11px] font-semibold text-[#0F766E]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {item.badge}
                </span>
                <p className="mb-4 text-sm leading-[160%] text-[#4B5563] sm:mb-6 sm:text-base">{item.content}</p>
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
