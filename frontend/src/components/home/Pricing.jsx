import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'
import Button from '../ui/Button'

const plans = [
  {
    name: 'Starter',
    price: '₹9,999',
    period: ' One-time project',
    description: 'Perfect for startups launching their digital presence.',
    features: ['5 Page Website', 'Basic SEO Setup', 'Mobile Responsive', 'Email Support', 'Monthly Reports'],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '₹19,999',
    period: ' One-time project',
    description: 'For growing businesses ready to scale aggressively.',
    features: ['Custom Web Application', 'Advanced SEO & Analytics', 'UI/UX Design System', 'Priority Support', 'Weekly Strategy Calls', 'Client Dashboard Access'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions for enterprise-level requirements.',
    features: ['Full-Stack Development', 'Dedicated Team', '24/7 Support', 'Custom Integrations', 'SLA Guarantee', 'White-Label Options'],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <SectionContainer id="pricing" className="bg-section-bg/30">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="mb-16 text-center"
        
      >
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[#15423B]">
          Pricing
        </span>
        <h2 className="mb-6 text-2xl font-bold text-[#111827] sm:text-[32px] lg:text-[40px]">
          Plans Built for <span className="text-[#15423B]">Every Stage</span>
        </h2>
        <p className="mx-auto max-w-2xl text-base leading-[160%] text-[#4B5563] sm:text-lg">
          Transparent pricing with no hidden fees. Choose the plan that fits your ambition.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
            className={`relative rounded-[24px] border p-8 transition-all duration-300 ${
              plan.highlighted
                ? 'border-[#143D36] bg-[#143D36] text-white shadow-[0_24px_54px_rgba(20,61,54,0.22)] lg:scale-105'
                : 'border-[#E4E8E6] bg-white text-[#111827] shadow-sm hover:border-[#15423B]/40 hover:shadow-md'
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#111827] px-5 py-1.5 text-xs font-semibold text-white shadow-md">
                Most Popular
              </span>
            )}
            <h3 className={`mb-2 text-xl font-bold ${plan.highlighted ? 'text-white' : 'text-[#111827]'}`}>{plan.name}</h3>
            <p className={`mb-6 text-sm ${plan.highlighted ? 'text-white/75' : 'text-[#4B5563]'}`}>{plan.description}</p>
            <div className="mb-8">
              <span className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{plan.price}</span>
              {plan.period && <span className={plan.highlighted ? 'text-white/70' : 'text-[#6B7280]'}>{plan.period}</span>}
            </div>
            <ul className="mb-8 space-y-4">
              {plan.features.map((feature) => (
                <li key={feature} className={`flex items-center gap-3 text-sm ${plan.highlighted ? 'text-white/90' : 'text-[#4B5563]'}`}>
                  <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.highlighted ? 'bg-white/15' : 'bg-[#E3F5EC]'}`}>
                    <Check strokeWidth={2} className={`h-3 w-3 ${plan.highlighted ? 'text-[#86EFAC]' : 'text-[#15803D]'}`} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              variant={plan.highlighted ? 'secondary' : 'primary'}
              className={`w-full ${plan.highlighted ? '!border-white/20 !bg-white !text-[#111827] hover:!bg-[#E3F5EC]' : ''}`}
            >
              {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
            </Button>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}
