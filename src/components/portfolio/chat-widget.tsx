'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { ArrowUp, MessageCircle, RotateCcw, Sparkles, Square, X } from 'lucide-react'
import type { AssessmentState } from '@/lib/chatbot/assessment'
import { ChatEngine } from '@/lib/chatbot/engine'
import { cn } from '@/lib/utils'

type ChatMessage = { role: 'user' | 'assistant'; content: string; suggestions?: string[] }

const STORAGE_KEY = 'consulting-chat-v3'

function restoreChat(): { messages: ChatMessage[]; assessment?: AssessmentState } {
  if (typeof window === 'undefined') return { messages: [] }
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')
    if (Array.isArray(value?.messages)) return value
  } catch {}
  return { messages: [] }
}

export function ChatWidget({ businessName, email }: { businessName: string; email: string }) {
  const engine = useMemo(() => {
    const next = new ChatEngine({ businessName, email })
    next.assessment = restoreChat().assessment
    return next
  }, [businessName, email])
  const [open, setOpen] = useState(false)
  // Restore the conversation for this browser tab (panel content only renders after opening, so no hydration mismatch).
  const [messages, setMessages] = useState<ChatMessage[]>(() => restoreChat().messages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showNudge, setShowNudge] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const finishRef = useRef<(() => void) | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  const welcome = `I can help you identify an AI use case worth testing. Start a business assessment or ask about services, pilots, and discovery calls.`
  const closeChat = useCallback(() => {
    setOpen(false)
    launcherRef.current?.focus()
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setShowNudge(true), 6000)
    return () => { clearTimeout(t); timers.current.forEach(clearTimeout) }
  }, [])

  useEffect(() => {
    if (typing) return
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, assessment: engine.assessment })) } catch {}
  }, [engine, messages, typing])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 250)
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && e.target instanceof Element && e.target.closest('#business-assessment')) closeChat()
    }
    window.addEventListener('keydown', onKey)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey) }
  }, [open, closeChat])

  const send = useCallback((text: string) => {
    const content = text.trim().slice(0, 1000)
    if (!content || typing) return
    const history: ChatMessage[] = [...messages, { role: 'user', content }]
    setMessages(history)
    setInput('')
    setTyping(true)

    const reply = engine.reply(content)
    const words = reply.text.split(/(\s+)/)
    const finish = () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
      finishRef.current = null
      setMessages([...history, { role: 'assistant', content: reply.text, suggestions: reply.suggestions }])
      setTyping(false)
    }
    finishRef.current = finish

    // Short "thinking" pause, then reveal the answer word by word.
    const thinkMs = 450 + Math.min(content.length * 8, 450)
    const step = Math.max(12, Math.min(28, 1400 / words.length))
    words.forEach((_, i) => {
      timers.current.push(setTimeout(() => {
        setMessages([...history, { role: 'assistant', content: words.slice(0, i + 1).join('') }])
      }, thinkMs + i * step))
    })
    timers.current.push(setTimeout(finish, thinkMs + words.length * step + 20))
  }, [messages, typing, engine])

  const toggle = () => { setShowNudge(false); setOpen(o => !o) }
  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input) }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(input) }
  }
  const reset = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    finishRef.current = null
    setTyping(false)
    setMessages([])
    engine.reset()
    try { sessionStorage.removeItem(STORAGE_KEY) } catch {}
  }

  const last = messages[messages.length - 1]
  const chips = messages.length === 0 ? engine.starters : !typing && last?.role === 'assistant' ? last.suggestions ?? [] : []
  const waiting = typing && last?.role === 'user'

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="business-assessment"
            role="dialog"
            aria-label={`${businessName} business assessment assistant`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            style={{ transformOrigin: 'bottom right' }}
            className="flex h-[min(640px,calc(100dvh-7rem))] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-border/80 bg-background/95 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:w-[400px]"
          >
            {/* Header */}
            <div className="relative flex items-center gap-3 border-b border-border/70 px-5 py-4">
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_60%)]" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                <Sparkles className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-emerald-400" />
              </div>
              <div className="relative min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">Business Assessment Assistant</p>
                <p className="text-xs text-muted-foreground">{typing ? 'Typing…' : businessName}</p>
              </div>
              {messages.length > 0 && (
                <button onClick={reset} aria-label="Start a new conversation" title="New conversation" className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button onClick={closeChat} aria-label="Close chat" className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              <Bubble role="assistant" content={welcome} />
              {messages.map((m, i) => <Bubble key={i} role={m.role} content={m.content} onNavigate={() => setOpen(false)} />)}
              {waiting && <TypingDots />}
              {chips.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-wrap gap-2 pl-1">
                  {chips.map(s => (
                    <button key={s} onClick={() => send(s)} className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-left text-xs text-foreground/90 transition-colors hover:border-primary/60 hover:bg-primary/10">
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="border-t border-border/70 p-3">
              <div className="flex items-end gap-2 rounded-2xl border border-border bg-muted/30 p-1.5 pl-4 transition-colors focus-within:border-primary/60">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  maxLength={1000}
                  placeholder="Ask a question…"
                  aria-label="Your message"
                  className="max-h-32 min-h-[36px] flex-1 resize-none bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground [field-sizing:content]"
                />
                {typing ? (
                  <button type="button" onClick={() => finishRef.current?.()} aria-label="Show full answer" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground transition-colors hover:bg-muted/70">
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </button>
                ) : (
                  <button type="submit" disabled={!input.trim()} aria-label="Send" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:brightness-110 disabled:opacity-40">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-2 text-center text-[10px] text-muted-foreground/70">Automated assistant · for specifics, please contact us.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nudge bubble */}
      <AnimatePresence>
        {!open && showNudge && messages.length === 0 && (
          <motion.button
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            onClick={toggle}
            className="max-w-[240px] rounded-2xl rounded-br-md border border-border/80 bg-background/95 px-4 py-3 text-left text-sm shadow-xl backdrop-blur-xl"
          >
            👋 Have a question about AI for your business? <span className="text-primary">Ask me.</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        ref={launcherRef}
        onClick={toggle}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        aria-controls={open ? 'business-assessment' : undefined}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30"
      >
        {!open && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary/40 [animation-duration:2.5s]" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? 'x' : 'chat'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }} className="relative">
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

function Bubble({ role, content, onNavigate }: { role: ChatMessage['role']; content: string; onNavigate?: () => void }) {
  const isUser = role === 'user'
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
          isUser ? 'rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md border border-border/60 bg-muted/40 text-foreground',
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{content}</p>
        ) : (
          <div className="space-y-2 break-words [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
            <ReactMarkdown
              components={{
                a: ({ href, children }) => {
                  const internal = href?.startsWith('#') || href?.startsWith('/?')
                  return (
                    <a
                      href={href}
                      onClick={internal ? onNavigate : undefined}
                      target={internal || href?.startsWith('mailto:') ? undefined : '_blank'}
                      rel={internal ? undefined : 'noopener noreferrer'}
                      className="font-medium text-primary underline underline-offset-2"
                    >
                      {children}
                    </a>
                  )
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function TypingDots() {
  return (
    <div className="flex justify-start" aria-label="Assistant is typing">
      <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border/60 bg-muted/40 px-4 py-3.5">
        {[0, 1, 2].map(i => (
          <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }} />
        ))}
      </div>
    </div>
  )
}
