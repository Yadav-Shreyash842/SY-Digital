import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  TrendingUp,
  Users,
  BarChart3,
  Zap,
  Globe,
  Layers,
} from 'lucide-react'
import Button from '../ui/Button'
import { useOpenProjectForm } from '../../context/ProjectFormContext'

const floatingIcons = [
  { icon: Zap, posClass: '-top-5 -right-4', delay: 0 },
  { icon: Globe, posClass: 'top-1/2 -left-5 -translate-y-1/2', delay: 0.2 },
  { icon: Layers, posClass: '-bottom-5 right-8', delay: 0.4 },
]

const stats = [
  { value: '250+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15+', label: 'Years Experience' },
]

export default function Hero() {
  const onOpenProjectForm = useOpenProjectForm()
  return (
    <section className="relative flex items-center overflow-hidden bg-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E3F5EC]/45 via-transparent to-[#F6F7F5]" />
        <div className="absolute top-12 left-1/4 h-96 w-96 rounded-full bg-[#E3F5EC]/60 blur-[110px]" />
        <div className="absolute bottom-12 right-1/4 h-80 w-80 rounded-full bg-[#FDECE4]/60 blur-[100px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="space-y-8"
          >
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
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-3 rounded-full border border-[#E4E8E6] bg-white px-4 py-2.5 shadow-sm"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F5EC]">
                    <BarChart3 strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
                  </div>
                  <div>
                    <span className="text-base font-bold text-[#111827]">{stat.value}</span>
                    <span className="ml-1.5 text-xs text-[#6B7280]">{stat.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeInOut' }}
            className="relative hidden lg:block"
          >
            {floatingIcons.map(({ icon: Icon, posClass, delay }, i) => (
              <motion.div
                key={i}
                className={`absolute z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E4E8E6] bg-white shadow-[0_12px_28px_rgba(17,24,39,0.10)] ${posClass}`}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Icon strokeWidth={1.75} className="h-5 w-5 text-[#15423B]" />
              </motion.div>
            ))}

            <div className="relative rounded-[28px] border border-[#E4E8E6] bg-white p-6 shadow-[0_24px_64px_rgba(21,66,59,0.12)]">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Dashboard Overview</p>
                  <p className="text-xl font-bold text-[#111827]">Growth &amp; Revenue</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F5EC]">
                  <BarChart3 strokeWidth={1.75} className="h-5 w-5 text-[#15423B]" />
                </div>
              </div>

              <div className="mb-6 grid grid-cols-2 gap-4">
                <div className="rounded-[20px] border border-[#E4E8E6] bg-[#F8FAF9] p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E3F5EC]">
                      <TrendingUp strokeWidth={1.75} className="h-3.5 w-3.5 text-[#15803D]" />
                    </div>
                    <span className="text-xs font-medium text-[#6B7280]">Revenue</span>
                  </div>
                  <p className="text-2xl font-bold text-[#111827]">₹4,85,000</p>
                  <p className="text-xs font-semibold text-[#15803D]">+18.5% this month</p>
                </div>
                <div className="rounded-[20px] border border-[#E4E8E6] bg-[#F8FAF9] p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FDECE4]">
                      <Users strokeWidth={1.75} className="h-3.5 w-3.5 text-[#EA580C]" />
                    </div>
                    <span className="text-xs font-medium text-[#6B7280]">Clients</span>
                  </div>
                  <p className="text-2xl font-bold text-[#111827]">1,429</p>
                  <p className="text-xs font-semibold text-[#EA580C]">+8.2% this month</p>
                </div>
              </div>

              <div className="rounded-[20px] border border-[#E4E8E6] bg-[#F8FAF9] p-4">
                <div className="flex h-32 items-end gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                    <motion.div
                      key={i}
                      className={`flex-1 rounded-t-md ${i % 2 === 0 ? 'bg-[#15423B]' : 'bg-[#2C7A6B]'}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: 0.5 + i * 0.05, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
