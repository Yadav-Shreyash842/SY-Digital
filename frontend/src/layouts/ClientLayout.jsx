import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  Receipt,
  Search,
  Menu,
  LogOut,
  ChevronLeft,
  Sun,
  Moon,
  X,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../components/ui/Logo'
import Avatar from '../components/ui/Avatar'
import { clientNavLinks } from '../constants/navigation'
import useAuth from '../hooks/useAuth'
import useSEO from '../hooks/useSEO'
import ClientNotificationBell from '../components/client/ClientNotificationBell'

const sections = [
  { title: 'Workspace', items: clientNavLinks.slice(0, 5) },
  { title: 'Account', items: clientNavLinks.slice(5) },
]

const mobileBottomNav = [
  { icon: LayoutDashboard, label: 'Home', to: '/client', end: true },
  { icon: FolderKanban, label: 'Projects', to: '/client/projects' },
  { icon: MessageSquare, label: 'Messages', to: '/client/messages' },
  { icon: Receipt, label: 'Invoices', to: '/client/invoices' },
]

function SidebarContent({ collapsed, mobile, onToggleCollapse, onClose, onLogout }) {
  return (
    <div className="flex h-full flex-col border-r border-border bg-white text-text-primary">
      <div className="flex h-[88px] items-center justify-between border-b border-border px-5">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="rounded-full border border-[#BBE5D0] bg-[#E3F5EC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#15423B]">
              Client
            </span>
          </div>
        )}
        {collapsed && !mobile && (
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#15423B] text-sm font-bold text-white">
            SY
          </div>
        )}
        {mobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-text-secondary transition hover:bg-secondary-card hover:text-text-primary lg:hidden"
          >
            <X strokeWidth={1.75} className="h-5 w-5" />
          </button>
        )}
        {!mobile && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-border text-[#4B5563] hover:bg-[#F3F6F5] hover:text-[#111827] lg:flex"
          >
            <ChevronLeft
              strokeWidth={1.75}
              className={`h-5 w-5 transition-transform ${collapsed ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        {sections.map((section) => (
          <div key={section.title} className="mb-6">
            {(!collapsed || mobile) && (
              <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
                {section.title}
              </p>
            )}
            <div className="space-y-1.5">
              {section.items.map(({ icon: Icon, label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/client'}
                  onClick={() => mobile && onClose?.()}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#15423B] text-white shadow-sm'
                        : 'text-text-secondary hover:bg-[#F3F6F5] hover:text-[#111827]'
                    }`
                  }
                >
                  <Icon strokeWidth={1.75} className="h-5 w-5 shrink-0" />
                  {(!collapsed || mobile) && <span>{label}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-4 py-4 space-y-2">
        <Link
          to="/"
          onClick={() => mobile && onClose?.()}
          className="flex items-center gap-3 rounded-xl border border-border bg-[#F6F7F5] px-4 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-[#EEF2F0] hover:text-[#111827]"
        >
          <LogOut strokeWidth={1.75} className="h-4 w-4 shrink-0" />
          {(!collapsed || mobile) && <span>Back to Site</span>}
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-[#FEE2E2] px-4 py-2.5 text-sm font-medium text-[#B91C1C] transition hover:bg-[#FECACA]"
        >
          <LogOut strokeWidth={1.75} className="h-4 w-4 shrink-0" />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  )
}

export default function ClientLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('sy_client_theme') === 'dark'
    } catch {
      return false
    }
  })
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useSEO({
    title: 'Client Portal',
    path: pathname,
    noindex: true,
  })

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev
      try {
        localStorage.setItem('sy_client_theme', next ? 'dark' : 'light')
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  const userFullName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : 'Client'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div
      className={`client-shell flex min-h-screen bg-primary-bg text-text-primary ${
        darkMode ? 'client-theme-dark' : ''
      }`}
    >
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden transition-all duration-300 lg:block ${
          collapsed ? 'w-[96px]' : 'w-[300px]'
        }`}
      >
        <SidebarContent
          collapsed={collapsed}
          mobile={false}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          onLogout={handleLogout}
        />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="fixed inset-y-0 left-0 z-50 w-[min(85vw,300px)] lg:hidden"
            >
              <SidebarContent
                mobile
                collapsed={false}
                onClose={() => setMobileOpen(false)}
                onLogout={handleLogout}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div
        className={`flex min-w-0 flex-1 flex-col transition-all duration-300 ${
          collapsed ? 'lg:ml-[96px]' : 'lg:ml-[300px]'
        }`}
      >
        <header className="sticky top-0 z-30 border-b border-border bg-white/90 px-3 py-3 shadow-sm backdrop-blur-xl sm:px-6 sm:py-4 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-[#F6F7F5] text-text-primary transition hover:bg-[#EEF2F0] active:scale-95 lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <Menu strokeWidth={1.75} className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Toggle search"
                onClick={() => setMobileSearchOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-[#F6F7F5] text-text-primary transition hover:bg-[#EEF2F0] active:scale-95 md:hidden"
              >
                <Search strokeWidth={1.75} className="h-4 w-4" />
              </button>
              <div className="relative hidden md:block">
                <Search
                  strokeWidth={1.75}
                  className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                />
                <input
                  type="search"
                  placeholder="Search the portal..."
                  className="h-11 w-full max-w-[320px] rounded-input border border-border bg-[#F6F7F5] pl-11 pr-4 text-sm text-text-primary placeholder:text-text-placeholder outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-[#F6F7F5] text-text-secondary transition hover:bg-[#EEF2F0] hover:text-text-primary active:scale-95"
              >
                {darkMode ? (
                  <Sun strokeWidth={1.75} className="h-4 w-4" />
                ) : (
                  <Moon strokeWidth={1.75} className="h-4 w-4" />
                )}
              </button>
              <ClientNotificationBell />
              <div className="flex items-center gap-2.5 rounded-full border border-border bg-[#F6F7F5] px-2 py-1 text-sm text-text-primary sm:gap-3 sm:px-3.5 sm:py-1.5">
                <Avatar name={userFullName} size="sm" className="!h-8 !w-8 sm:!h-9 sm:!w-9" />
                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold text-text-primary">{userFullName}</p>
                  <p className="text-xs text-text-muted">Client</p>
                </div>
              </div>
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="relative mt-3 md:hidden">
              <Search
                strokeWidth={1.75}
                className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
              />
              <input
                type="search"
                autoFocus
                placeholder="Search the portal..."
                className="h-10 w-full rounded-input border border-border bg-[#F6F7F5] pl-10 pr-4 text-sm text-text-primary placeholder:text-text-placeholder outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
          )}
        </header>

        <main className="flex-1 px-3 py-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom navigation bar matching AdminLayout */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card-bg/95 backdrop-blur-xl lg:hidden"
      >
        <div className="grid grid-cols-5 items-center px-1 py-1.5">
          {mobileBottomNav.map(({ icon: Icon, label, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition active:scale-95 ${
                  isActive ? 'font-semibold text-primary' : 'text-text-muted'
                }`
              }
            >
              <Icon strokeWidth={1.85} className="h-5 w-5" />
              <span className="truncate">{label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-text-muted transition active:scale-95"
          >
            <Menu strokeWidth={1.85} className="h-5 w-5" />
            <span>More</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
