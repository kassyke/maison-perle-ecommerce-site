import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AIConcierge() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { user } = useAuth()
  const sessionId = useRef(sessionStorage.getItem('mp-chat-session') || (() => { const id = crypto.randomUUID(); sessionStorage.setItem('mp-chat-session', id); return id })())

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, loading])

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus()
  }, [open])

  const send = async () => {
    const msg = input.trim()
    if (!msg || loading) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: msg }])
    setLoading(true)

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (user) {
        const { data: { session } } = await supabase.auth.getSession()
        if (session) headers['Authorization'] = `Bearer ${session.access_token}`
      }

      const res = await fetch('/api/ai-concierge', {
        method: 'POST',
        headers,
        body: JSON.stringify({ message: msg, sessionId: sessionId.current }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'I apologize, I am momentarily unavailable.' }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I apologize, something went wrong. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full museum-glass-strong flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        aria-label="Open AI Concierge"
      >
        {open ? <X className="w-5 h-5" style={{ color: 'hsl(35,28%,95%)' }} /> : <MessageCircle className="w-5 h-5" style={{ color: 'hsl(41,42%,74%)' }} />}
      </button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-h-[520px] museum-glass rounded-2xl overflow-hidden flex flex-col"
            style={{ background: 'hsl(220,34%,8%)' }}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" style={{ color: 'hsl(41,42%,74%)' }} />
                <h3 className="font-heading italic text-lg" style={{ color: 'hsl(35,28%,95%)' }}>Maison Perle Concierge</h3>
              </div>
              <p className="font-body font-light text-xs mt-1" style={{ color: 'hsl(35,12%,52%)' }}>Your private jewelry consultant</p>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ maxHeight: '340px' }}>
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <Sparkles className="w-8 h-8 mx-auto mb-3" style={{ color: 'hsl(41,42%,54%)' }} />
                  <p className="font-body font-light text-xs leading-relaxed" style={{ color: 'hsl(35,12%,52%)' }}>
                    Welcome to Maison Perle. Ask me about our collections, materials, sizing, care, or anything about fine jewelry.
                  </p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl font-body font-light text-xs leading-relaxed ${m.role === 'user' ? 'rounded-br-sm' : 'rounded-bl-sm'}`}
                    style={{
                      background: m.role === 'user' ? 'rgba(191,168,118,0.15)' : 'rgba(255,255,255,0.04)',
                      color: m.role === 'user' ? 'hsl(35,28%,90%)' : 'hsl(35,12%,72%)',
                      border: `1px solid ${m.role === 'user' ? 'rgba(191,168,118,0.2)' : 'rgba(255,255,255,0.06)'}`,
                    }}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'hsl(41,42%,64%)', animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'hsl(41,42%,64%)', animationDelay: '200ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'hsl(41,42%,64%)', animationDelay: '400ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send()}
                  placeholder="Ask about our collection..."
                  className="flex-1 rounded-full px-4 py-2.5 font-body font-light text-xs outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,28%,90%)', border: '1px solid rgba(255,255,255,0.08)' }}
                />
                <button
                  onClick={send}
                  disabled={!input.trim() || loading}
                  className="w-9 h-9 rounded-full museum-glass-strong flex items-center justify-center transition-opacity disabled:opacity-30"
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" style={{ color: 'hsl(41,42%,74%)' }} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
