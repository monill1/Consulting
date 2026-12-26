'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { ArrowUp, MessageCircle, RotateCcw, Sparkles, X } from 'lucide-react'
import type { AssessmentState } from '@/lib/chatbot/assessment'
import { ChatEngine } from '@/lib/chatbot/engine'
import type { BotSource } from '@/lib/chatbot/knowledge'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type ChatMessage = { role: 'user' | 'assistant'; content: string; suggestions?: string[]; sources?: BotSource[]; generated?: boolean }

const STORAGE_KEY = 'consulting-chat-v3'

function restoreChat(): { messages: ChatMessage[]; assessment?: AssessmentState; topic?: string } {
  if (typeof window === 'undefined') return { messages: [] }
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')
    if (Array.isArray(value?.messages)) return value
  } catch {}
  return { messages: [] }
}

export function ChatWidget({ businessName, email, bookingUrl, generationEnabled }: {
  businessName: string
  email: string
  bookingUrl?: string
  generationEnabled: boolean
}) {
  const engine = useMemo(() => {
    const next = new ChatEngine({ businessName, email, bookingUrl })
    const saved = restoreChat()
    next.assessment = saved.assessment
    next.topic = saved.topic
    return next
  }, [businessName, email, bookingUrl])
  const [open, setOpen] = useState(false)
  // Restore the conversation for this browser tab (panel content only renders after opening, so no hydration mismatch).
  const [messages, setMessages] = useState<ChatMessage[]>(() => restoreChat().messages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const pending = useRef<AbortController | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  const welcome = 'Ask about our services, project costs, or what a pilot would look like for your team.'
  const closeChat = useCallback(() => {
    setOpen(false)
    launcherRef.current?.focus()
  }, [])

  useEffect(() => () => pending.current?.abort(), [])

  useEffect(() => {
    if (typing) return
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, assessment: engine.assessment, topic: engine.topic })) } catch {}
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

  const send = useCallback(async (text: string) => {
    const content = text.trim().slice(0, 1000)
    if (!content || pending.current) return
    const history: ChatMessage[] = [...messages.slice(-38), { role: 'user', content }]
    const topic = engine.topic
    const reply = engine.reply(content)
    const answer: ChatMessage = { role: 'assistant', content: reply.text, suggestions: reply.suggestions, sources: reply.sources }
    setInput('')

    // Keep simple questions and guided assessment replies local.
    if (!generationEnabled || !reply.passages?.length || (content.length < 42 && reply.passages.length === 1)) {
      setMessages([...history, answer])
      return
    }

    const controller = new AbortController()
    pending.current = controller
    setMessages(history)
    setTyping(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: content, topic }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(9500)]),
      })
      if (response.status === 200) {
        const generated = await response.json()
        if (typeof generated.text === 'string' && generated.text.trim()) {
          answer.content = generated.text
          answer.sources = generated.sources
          answer.generated = true
        }
      }
    } catch {
      // The locally retrieved answer is ready when generation is unavailable.
    } finally {
      if (pending.current === controller) {
        pending.current = null
        setMessages([...history, answer])
        setTyping(false)
      }
    }
  }, [messages, engine, generationEnabled])

  const toggle = () => setOpen(value => !value)
  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input) }
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(input) }
  }
  const reset = () => {
    pending.current?.abort()
    pending.current = null
    setInput('')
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
            aria-label={`${businessName} consulting assistant`}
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
              </div>
              <div className="relative min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">Consulting assistant</p>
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
              {messages.map((m, i) => <Bubble key={i} role={m.role} content={m.content} sources={m.sources} generated={m.generated} onNavigate={() => setOpen(false)} />)}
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
                <button type="submit" disabled={typing || !input.trim()} aria-label="Send message" className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40">
                  <ArrowUp className="size-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                {generationEnabled ? 'AI may process your question. ' : 'Questions stay in this tab. '}
                Leave out sensitive details. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link>
              </p>
            </form>
          </motion.div>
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
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? 'x' : 'chat'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }} className="relative">
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

function Bubble({ role, content, sources, generated, onNavigate }: {
  role: ChatMessage['role']
  content: string
  sources?: BotSource[]
  generated?: boolean
  onNavigate?: () => void
}) {
  const isUser = role === 'user'
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'min-w-0 max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
          isUser ? 'rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md border border-border/60 bg-muted/40 text-foreground',
        )}
      >
        {isUser || generated ? (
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
        {sources && sources.length > 0 && (
          <ul aria-label="Sources" className="mt-3 flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-2 text-xs">
            {sources.map(source => (
              <li key={source.href}>
                <a href={source.href} onClick={onNavigate} className="text-primary underline underline-offset-2">{source.label}</a>
              </li>
            ))}
          </ul>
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
