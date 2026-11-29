import useSEO from '../../hooks/useSEO'
import PageHero from '../../components/layout/PageHero'
import SectionContainer from '../../components/ui/SectionContainer'
import FeatureCard from '../../components/cards/FeatureCard'
import StatsCard from '../../components/cards/StatsCard'
import CTA from '../../components/home/CTA'
import { Target, Users, Award, Rocket } from 'lucide-react'

const values = [
  { icon: Target, title: 'Precision', description: 'Every pixel, every line of code, crafted cleanly for real business usability.' },
  { icon: Users, title: 'Partnership', description: 'Direct, transparent communication and milestone tracking inside your Client Portal.' },
  { icon: Award, title: 'Quality', description: 'Fast load speeds, mobile-first layouts, and strong SEO standards on every build.' },
  { icon: Rocket, title: 'Practical Innovation', description: 'Modern stacks like React, Next.js, Node.js, and Cloudflare applied where they create real value.' },
]

export default function AboutPage() {
  useSEO({
    title: 'About Us',
    description: 'Learn about SY Digital — our Surat-based engineering and design team, real client projects, and delivery workflow.',
    path: '/about',
  })

  return (
    <>
      <PageHero
        title="About SY Digital"
        accent="SY Digital"
        subtitle="We are a focused digital engineering & design studio in India building fast, trustworthy web products."
      />
      <SectionContainer className="pt-4 sm:pt-8 md:pt-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-3 text-2xl font-bold sm:mb-6 sm:text-[32px] lg:text-[40px]">Our Story</h2>
            <p className="mb-4 text-base leading-[160%] text-text-secondary">
              Based in Surat, Gujarat, SY Digital was started with a straightforward goal: help businesses launch clean, fast, and reliable websites and web applications without bloated agency layers or hidden costs.
            </p>
            <p className="text-base leading-[160%] text-text-secondary">
              With 1+ year of hands-on production delivery across real platforms like Gujaratmitra and TheUnitySafar, our 10+ member network of developers, UI/UX designers, and growth specialists works directly with founders across India—and remotely worldwide—through transparent milestones and our dedicated Client Portal.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <StatsCard icon={Award} label="Projects Delivered" value="2+" index={0} />
            <StatsCard icon={Users} label="Team Members" value="10+" index={1} />
            <StatsCard icon={Rocket} label="India (Global Remote Available)" value="India" index={2} />
            <StatsCard icon={Target} label="Client Satisfaction" value="100%" index={3} />
          </div>
        </div>
      </SectionContainer>
      <SectionContainer className="bg-section-bg/30 pt-2 sm:pt-0">
        <h2 className="mb-6 text-center text-2xl font-bold sm:mb-12 sm:text-[32px] lg:text-[40px]">Our Values</h2>
        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {values.map((v, i) => <FeatureCard key={v.title} {...v} index={i} />)}
        </div>
      </SectionContainer>
      <CTA />
    </>
  )
}
