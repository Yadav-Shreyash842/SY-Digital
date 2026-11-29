import { lazy, Suspense, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, FolderKanban, Home, Mail, MessageCircle } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BackToTop from '../components/ui/BackToTop'
import { ProjectFormProvider } from '../context/ProjectFormContext'
import { useDisclosure } from '../hooks/useDisclosure'

const ProjectRequestOverlay = lazy(() => import('../components/forms/ProjectRequestOverlay'))
const AiChatWidget = lazy(() => import('../components/ui/AiChatWidget'))

export default function PublicLayout() {
  const { isOpen, open, close } = useDisclosure()
  const [chatOpen, setChatOpen] = useState(false)
  const [chatLoaded, setChatLoaded] = useState(false)

  const handleToggleChat = (next) => {
    setChatLoaded(true)
    setChatOpen((prev) => (typeof next === 'boolean' ? next : !prev))
  }

  return (
    <ProjectFormProvider value={open}>
      <div className="min-h-screen bg-primary-bg pb-20 text-text-primary lg:pb-0">
        <Navbar onOpenProjectForm={open} />
        <main>
          <Outlet />
        </main>
        <Footer />
        {chatLoaded ? (
          <Suspense fallback={null}>
            <AiChatWidget open={chatOpen} onOpenChange={handleToggleChat} />
          </Suspense>
        ) : (
          <button
            type="button"
            onClick={() => handleToggleChat(true)}
            className="fixed bottom-24 right-6 z-[1000] hidden h-14 w-14 items-center justify-center rounded-full bg-[#15423B] text-white shadow-[0_12px_30px_rgba(21,66,59,0.28)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-24 sm:right-8 lg:flex cursor-pointer"
            aria-label="Open SY Digital AI chat"
          >
            <MessageCircle strokeWidth={2} className="h-5 w-5" />
          </button>
        )}
        <BackToTop />
        {isOpen && (
          <Suspense fallback={null}>
            <ProjectRequestOverlay isOpen={isOpen} onClose={close} />
          </Suspense>
        )}

        {/* Mobile Bottom Navigation Bar (Services | Projects | Home | Chat | Contact) */}
        <nav
          aria-label="Mobile quick navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E8E6] bg-white/95 px-1.5 py-1.5 shadow-[0_-8px_28px_rgba(17,24,39,0.06)] backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-5 items-center">
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition active:scale-95 ${
                  isActive ? 'font-semibold text-[#0F766E]' : 'text-[#6B7280]'
                }`
              }
            >
              <Briefcase strokeWidth={1.85} className="h-5 w-5" />
              <span className="truncate">Services</span>
            </NavLink>

            <NavLink
              to="/portfolio"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition active:scale-95 ${
                  isActive ? 'font-semibold text-[#0F766E]' : 'text-[#6B7280]'
                }`
              }
            >
              <FolderKanban strokeWidth={1.85} className="h-5 w-5" />
              <span className="truncate">Projects</span>
            </NavLink>

            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-semibold transition active:scale-95 ${
                  isActive ? 'text-[#0F766E]' : 'text-[#374151]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                      isActive
                        ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-[0_6px_16px_rgba(15,118,110,0.28)]'
                        : 'border-[#BBE5D0] bg-[#E3F5EC] text-[#0F766E]'
                    }`}
                  >
                    <Home strokeWidth={2} className="h-4 w-4" />
                  </span>
                  <span className="leading-none">Home</span>
                </>
              )}
            </NavLink>

            <button
              type="button"
              onClick={() => handleToggleChat()}
              aria-label="Toggle AI Chat"
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition active:scale-95 ${
                chatOpen ? 'font-semibold text-[#0F766E]' : 'text-[#6B7280]'
              }`}
            >
              <MessageCircle strokeWidth={1.85} className="h-5 w-5" />
              <span className="truncate">Chat</span>
            </button>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition active:scale-95 ${
                  isActive ? 'font-semibold text-[#0F766E]' : 'text-[#6B7280]'
                }`
              }
            >
              <Mail strokeWidth={1.85} className="h-5 w-5" />
              <span className="truncate">Contact</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </ProjectFormProvider>
  )
}
