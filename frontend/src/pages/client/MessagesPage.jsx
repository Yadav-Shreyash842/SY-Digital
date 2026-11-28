import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  MessageSquare,
  Sparkles,
  Send,
  Search,
  Loader2,
  PenSquare,
  X,
  CheckCheck,
  ArrowLeft,
} from 'lucide-react'
import useAuth from '../../hooks/useAuth'
import useSocket from '../../hooks/useSocket'
import Avatar from '../../components/ui/Avatar'
import clientService from '../../services/client.service'
import { serviceService } from '../../services/service.service'
import toast from 'react-hot-toast'

function timeAgo(dateStr) {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'now'
  if (mins < 60) return `${mins}m`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h`
  const days = Math.floor(hrs / 24)
  return `${days}d`
}

function formatFullDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function sortByCreatedAt(arr) {
  return [...arr].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
}

function mergeMessages(existing, incoming) {
  const map = new Map()
  existing.forEach(m => map.set(m._id, m))
  incoming.forEach(m => map.set(m._id, m))
  return sortByCreatedAt(Array.from(map.values()))
}

function buildMessageFeed(msg) {
  if (!msg) return []
  const feed = []

  feed.push({
    id: msg._id + '_orig',
    text: msg.message,
    time: msg.createdAt,
    sender: 'client',
    senderName: msg.name,
  })

  const replies = (msg.clientReplies || []).map((r, i) => ({
    id: msg._id + '_reply_' + i + (r._id || ''),
    text: r.text,
    time: r.createdAt || msg.createdAt,
    sender: 'client',
    senderName: msg.name,
  }))

  replies.forEach(r => feed.push(r))

  const adminReplies = (msg.adminReplies || []).map((r, i) => ({
    id: msg._id + '_admin_' + i + (r._id || ''),
    text: r.text,
    time: r.createdAt || msg.repliedAt || msg.updatedAt || msg.createdAt,
    sender: 'admin',
    senderName: 'Team',
  }))

  if (adminReplies.length > 0) {
    adminReplies.forEach(r => feed.push(r))
  } else if (msg.adminReply) {
    feed.push({
      id: msg._id + '_admin',
      text: msg.adminReply,
      time: msg.repliedAt || msg.updatedAt || msg.createdAt,
      sender: 'admin',
      senderName: 'Team',
    })
  }

  feed.sort((a, b) => new Date(a.time) - new Date(b.time))

  return feed.map((item, i) => {
    const prev = feed[i - 1]
    const next = feed[i + 1]
    return {
      ...item,
      isFirst: !prev || prev.sender !== item.sender,
      isLast: !next || next.sender !== item.sender,
    }
  })
}

export default function MessagesPage() {
  const { user } = useAuth()
  const { connect, connected, connecting } = useSocket()
  const chatEndRef = useRef(null)
  const fullName = user ? `${user.firstName} ${user.lastName}` : ''

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [replyText, setReplyText] = useState('')
  const [sending, setSending] = useState(false)
  const [mobileShowChat, setMobileShowChat] = useState(false)

  const [showCompose, setShowCompose] = useState(false)
  const [composeSubject, setComposeSubject] = useState('')
  const [composeMessage, setComposeMessage] = useState('')
  const [composeService, setComposeService] = useState('')
  const [composeSending, setComposeSending] = useState(false)
  const [serviceOptions, setServiceOptions] = useState([])

  const fetchClientMessages = useCallback(async () => {
    const res = await clientService.messages()
    const data = res?.data || []
    setMessages(sortByCreatedAt(data))
  }, [])

  useEffect(() => {
    const fetchAll = async () => {
      try {
        await fetchClientMessages()
        const svcRes = await serviceService.list({ status: 'published' })
        const svcs = svcRes?.data?.services || svcRes?.data || []
        setServiceOptions(svcs.map((s) => ({ value: s._id, label: s.title })))
      } catch {
        toast.error('Failed to load messages')
      } finally {
        setLoading(false)
      }
    }

    if (user) fetchAll()
  }, [user, fetchClientMessages])

  useEffect(() => {
    const socket = connect()
    if (!socket) return
    const handleUpdate = (data) => {
      if (data?.message) {
        setMessages(prev => mergeMessages(prev, [data.message]))
      } else {
        fetchClientMessages()
      }
    }
    socket.on('messageReplied', handleUpdate)
    socket.on('messageStatusUpdated', handleUpdate)
    return () => { socket.off('messageReplied', handleUpdate); socket.off('messageStatusUpdated', handleUpdate) }
  }, [connect, fetchClientMessages])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, selectedId])

  const handleSendCompose = async () => {
    if (!composeSubject.trim() || !composeMessage.trim()) return
    setComposeSending(true)
    try {
      await clientService.sendMessage({
        subject: composeSubject.trim(),
        message: composeMessage.trim(),
        service: composeService || undefined,
      })
      toast.success('Message sent successfully')
      setShowCompose(false)
      setComposeSubject('')
      setComposeMessage('')
      setComposeService('')
      await fetchClientMessages()
    } catch {
      toast.error('Failed to send message')
    } finally {
      setComposeSending(false)
    }
  }

  const filtered = useMemo(
    () =>
      messages.filter(
        (m) =>
          m.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.name?.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [messages, searchTerm]
  )

  const selected = messages.find((m) => m._id === selectedId)
  const unreadCount = messages.filter((m) => m.status === 'unread').length

  const handleSendReply = async () => {
    if (!selected || !replyText.trim()) return
    setSending(true)
    const sentText = replyText.trim()
    setReplyText('')
    try {
      const res = await clientService.replyToMessage(selected._id, sentText)
      toast.success('Reply sent successfully')
      if (res?.data) {
        setMessages(prev => mergeMessages(prev, [res.data]))
      }
    } catch {
      toast.error('Failed to send reply')
    } finally {
      setSending(false)
    }
  }

  const handleSelect = (msg) => {
    setSelectedId(msg._id)
    setMobileShowChat(true)
  }

  const handleBack = () => {
    setMobileShowChat(false)
    setSelectedId(null)
  }

  const messageFeed = useMemo(() => buildMessageFeed(selected), [selected])

  const renderChatBubble = (item, company, budget) => {
    const isClient = item.sender === 'client'
    const justify = isClient ? 'justify-end' : 'justify-start'
    const bubbleColor = isClient
      ? 'border-[#BBE5D0] bg-[#E3F5EC]'
      : 'border-[#E4E8E6] bg-[#F6F7F5]'
    const bubbleRounded = item.isFirst && item.isLast
      ? 'rounded-2xl'
      : item.isFirst
        ? 'rounded-t-2xl rounded-b-md'
        : item.isLast
          ? 'rounded-b-2xl rounded-t-md'
          : 'rounded-md'
    const cornerSide = isClient ? 'rounded-tr-sm' : 'rounded-tl-sm'

    const firstCorner = item.isFirst ? cornerSide : ''
    const roundedClass = bubbleRounded + (firstCorner ? ` ${firstCorner}` : '')
    const hasMetaTags = Boolean(company) || Number(budget) > 0

    return (
      <div key={item.id} className={`flex min-w-0 ${justify}`}>
        <div className="max-w-[85%] min-w-0 sm:max-w-[75%]">
          {item.isFirst && (
            <div className={`flex items-center gap-1.5 ${isClient ? 'justify-end' : 'justify-start'} mb-1`}>
              {!isClient && <Avatar name={item.senderName} size="sm" />}
              <span className={`truncate text-xs font-medium ${isClient ? 'text-[#0F766E]' : 'text-[#4B5563]'}`}>
                {isClient ? 'You' : item.senderName}
              </span>
              {isClient && <CheckCheck className="h-3 w-3 shrink-0 text-[#0F766E]" />}
            </div>
          )}
          <div className={`${roundedClass} border ${bubbleColor} px-3.5 py-2.5 sm:px-4`}>
            <p className="text-sm leading-6 text-[#111827] whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{item.text}</p>
          </div>
          {item.isLast && hasMetaTags && isClient && item.id === `${selected._id}_orig` && (
            <div className="mt-2 flex flex-wrap justify-end gap-2">
              {Boolean(company) && (
                <span className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3 py-1 text-xs text-[#6B7280]">{company}</span>
              )}
              {Number(budget) > 0 && (
                <span className="rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3 py-1 text-xs text-[#6B7280]">INR {Number(budget).toLocaleString()}</span>
              )}
            </div>
          )}
          {item.isLast && (
            <div className={`flex ${isClient ? 'justify-end' : 'justify-start'} mt-0.5`}>
              <span className="text-[10px] text-text-muted">{formatFullDate(item.time)}</span>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-8"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F5EC] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] sm:px-4 sm:py-2">
              <Sparkles className="h-3.5 w-3.5 text-[#0F766E] sm:h-4 sm:w-4" strokeWidth={1.75} />
              Messages
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#111827] sm:mt-4 sm:text-3xl lg:text-4xl">
              Your conversations
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#4B5563] sm:mt-3 sm:text-base sm:leading-7">
              Stay connected with the team. Reply to messages, track updates, and keep every conversation in one place.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {unreadCount > 0 && (
              <span className="inline-flex items-center gap-2 rounded-full border border-warning/20 bg-warning/10 px-3.5 py-1.5 text-xs font-semibold text-warning sm:px-4 sm:py-2 sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-warning animate-pulse" />
                {unreadCount} pending
              </span>
            )}
            <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm ${
              connected
                ? 'border-success/20 bg-success/10 text-success'
                : connecting
                  ? 'border-warning/20 bg-warning/10 text-warning'
                  : 'border-danger/20 bg-danger/10 text-danger'
            }`}>
              <span className={`h-2 w-2 rounded-full ${connected ? 'bg-success' : connecting ? 'bg-warning animate-pulse' : 'bg-danger'}`} />
              {connected ? 'Live' : connecting ? 'Connecting...' : 'Offline'}
            </span>
          </div>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="overflow-hidden rounded-[24px] border border-[#E4E8E6] bg-white shadow-sm"
      >
        <div className="flex h-[calc(100dvh-215px)] min-h-[420px] min-w-0 md:h-[calc(100vh-240px)] md:min-h-[500px]">
          {/* Left Panel - Conversation List */}
          <div className={`min-w-0 w-full flex-shrink-0 border-r border-[#E4E8E6] md:w-[360px] ${mobileShowChat ? 'hidden md:flex' : 'flex'} flex-col`}>
            <div className="border-b border-[#E4E8E6] p-3.5 sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#111827]">
                  <MessageSquare strokeWidth={1.75} className="h-5 w-5 text-[#0F766E]" />
                  <h2 className="text-sm font-semibold">Inbox</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompose(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F766E]"
                >
                  <PenSquare strokeWidth={1.75} className="h-3.5 w-3.5" />
                  New
                </button>
              </div>
              <div className="relative">
                <Search strokeWidth={1.75} className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="search"
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-11 w-full rounded-input border border-[#E4E8E6] bg-[#F6F7F5] pl-11 pr-4 text-sm text-[#111827] placeholder:text-text-muted outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                  <MessageSquare strokeWidth={1.5} className="h-10 w-10 text-[#9CA3AF]" />
                  <p className="mt-3 text-sm text-text-muted">No messages found</p>
                </div>
              ) : (
                filtered.map((msg) => (
                  <button
                    key={msg._id}
                    type="button"
                    onClick={() => handleSelect(msg)}
                    className={`flex w-full items-start gap-3 border-b border-[#E4E8E6] px-4 py-3.5 text-left transition hover:bg-[#F6F7F5] sm:py-4 ${
                      selectedId === msg._id ? 'bg-[#E3F5EC]/60 border-l-2 border-l-[#0F766E]' : ''
                    }`}
                  >
                    <Avatar name={fullName || user?.email} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`truncate text-sm ${msg.status === 'unread' ? 'font-bold text-[#111827]' : 'font-medium text-[#374151]'}`}>
                          {msg.subject || 'No subject'}
                        </p>
                        <span className="shrink-0 text-xs text-text-muted">{timeAgo(msg.createdAt)}</span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-text-muted">{msg.service?.title || 'General'}</p>
                      <div className="mt-1 flex items-center gap-1.5">
                        {msg.adminReply ? (
                          <CheckCheck className="h-3 w-3 shrink-0 text-success" />
                        ) : null}
                        <p className="truncate text-xs text-text-muted">
                          {msg.adminReply || msg.message?.substring(0, 50) || 'No preview'}
                        </p>
                      </div>
                    </div>
                    {msg.status === 'unread' && (
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0F766E]" />
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Right Panel - Chat View */}
          <div className={`flex min-w-0 flex-1 flex-col overflow-hidden ${!mobileShowChat && !selected ? 'hidden md:flex' : mobileShowChat ? 'flex' : 'hidden md:flex'}`}>
            {selected ? (
              <>
                {/* Chat Header */}
                <div className="flex items-center gap-2 border-b border-[#E4E8E6] px-3 py-3 sm:gap-3 sm:px-5 sm:py-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    aria-label="Back to conversations"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition hover:bg-[#F1F4F2] active:scale-95 md:hidden"
                  >
                    <ArrowLeft className="h-5 w-5 text-text-muted" />
                  </button>
                  <Avatar name={fullName || user?.email} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#111827] sm:text-base">{selected.subject}</p>
                    <p className="truncate text-xs text-text-muted">{selected.service?.title || 'General'}</p>
                  </div>
                  <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${
                    selected.status === 'unread' ? 'border-warning/20 bg-warning/10 text-warning' :
                    selected.status === 'replied' ? 'border-success/20 bg-success/10 text-success' :
                    'border-[#E4E8E6] bg-[#F6F7F5] text-[#4B5563]'
                  }`}>
                    {selected.status === 'unread' ? 'Pending' : selected.status}
                  </span>
                </div>

                {/* Chat Thread */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-5 sm:py-6">
                  <div className="max-w-full">
                    {/* Subject header */}
                    <div className="mx-auto max-w-md text-center mb-5">
                      <p className="text-sm font-semibold text-[#111827] break-words">{selected.subject}</p>
                      <p className="mt-1 text-xs text-text-muted">
                        {formatFullDate(selected.createdAt)}
                        {selected.service?.title && <> · {selected.service.title}</>}
                      </p>
                    </div>

                    {/* Chronological message feed */}
                    <div className="space-y-1">
                      {messageFeed.map((item) =>
                        renderChatBubble(item, selected.company, selected.budget)
                      )}
                    </div>

                    <div ref={chatEndRef} />
                  </div>
                </div>

                {/* Input Bar */}
                <div className="border-t border-[#E4E8E6] px-3 py-3 sm:px-5 sm:py-4">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <input
                      type="text"
                      placeholder="Type your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendReply()}
                      className="min-w-0 flex-1 rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-2.5 text-sm text-[#111827] placeholder:text-text-muted outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15 sm:px-5 sm:py-3"
                    />
                    <button
                      type="button"
                      onClick={handleSendReply}
                      disabled={sending || !replyText.trim()}
                      aria-label="Send reply"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white transition hover:bg-[#111827] active:scale-95 disabled:opacity-50 sm:h-11 sm:w-11"
                    >
                      {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send strokeWidth={1.75} className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F6F7F5]">
                  <MessageSquare strokeWidth={1.5} className="h-8 w-8 text-[#9CA3AF]" />
                </div>
                <p className="mt-4 text-base font-medium text-[#111827]">Select a conversation</p>
                <p className="mt-1 text-sm text-text-muted">Choose from the left panel to view details</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/40 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg rounded-[24px] border border-[#E4E8E6] bg-white p-6 shadow-[0_24px_60px_rgba(17,24,39,0.16)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PenSquare strokeWidth={1.75} className="h-5 w-5 text-[#15423B]" />
                <h3 className="text-lg font-bold text-[#111827]">New Message</h3>
              </div>
              <button type="button" onClick={() => setShowCompose(false)} className="rounded-lg p-2 transition hover:bg-[#F1F4F2]">
                <X strokeWidth={1.75} className="h-5 w-5 text-text-muted" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#374151]">Subject</label>
                <input
                  type="text"
                  placeholder="What is this about?"
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  className="h-12 w-full rounded-input border border-[#E4E8E6] bg-[#F6F7F5] px-4 text-sm text-[#111827] placeholder:text-text-muted outline-none transition focus:border-[#15423B] focus:bg-white focus:ring-2 focus:ring-[#15423B]/15"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#374151]">Service (optional)</label>
                <select
                  value={composeService}
                  onChange={(e) => setComposeService(e.target.value)}
                  className="h-12 w-full appearance-none rounded-input border border-[#E4E8E6] bg-[#F6F7F5] px-4 text-sm text-[#111827] outline-none transition focus:border-[#15423B] focus:bg-white focus:ring-2 focus:ring-[#15423B]/15"
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#374151]">Message</label>
                <textarea
                  placeholder="Write your message..."
                  value={composeMessage}
                  onChange={(e) => setComposeMessage(e.target.value)}
                  rows={5}
                  className="w-full rounded-input border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3 text-sm text-[#111827] placeholder:text-text-muted outline-none transition focus:border-[#15423B] focus:bg-white focus:ring-2 focus:ring-[#15423B]/15 resize-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSendCompose}
                  disabled={composeSending || !composeSubject.trim() || !composeMessage.trim()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#15423B] disabled:opacity-50"
                >
                  {composeSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send strokeWidth={1.75} className="h-4 w-4" />}
                  Send Message
                </button>
                <button
                  type="button"
                  onClick={() => setShowCompose(false)}
                  className="rounded-full border border-[#E4E8E6] bg-white px-6 py-3 text-sm font-semibold text-[#374151] transition hover:bg-[#F6F7F5]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
