'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BarChart3, Boxes, Check, Clock, Headset, Receipt, Scale, Sparkles, TrendingUp, Users, UserCheck } from 'lucide-react'
import { enquiryLink, useCases } from '@/data/consulting'
import { cn } from '@/lib/utils'
import { ease, fadeUp, useLive, useStepper } from './motion-utils'

const icons = { receipt: Receipt, headset: Headset, trending: TrendingUp, boxes: Boxes, users: Users, scale: Scale } as const

export function UseCases() {
  const [activeId, setActiveId] = useState<string>(useCases[0].id)
  const current = useCases.find(u => u.id === activeId) ?? useCases[0]
  const { ref, live } = useLive<HTMLDivElement>()
  const [step, setStep] = useStepper(5, 1100, live)

  const select = (id: string) => { setActiveId(id); setStep(0) }

  return (
    <section id="use-cases" className="relative px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.div {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 font-mono text-sm text-primary">Use cases</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">See the difference <span className="gradient-text">in your own team</span></h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Pick a team to compare how the work gets done today with how it could run with AI.</p>
        </motion.div>

        <div role="tablist" aria-label="Choose a team" className="mb-8 flex flex-wrap justify-center gap-2">
          {useCases.map(u => {
            const Icon = icons[u.icon]
            const on = u.id === activeId
            return <button key={u.id} role="tab" aria-selected={on} aria-controls="use-case-panel" onClick={() => select(u.id)}
              className={cn('relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors', on ? 'text-primary-foreground' : 'glass text-muted-foreground hover:text-foreground')}>
              {on && <motion.span layoutId="usecase-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <Icon className="relative h-4 w-4" /><span className="relative">{u.name}</span>
            </button>
          })}
        </div>

        <div ref={ref} id="use-case-panel" role="tabpanel" className="glass-strong overflow-hidden rounded-[2rem] p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4, ease }}>
              <p className="mx-auto mb-8 max-w-2xl text-center text-lg font-medium">{current.problem}</p>

              <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-3xl border border-border/60 bg-background/40 p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Today</p>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" />Manual, every time</span>
                  </div>
                  <ol className="space-y-3">
                    {current.today.map((s, i) => <motion.li key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }} className="flex items-center gap-3 rounded-xl border border-dashed border-border/70 px-3 py-2.5 text-sm text-muted-foreground">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{i + 1}</span>{s}
                    </motion.li>)}
                  </ol>
                </div>

                <div className="flex items-center justify-center">
                  <motion.span animate={live ? { x: [0, 6, 0] } : {}} transition={{ duration: 1.6, repeat: Infinity }} className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                    <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
                  </motion.span>
                </div>

                <div className="rounded-3xl border border-primary/30 bg-primary/[0.06] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">With AI</p>
                    <span className="inline-flex items-center gap-1 text-xs text-primary"><UserCheck className="h-3.5 w-3.5" />You stay in control</span>
                  </div>
                  <ol className="relative space-y-3">
                    {current.withAi.map((s, i) => {
                      const done = step > i
                      const on = step === i
                      return <li key={s} className={cn('relative flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all duration-500',
                        done ? 'border-primary/40 bg-background/60' : on ? 'border-primary bg-primary/15 shadow-lg shadow-primary/10' : 'border-border/60 bg-background/30 text-muted-foreground')}>
                        <span className={cn('grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors duration-500', done ? 'bg-primary text-primary-foreground' : on ? 'bg-primary/25 text-primary' : 'bg-muted')}>
                          {done ? <Check className="h-3.5 w-3.5" /> : on ? <Sparkles className="h-3.5 w-3.5" /> : i + 1}
                        </span>
                        {s}
                      </li>
                    })}
                  </ol>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><BarChart3 className="h-4 w-4 text-primary" />We measure</span>
                  {current.measures.map(m => <span key={m} className="rounded-full border border-border/70 bg-background/50 px-3 py-1 text-xs">{m}</span>)}
                </div>
                <a href={enquiryLink('services', 'unsure')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">Discuss this workflow <ArrowRight className="h-4 w-4" /></a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Illustrative workflows. Actual steps and results depend on your process, data, and systems.</p>
      </div>
    </section>
  )
}
