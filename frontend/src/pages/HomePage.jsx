import useSEO, { buildOrganizationSchema, buildWebsiteSchema } from '../hooks/useSEO'
import Hero from '../components/home/Hero'
import TrustedCompanies from '../components/home/TrustedCompanies'
import Services from '../components/home/Services'
import Portfolio from '../components/home/Portfolio'
import DeliveryProcess from '../components/home/DeliveryProcess'
import Statistics from '../components/home/Statistics'
import Testimonials from '../components/home/Testimonials'
import Pricing from '../components/home/Pricing'
import HomeFAQ from '../components/home/HomeFAQ'
import CTA from '../components/home/CTA'

const homeSchemas = [buildOrganizationSchema(), buildWebsiteSchema()]

export default function HomePage() {
  useSEO({
    path: '/',
    jsonLd: homeSchemas,
  })

  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Services />
      <Portfolio />
      <DeliveryProcess />
      <Statistics />
      <Testimonials />
      <Pricing />
      <HomeFAQ />
      <CTA />
    </>
  )
}
