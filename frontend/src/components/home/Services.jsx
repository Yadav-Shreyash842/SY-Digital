import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Code2, Palette, Megaphone, ArrowUpRight } from 'lucide-react'
import SectionContainer from '../ui/SectionContainer'
import serviceService from '../../services/service.service'

const fallbackServices = [
  {
    icon: Code2,
    title: 'Web Development',
    slug: 'web-development',
    description: 'Scalable, performant web applications built with cutting-edge technologies and best practices.',
    tags: ['React', 'Node.js', 'Next.js'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    description: 'Beautiful, intuitive interfaces that delight users and drive conversions across every touchpoint.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'Data-driven strategies that amplify your brand and accelerate growth across all channels.',
    tags: ['SEO', 'Analytics', 'Campaigns'],
  },
]

const categoryIcons = {
  'web development': Code2,
  'ui/ux design': Palette,
  'digital marketing': Megaphone,
  web: Code2,
  design: Palette,
  marketing: Megaphone,
}

const categoryIcon = (category) => {
  const key = String(category || '').toLowerCase()
  return categoryIcons[key] || Code2
}

export default function Services() {
  const [services, setServices] = useState(fallbackServices)

  useEffect(() => {
    let active = true
    serviceService.featured()
      .then((res) => {
        if (!active) return
        const list = res?.data || []
        if (list.length) {
          setServices(
            list.map((s) => ({
              icon: categoryIcon(s.category),
              title: s.title,
              slug: s.slug,
              description: s.shortDescription || s.description || '',
              tags: Array.isArray(s.technologies) ? s.technologies.slice(0, 3) : [],
            }))
          )
        }
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  return (
    <SectionContainer id="services">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="mb-8 text-center sm:mb-16"
      >
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-[#15423B] sm:mb-4 sm:text-sm">
          Our Services
        </span>
        <h2 className="mb-3 text-2xl font-bold sm:mb-6 sm:text-[32px] lg:text-[40px]">
          Everything You Need to{' '}
          <span className="text-gradient">Scale Your Brand</span>
        </h2>
        <p className="mx-auto max-w-2xl text-sm leading-[160%] text-text-secondary sm:text-lg">
          End-to-end digital solutions crafted with precision, delivered with excellence.
        </p>
      </motion.div>

      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {services.map((service, i) => {
          const iconColors = [
            'bg-[#E3F5EC] text-[#15803D]',
            'bg-[#FDECE4] text-[#EA580C]',
            'bg-[#F3ECFE] text-[#7E22CE]',
            'bg-[#E6F1FE] text-[#2563EB]',
          ]
          return (
            <motion.div
              key={service._id || service.slug || `${service.title}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
              className="group cursor-pointer rounded-2xl border border-[#E4E8E6] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#15423B]/35 hover:shadow-[0_18px_40px_rgba(21,66,59,0.08)] sm:rounded-[24px] sm:p-8"
            >
              <Link to={`/services/${service.slug}`} className="block">
                <div className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl ${iconColors[i % iconColors.length]}`}>
                  <service.icon strokeWidth={1.75} className="h-5 w-5 sm:h-7 sm:w-7" />
                </div>
                <h3 className="mb-1.5 text-lg font-bold text-[#111827] sm:mb-3 sm:text-xl">{service.title}</h3>
                <p className="mb-4 text-sm leading-[155%] text-[#4B5563] sm:mb-6 sm:text-base sm:leading-[160%]">{service.description}</p>
                {service.tags.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3 py-1 text-xs font-medium text-[#4B5563]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#15423B] transition-all duration-300 group-hover:gap-3">
                  Learn more
                  <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </SectionContainer>
  )
}
