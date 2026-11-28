import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../ui/Logo'
import Button from '../ui/Button'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#statistics' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Navbar({ onOpenProjectForm }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
          scrolled
            ? 'mx-4 mt-3 max-w-[calc(100%-32px)] sm:mx-6 sm:max-w-[calc(100%-48px)] lg:mx-auto lg:left-0 lg:right-0 lg:max-w-[1360px] bg-white/90 border border-[#E4E8E6] backdrop-blur-xl shadow-[0_8px_30px_rgba(17,24,39,0.08)] rounded-full'
            : 'bg-white/75 border-b border-[#E4E8E6]/70 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium text-[#4B5563] transition-colors duration-200 hover:text-[#15423B] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#15423B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to="/login"
              className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
            >
              Login
            </Link>
            <Link
              to="/client"
              className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
            >
              Client Portal
            </Link>
            <Button variant="nav" size="sm" onClick={onOpenProjectForm}>
              Let&apos;s Talk →
            </Button>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E8E6] bg-white text-[#111827] lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu strokeWidth={1.75} className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="fixed right-0 top-0 z-50 flex h-full w-[min(320px,85vw)] flex-col border-l border-[#E4E8E6] bg-white p-6 text-[#111827] shadow-2xl lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E8E6] bg-[#F6F7F5] text-[#111827]"
                  aria-label="Close menu"
                >
                  <X strokeWidth={1.75} className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg font-medium text-[#4B5563] transition-colors hover:text-[#15423B]"
                  >
                    {link.label}
                  </a>
                ))}
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-[#4B5563] transition-colors hover:text-[#15423B]"
                >
                  Login
                </Link>
                <Link
                  to="/client"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-[#4B5563] transition-colors hover:text-[#15423B]"
                >
                  Client Portal
                </Link>
              </nav>
              <div className="mt-auto pt-8">
                <Button variant="primary" className="w-full" onClick={() => { onOpenProjectForm(); setMobileOpen(false) }}>
                  Get Started
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
