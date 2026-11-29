import useSEO from '../../hooks/useSEO'
import PageHero from '../../components/layout/PageHero'
import SectionContainer from '../../components/ui/SectionContainer'
import Accordion from '../../components/ui/Accordion'
import CTA from '../../components/home/CTA'
import { faqItems } from '../../constants/content'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function FAQPage() {
  useSEO({
    title: 'Frequently Asked Questions',
    description: 'Find answers about SY Digital timelines, pricing, tech stack, revisions, and ongoing support.',
    path: '/faq',
    jsonLd: faqSchema,
  })

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about working with SY Digital."
        breadcrumbs={[{ label: 'FAQ' }]}
      />
      <SectionContainer className="pt-4 sm:pt-8 md:pt-10">
        <div className="mx-auto max-w-3xl">
          <Accordion items={faqItems} />
        </div>
      </SectionContainer>
      <CTA />
    </>
  )
}
