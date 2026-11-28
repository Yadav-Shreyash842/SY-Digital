import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../ui/Logo'
import Button from '../ui/Button'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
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
        className={`fixed top-0 left-0 right-0 z-50 h-16 sm:h-[72px] transition-all duration-300 ${
          scrolled
            ? 'mx-3 mt-2.5 max-w-[calc(100%-24px)] sm:mx-6 sm:mt-3 sm:max-w-[calc(100%-48px)] lg:mx-auto lg:left-0 lg:right-0 lg:max-w-[1360px] bg-white/95 border border-[#E4E8E6] backdrop-blur-xl shadow-[0_8px_30px_rgba(17,24,39,0.08)] rounded-full'
            : 'bg-white/85 border-b border-[#E4E8E6]/80 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-medium transition-colors duration-200 hover:text-[#15423B] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-[#15423B] after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-[#15423B] font-semibold after:w-full'
                      : 'text-[#4B5563] after:w-0 hover:after:w-full'
                  }`
                }
              >
                {link.label}
              </NavLink>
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

          <div className="flex items-center gap-1.5 sm:gap-2.5 lg:hidden">
            <Link
              to="/client"
              className="hidden sm:inline-flex items-center rounded-full border border-[#E4E8E6] bg-white px-3 py-1.5 text-xs font-semibold text-[#4B5563] transition-colors hover:border-[#15423B]/40 hover:text-[#15423B]"
            >
              Portal
            </Link>
            <Link
              to="/login"
              className="hidden min-[350px]:inline-flex items-center rounded-full border border-[#E4E8E6] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#15423B]/40 hover:text-[#15423B]"
            >
              Login
            </Link>
            <button
              type="button"
              onClick={onOpenProjectForm}
              className="inline-flex items-center rounded-full bg-[#15423B] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0F312C] cursor-pointer whitespace-nowrap"
            >
              Let&apos;s Talk
            </button>
            <button
              type="button"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4E8E6] bg-white text-[#111827] cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu strokeWidth={1.75} className="h-4 w-4" />
            </button>
          </div>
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
              <nav className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `text-lg font-medium transition-colors hover:text-[#15423B] ${
                        isActive ? 'text-[#15423B] font-semibold' : 'text-[#4B5563]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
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
