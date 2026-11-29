import useSEO from '../../hooks/useSEO'
import PageHero from '../../components/layout/PageHero'
import SectionContainer from '../../components/ui/SectionContainer'
import PricingCard from '../../components/cards/PricingCard'
import CTA from '../../components/home/CTA'
import { pricingPlans } from '../../constants/content'

export default function PricingPage() {
  useSEO({
    title: 'Pricing Plans',
    description: 'Transparent pricing plans for custom websites, full-stack web apps, and enterprise digital platforms by SY Digital.',
    path: '/pricing',
  })

  return (
    <>
      <PageHero
        title="Pricing Plans"
        subtitle="Transparent pricing with no hidden fees. Choose the plan that fits your ambition."
        breadcrumbs={[{ label: 'Pricing' }]}
      />
      <SectionContainer className="pt-4 sm:pt-8 md:pt-10">
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {pricingPlans.map((plan, i) => <PricingCard key={plan.name} {...plan} index={i} />)}
        </div>
      </SectionContainer>
      <CTA />
    </>
  )
}
