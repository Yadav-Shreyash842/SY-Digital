import { lazy, Suspense } from 'react'
import useSEO, { buildOrganizationSchema, buildWebsiteSchema } from '../hooks/useSEO'
import Hero from '../components/home/Hero'
import TrustedCompanies from '../components/home/TrustedCompanies'
import Services from '../components/home/Services'
import Portfolio from '../components/home/Portfolio'

const DeliveryProcess = lazy(() => import('../components/home/DeliveryProcess'))
const Statistics = lazy(() => import('../components/home/Statistics'))
const Testimonials = lazy(() => import('../components/home/Testimonials'))
const Pricing = lazy(() => import('../components/home/Pricing'))
const HomeFAQ = lazy(() => import('../components/home/HomeFAQ'))
const CTA = lazy(() => import('../components/home/CTA'))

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
      <Suspense fallback={null}>
        <DeliveryProcess />
        <Statistics />
        <Testimonials />
        <Pricing />
        <HomeFAQ />
        <CTA />
      </Suspense>
    </>
  )
}
