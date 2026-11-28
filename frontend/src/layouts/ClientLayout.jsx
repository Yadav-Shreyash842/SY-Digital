import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Search,
  Menu,
  LogOut,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../components/ui/Logo'
import Avatar from '../components/ui/Avatar'
import { clientNavLinks } from '../constants/navigation'
import useAuth from '../hooks/useAuth'
import ClientNotificationBell from '../components/client/ClientNotificationBell'

const sections = [
  { title: 'Workspace', items: clientNavLinks.slice(0, 5) },
  { title: 'Account', items: clientNavLinks.slice(5) },
]

function SidebarContent({ onClose, onLogout }) {
  return (
    <div className="flex h-full flex-col border-r border-border bg-white text-text-primary">
      <div className="flex h-[88px] items-center justify-between border-b border-border px-6">
        <Logo />
        <span className="rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#15423B]">
          Client
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        {sections.map((section) => (
          <div key={section.title} className="mb-6">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">{section.title}</p>
            <div className="space-y-1.5">
              {section.items.map(({ icon: Icon, label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/client'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#15423B] text-white shadow-sm'
                        : 'text-text-secondary hover:bg-[#F3F6F5] hover:text-[#111827]'
                    }`
                  }
                >
                  <Icon strokeWidth={1.75} className="h-5 w-5" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-4 py-5 space-y-2">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center gap-3 rounded-xl border border-border bg-[#F6F7F5] px-4 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-[#EEF2F0] hover:text-[#111827]"
        >
          <LogOut strokeWidth={1.75} className="h-4 w-4" />
          <span>Back to Site</span>
        </Link>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl bg-[#FEE2E2] px-4 py-2.5 text-sm font-medium text-[#B91C1C] transition hover:bg-[#FECACA] cursor-pointer"
        >
          <LogOut strokeWidth={1.75} className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default function ClientLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const userFullName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : 'Client'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-primary-bg text-text-primary">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[300px] lg:block">
        <SidebarContent onLogout={handleLogout} />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="fixed inset-y-0 left-0 z-50 w-[300px] lg:hidden"
            >
              <SidebarContent onClose={() => setMobileOpen(false)} onLogout={handleLogout} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-h-screen flex-col lg:ml-[300px]">
        <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur-xl px-4 py-4 shadow-sm sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-[#F6F7F5] text-text-primary transition hover:bg-[#EEF2F0] lg:hidden cursor-pointer"
                onClick={() => setMobileOpen(true)}
              >
                <Menu strokeWidth={1.75} className="h-5 w-5" />
              </button>
              <div className="relative hidden md:block">
                <Search strokeWidth={1.75} className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="search"
                  placeholder="Search the portal..."
                  className="h-11 w-full max-w-[320px] rounded-input border border-border bg-[#F6F7F5] pl-11 pr-4 text-sm text-text-primary placeholder:text-text-placeholder outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ClientNotificationBell />
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-full border border-border bg-[#F6F7F5] px-3 py-1.5 text-sm text-text-primary transition hover:bg-[#EEF2F0]"
              >
                <Avatar name={userFullName} size="sm" className="!h-9 !w-9" />
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-text-primary">{userFullName}</p>
                  <p className="text-xs text-text-muted">Client</p>
                </div>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
