import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronDown, HelpCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { faqItems } from '../../constants/content'

const homeFaqItems = faqItems.slice(0, 6)

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[1360px] px-3 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-8 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        className="mb-10 text-center md:mb-12"
      >
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
          <HelpCircle strokeWidth={2} className="h-3.5 w-3.5 text-[#0F766E]" />
          FAQ
        </span>

        <h2 className="mb-4 text-2xl font-bold text-[#111827] sm:text-[32px] lg:text-[40px]">
          Answers Before <span className="text-[#0F766E]">You Ask</span>
        </h2>

        <p className="mx-auto max-w-2xl text-base leading-[160%] text-[#4B5563] sm:text-lg">
          The questions that come up most often in first conversations.
        </p>
      </motion.div>

      <div className="grid items-start gap-3.5 sm:gap-4 lg:grid-cols-2">
        {homeFaqItems.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
              className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                isOpen
                  ? 'border-[#0F766E]/55 shadow-[0_14px_34px_rgba(15,118,110,0.10)]'
                  : 'border-[#E4E8E6] shadow-[0_2px_10px_rgba(17,24,39,0.03)] hover:border-[#0F766E]/35 hover:shadow-md'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="flex items-center gap-3 sm:gap-3.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#E3F5EC] text-[#0F766E]'
                    }`}
                  >
                    ?
                  </span>
                  <span className="text-[15px] font-semibold leading-snug text-[#111827] sm:text-base">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  strokeWidth={1.9}
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#0F766E]' : 'text-[#6B7280]'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <div className="border-t border-[#EEF1EF] px-4 pt-3.5 pb-4 text-sm leading-[165%] text-[#4B5563] sm:px-6 sm:pl-[66px] sm:pb-5 sm:text-[15px]">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-8 text-center sm:mt-10">
        <Link
          to="/faq"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#D1DCD6] bg-white px-7 text-sm font-semibold text-[#111827] shadow-sm transition-all duration-200 hover:border-[#0F766E] hover:bg-[#E3F5EC]/60 hover:text-[#0F766E]"
        >
          Read the Full FAQ
          <ArrowUpRight strokeWidth={1.85} className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
