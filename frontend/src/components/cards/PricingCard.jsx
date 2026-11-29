import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import { cn } from '../../utils/cn'
import { useOpenProjectForm } from '../../context/ProjectFormContext'

export default function PricingCard({ name, price, period, description, features = [], highlighted = false, index = 0 }) {
  const onOpenProjectForm = useOpenProjectForm()
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeInOut' }}
      className={cn(
        'relative rounded-2xl border p-5 transition-all duration-400 sm:rounded-[28px] sm:p-8',
        highlighted
          ? 'border-[#A7DFC6] bg-gradient-to-br from-[#E7F5EE] via-[#F2F8F4] to-[#FFFFFF] text-[#111827] shadow-[0_18px_36px_rgba(15,118,110,0.1)] lg:scale-[1.03]'
          : 'border-[#E4E8E6] bg-white text-[#111827] shadow-sm',
      )}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#A7DFC6] bg-[#E3F5EC] px-3.5 py-0.5 text-xs font-semibold text-[#0F766E] shadow-sm sm:px-4 sm:py-1">
          Most Popular
        </span>
      )}
      <h3 className="mb-1.5 text-lg font-bold text-[#111827] sm:mb-2 sm:text-xl">{name}</h3>
      <p className="mb-4 text-xs text-text-secondary sm:mb-6 sm:text-sm">{description}</p>
      <div className="mb-5 sm:mb-8">
        <span className="text-2xl font-bold text-[#111827] sm:text-3xl lg:text-4xl">{price}</span>
        {period && <span className="text-sm text-text-muted">{period}</span>}
      </div>
      <ul className="mb-5 space-y-2.5 sm:mb-8 sm:space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2.5 text-xs text-text-secondary sm:gap-3 sm:text-sm">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E3F5EC]">
              <Check strokeWidth={2} className="h-3 w-3 text-[#0F766E]" />
            </div>
            {feature}
          </li>
        ))}
      </ul>
      {price === 'Custom' ? (
        <Link to="/contact" className="block">
          <Button variant={highlighted ? 'primary' : 'outline'} className="w-full">
            Contact Us
          </Button>
        </Link>
      ) : (
        <Button variant={highlighted ? 'primary' : 'outline'} className="w-full" onClick={onOpenProjectForm}>
          Get Started
        </Button>
      )}
    </motion.div>
  )
}
