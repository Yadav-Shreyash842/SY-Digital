import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from '../ui/Button'
import { cn } from '../../utils/cn'

export default function PricingCard({ name, price, period, description, features = [], highlighted = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeInOut' }}
      className={cn(
        'relative rounded-[28px] border p-8 transition-all duration-400',
        highlighted
          ? 'border-[#15423B] bg-[#143D36] text-white shadow-[0_24px_48px_rgba(20,61,54,0.2)] scale-[1.02] lg:scale-105'
          : 'border-[#E4E8E6] bg-white text-[#111827] shadow-sm',
      )}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#111827] px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h3 className={cn('mb-2 text-xl font-bold', highlighted ? 'text-white' : 'text-[#111827]')}>{name}</h3>
      <p className={cn('mb-6 text-sm', highlighted ? 'text-[#C5DAD4]' : 'text-text-secondary')}>{description}</p>
      <div className="mb-8">
        <span className={cn('text-2xl font-bold sm:text-3xl lg:text-4xl', highlighted ? 'text-white' : 'text-[#111827]')}>{price}</span>
        {period && <span className={highlighted ? 'text-[#C5DAD4]' : 'text-text-muted'}>{period}</span>}
      </div>
      <ul className="mb-8 space-y-4">
        {features.map((feature) => (
          <li key={feature} className={cn('flex items-center gap-3 text-sm', highlighted ? 'text-[#E3EFEA]' : 'text-text-secondary')}>
            <div className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full', highlighted ? 'bg-white/15' : 'bg-[#E3F5EC]')}>
              <Check strokeWidth={2} className={cn('h-3 w-3', highlighted ? 'text-white' : 'text-[#15423B]')} />
            </div>
            {feature}
          </li>
        ))}
      </ul>
      <Button variant={highlighted ? 'secondary' : 'primary'} className={cn('w-full', highlighted && '!bg-white !text-[#143D36] !border-white hover:!bg-[#E3F5EC]')}>
        {price === 'Custom' ? 'Contact Sales' : 'Get Started'}
      </Button>
    </motion.div>
  )
}
