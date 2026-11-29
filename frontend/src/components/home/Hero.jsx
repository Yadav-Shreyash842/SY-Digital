import { Link } from 'react-router-dom'
import { ArrowUpRight, BarChart3 } from 'lucide-react'
import Button from '../ui/Button'
import HeroWebIllustration from './HeroWebIllustration'
import { useOpenProjectForm } from '../../context/ProjectFormContext'

const stats = [
  { value: '250+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15+', label: 'Years Experience' },
]

export default function Hero() {
  const onOpenProjectForm = useOpenProjectForm()
  return (
    <section className="relative flex items-center overflow-hidden bg-white pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E3F5EC]/45 via-transparent to-[#F6F7F5]" />
        <div className="absolute top-12 left-1/4 hidden h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(227,245,236,0.85),transparent_70%)] sm:block" />
        <div className="absolute bottom-12 right-1/4 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(253,236,228,0.85),transparent_70%)] sm:block" />
      </div>

      <div className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E8E6] bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#15423B]">
                Creative Digital Agency • Trusted by 500+ Brands
              </span>
            </div>

            <h1 className="text-[42px] font-extrabold leading-[1.06] tracking-tight text-[#111827] sm:text-[56px] lg:text-[68px]">
              Ideas. Design.{' '}
              <span className="text-[#15423B]">
                Digital Growth.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-[160%] text-[#4B5563] sm:text-lg">
              SY Digital creates modern websites, scalable web applications, and digital experiences
              that help ambitious businesses grow with clarity and speed.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button variant="primary" onClick={onOpenProjectForm} className="w-full sm:w-auto">
                Get Started
                <ArrowUpRight strokeWidth={1.75} className="h-5 w-5" />
              </Button>
              <Link to="/portfolio">
                <Button variant="secondary" className="w-full sm:w-auto">Our Work</Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="inline-flex items-center gap-3 rounded-full border border-[#E4E8E6] bg-white px-4 py-2.5 shadow-sm"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F5EC]">
                    <BarChart3 strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
                  </div>
                  <div>
                    <span className="text-base font-bold text-[#111827]">{stat.value}</span>
                    <span className="ml-1.5 text-xs text-[#6B7280]">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-4 lg:mt-0">
            <HeroWebIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}
