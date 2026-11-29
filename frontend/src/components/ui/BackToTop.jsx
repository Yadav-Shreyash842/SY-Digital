import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-22 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-[#15423B] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[#15423B] hover:text-white active:scale-95 lg:bottom-8 lg:right-8 lg:h-12 lg:w-12"
    >
      <ArrowUp strokeWidth={2} className="h-5 w-5" />
    </button>
  )
}
