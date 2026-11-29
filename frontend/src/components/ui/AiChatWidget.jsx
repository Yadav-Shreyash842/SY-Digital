import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sendChatMessage } from '../../services/aiChat.service'
import { useOpenProjectForm } from '../../context/ProjectFormContext'

const suggestedQuestions = [
  'What services does SY Digital offer?',
  'Tell me about your pricing',
  'Show me your portfolio',
  'How do I get started?',
  'Book a meeting',
]

export default function AiChatWidget({ open: controlledOpen, onOpenChange }) {
  const onOpenProjectForm = useOpenProjectForm()
  const [internalOpen, setInternalOpen] = useState(false)
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen
  const setIsOpen = (next) => {
    const resolved = typeof next === 'function' ? next(isOpen) : next
    if (!isControlled) setInternalOpen(resolved)
    onOpenChange?.(resolved)
  }
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm SY Digital AI. How can I help you scale your business today?" },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [isOpen, messages, loading])

  const handleSend = async (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return

    setMessages((prev) => [...prev, { role: 'user', content: msg }])
    setInput('')
    setLoading(true)

    try {
      const chatHistory = [...messages, { role: 'user', content: msg }]
      const reply = await sendChatMessage(chatHistory)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting. Please try again." }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const renderMessage = (msg, i) => {
    if (msg.role === 'user') {
      return (
        <div
          key={i}
          className="self-end max-w-[85%] rounded-2xl rounded-br-sm bg-[#15423B] px-4 py-3 text-sm leading-relaxed text-white shadow-sm"
        >
          {msg.content}
        </div>
      )
    }

    const hasActionableContent = msg.content.toLowerCase().includes('start your project') ||
      msg.content.toLowerCase().includes('book a meeting') ||
      msg.content.toLowerCase().includes('view portfolio') ||
      msg.content.toLowerCase().includes('view pricing')

    return (
      <div key={i} className="self-start max-w-[85%]">
        <div className="rounded-2xl rounded-bl-sm bg-[#F1F4F2] px-4 py-3 text-sm leading-relaxed text-[#111827] border border-[#E4E8E6]">
          {msg.content}
        </div>
        {(hasActionableContent || msg.content.includes('pricing') || msg.content.includes('portfolio') || msg.content.includes('project') || msg.content.includes('meeting') || msg.content.includes('book')) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {msg.content.toLowerCase().includes('project') && (
              <button
                type="button"
                onClick={onOpenProjectForm}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#15423B] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0F312C]"
              >
                Start Your Project
              </button>
            )}
            {msg.content.toLowerCase().includes('meeting') && (
              <Link
                to="/schedule-meeting"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7DDD9] bg-white px-4 py-1.5 text-xs font-semibold text-[#111827] transition-all hover:bg-[#F3F6F5]"
              >
                Book a Meeting
              </Link>
            )}
            {msg.content.toLowerCase().includes('portfolio') && (
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7DDD9] bg-white px-4 py-1.5 text-xs font-semibold text-[#111827] transition-all hover:bg-[#F3F6F5]"
              >
                View Portfolio
              </Link>
            )}
            {msg.content.toLowerCase().includes('pricing') && (
              <Link
                to="/pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7DDD9] bg-white px-4 py-1.5 text-xs font-semibold text-[#111827] transition-all hover:bg-[#F3F6F5]"
              >
                View Pricing
              </Link>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-[1000] hidden h-14 w-14 items-center justify-center rounded-full bg-[#15423B] text-white shadow-[0_12px_30px_rgba(21,66,59,0.28)] sm:bottom-24 sm:right-8 lg:flex cursor-pointer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open SY Digital AI chat"
      >
        {isOpen ? <X strokeWidth={2} className="h-5 w-5" /> : <MessageCircle strokeWidth={2} className="h-5 w-5" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-22 right-3 z-[1000] flex w-[380px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-[22px] border border-[#E4E8E6] bg-white shadow-[0_24px_60px_rgba(17,24,39,0.16)] sm:right-6 lg:bottom-40 lg:right-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#15423B] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <Bot strokeWidth={2} className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold">SY Digital AI</p>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                    <span className="text-[11px] text-white/80">Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Close chat"
              >
                <X strokeWidth={1.75} className="h-4 w-4" />
              </button>
            </div>

            <div className="flex h-[360px] flex-col gap-3.5 overflow-y-auto bg-white p-4">
              {messages.map((msg, i) => renderMessage(msg, i))}

              {loading && (
                <div className="self-start max-w-[85%] rounded-2xl rounded-bl-sm border border-[#E4E8E6] bg-[#F1F4F2] px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-[#15423B]" />
                </div>
              )}

              <div ref={messagesEndRef} />

              {messages.length === 1 && !loading && (
                <div className="mt-2 flex flex-col gap-2">
                  <p className="text-[11px] font-medium text-text-muted">Suggested Questions</p>
                  {suggestedQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="flex items-center gap-3 rounded-xl border border-[#E4E8E6] bg-[#F8FAF9] px-3.5 py-2.5 text-left text-[13px] font-medium text-[#111827] transition-all duration-200 hover:border-[#15423B]/40 hover:bg-[#E3F5EC]/60 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5 border-t border-[#E4E8E6] bg-[#F8FAF9] px-4 py-3.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                disabled={loading}
                className="flex-1 bg-transparent text-sm text-[#111827] outline-none placeholder:text-[#9CA3AF] disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#15423B] text-white transition-all duration-200 hover:bg-[#0F312C] disabled:opacity-50 cursor-pointer"
              >
                <Send strokeWidth={1.75} className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
