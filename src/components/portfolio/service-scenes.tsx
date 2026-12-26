'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, FileText, Lock, Search, Send, Sparkles, UserCheck, Bot, Database } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLive, useStepper } from './motion-utils'

const frame = 'relative h-44 overflow-hidden rounded-2xl border border-border/60 bg-background/40 p-4'
const spring = { type: 'spring', stiffness: 220, damping: 24 } as const

/** Strategy: scattered ideas get sorted onto an impact/effort matrix. */
function StrategyScene() {
  const { ref, live } = useLive<HTMLDivElement>()
  const [step] = useStepper(2, 2600, live, 1)
  const sorted = step === 1
  const dots = [
    { s: [18, 70], t: [22, 22], best: true }, { s: [70, 20], t: [32, 30], best: true },
    { s: [40, 40], t: [72, 26] }, { s: [85, 75], t: [80, 70] },
    { s: [10, 30], t: [28, 72] }, { s: [60, 80], t: [66, 78] },
  ]
  return <div ref={ref} className={frame} aria-hidden="true">
    <div className="absolute inset-4 grid grid-cols-2 grid-rows-2 gap-1">
      {[0, 1, 2, 3].map(q => <div key={q} className={cn('rounded-lg border border-dashed transition-colors duration-700', q === 0 && sorted ? 'border-primary/60 bg-primary/10' : 'border-border/50')} />)}
    </div>
    <span className="absolute left-5 top-5 text-[10px] font-semibold uppercase tracking-wider text-primary transition-opacity duration-500" style={{ opacity: sorted ? 1 : 0 }}>Start here</span>
    <span className="absolute bottom-1 right-4 text-[9px] uppercase tracking-wider text-muted-foreground">Effort →</span>
    <span className="absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] uppercase tracking-wider text-muted-foreground">Impact</span>
    {dots.map((d, i) => {
      const [x, y] = sorted ? d.t : d.s
      return <motion.span key={i} className={cn('absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full', d.best && sorted ? 'bg-primary shadow-[0_0_14px_var(--primary)]' : 'bg-muted-foreground/50')}
        animate={{ left: `${x}%`, top: `${y}%` }} transition={{ ...spring, delay: i * 0.06 }} />
    })}
  </div>
}

/** Automation: an invoice is read field by field, checked, and sent for approval. */
function AutomationScene() {
  const { ref, live } = useLive<HTMLDivElement>()
  const [step] = useStepper(5, 1100, live, 4)
  const fields = [['Vendor', 'Northwind Ltd'], ['Amount', '₹48,200'], ['PO match', 'PO-117 ✓']]
  const status = ['Reading invoice…', 'Extracting fields…', 'Checking against PO…', 'Checking against PO…', 'Sent for approval']
  return <div ref={ref} className={cn(frame, 'flex gap-4')} aria-hidden="true">
    <div className="relative w-20 shrink-0 rounded-lg border border-border/70 bg-background/70 p-2">
      <FileText className="mb-2 h-4 w-4 text-muted-foreground" />
      {[0, 1, 2, 3, 4].map(l => <div key={l} className="mb-1.5 h-1 rounded bg-muted-foreground/25" style={{ width: `${90 - l * 12}%` }} />)}
      {live && <motion.span className="absolute inset-x-1 h-6 rounded bg-primary/20" animate={{ top: ['8%', '78%', '8%'] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />}
    </div>
    <div className="flex-1 space-y-2">
      {fields.map(([k, v], i) => <div key={k} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 px-2.5 py-1.5 text-xs">
        <span className="text-muted-foreground">{k}</span>
        <AnimatePresence mode="wait">{step > i
          ? <motion.span key="v" initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} className="font-medium">{v}</motion.span>
          : <motion.span key="e" className="h-2 w-12 animate-pulse rounded bg-muted-foreground/20" />}
        </AnimatePresence>
      </div>)}
      <div className={cn('flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-500', step === 4 ? 'bg-primary/20 text-primary' : 'bg-muted/60 text-muted-foreground')}>
        {step === 4 ? <UserCheck className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}{status[step]}
      </div>
    </div>
  </div>
}

/** Assistant: a question is answered from company documents, with the source cited. */
function AssistantScene() {
  const { ref, live } = useLive<HTMLDivElement>()
  const [step] = useStepper(4, 1300, live, 3)
  return <div ref={ref} className={cn(frame, 'flex flex-col justify-end gap-2 text-xs')} aria-hidden="true">
    <motion.div initial={false} animate={{ opacity: 1 }} className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-primary-foreground">What’s our refund window for online orders?</motion.div>
    <AnimatePresence mode="wait">
      {step === 1 && <motion.div key="search" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-sm border border-border/60 bg-background/70 px-3 py-2 text-muted-foreground">
        <Search className="h-3.5 w-3.5 text-primary" /> Searching 214 company documents…
      </motion.div>}
      {step >= 2 && <motion.div key="answer" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[85%] rounded-2xl rounded-bl-sm border border-border/60 bg-background/70 px-3 py-2">
        <p><Bot className="mr-1 inline h-3.5 w-3.5 text-primary" />30 days from delivery, if the item is unused.</p>
        {step === 3 && <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
          <FileText className="h-3 w-3" /> Returns policy · section 2.1
        </motion.span>}
      </motion.div>}
      {step === 0 && <motion.div key="dots" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex w-fit gap-1 rounded-2xl rounded-bl-sm border border-border/60 bg-background/70 px-3 py-2.5">
        {[0, 1, 2].map(d => <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" animate={live ? { opacity: [0.3, 1, 0.3] } : {}} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />)}
      </motion.div>}
    </AnimatePresence>
  </div>
}

/** Agent: works through steps across tools, then waits at an approval gate. */
function AgentScene() {
  const { ref, live } = useLive<HTMLDivElement>()
  const [step] = useStepper(6, 1000, live, 5)
  const nodes = [{ icon: Database, label: 'Look up' }, { icon: Sparkles, label: 'Prepare' }, { icon: Lock, label: 'Approve' }, { icon: Send, label: 'Act' }]
  const at = Math.min(step, 4)
  const approved = step >= 3
  return <div ref={ref} className={cn(frame, 'flex flex-col justify-center')} aria-hidden="true">
    <div className="relative flex items-center justify-between px-1">
      <div className="absolute left-8 right-8 top-5 h-0.5 bg-border">
        <motion.div className="h-full bg-primary" animate={{ width: `${(Math.min(at, 3) / 3) * 100}%` }} transition={{ duration: 0.6 }} />
      </div>
      {nodes.map(({ icon: Icon, label }, i) => {
        const done = at > i || (i === 3 && step === 5)
        const current = at === i
        const GateIcon = i === 2 && approved ? UserCheck : Icon
        return <div key={label} className="relative z-10 flex w-14 flex-col items-center gap-1.5">
          <motion.span animate={current && live ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={{ duration: 0.9, repeat: current && live ? Infinity : 0 }}
            className={cn('grid h-10 w-10 place-items-center rounded-full border transition-colors duration-500',
              done ? 'border-primary bg-primary text-primary-foreground' : current ? 'border-primary bg-primary/15 text-primary' : 'border-border bg-background text-muted-foreground',
              i === 2 && current && 'border-amber-400 bg-amber-400/15 text-amber-500')}>
            <GateIcon className="h-4 w-4" />
          </motion.span>
          <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
        </div>
      })}
    </div>
    <div className="mt-5 text-center text-xs">
      <AnimatePresence mode="wait">
        <motion.p key={Math.min(step, 5)} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-muted-foreground">
          {['Finding the order in your CRM…', 'Drafting a refund for ₹2,400…', 'Waiting for manager approval', 'Approved by your ops manager', 'Refund issued, customer notified', 'Done · every step logged'][step]}
        </motion.p>
      </AnimatePresence>
    </div>
  </div>
}

/** Reporting: bars and a trend line refresh on their own, with an AI summary. */
function ReportingScene() {
  const { ref, live } = useLive<HTMLDivElement>()
  const [step] = useStepper(3, 2200, live, 0)
  const sets = [[40, 55, 48, 70, 62, 82], [35, 50, 60, 58, 75, 88], [45, 42, 58, 66, 71, 79]]
  const bars = sets[step]
  const line = bars.map((b, i) => `${i === 0 ? 'M' : 'L'} ${8 + i * 17} ${100 - b}`).join(' ')
  return <div ref={ref} className={cn(frame, 'flex flex-col')} aria-hidden="true">
    <div className="mb-2 flex items-center justify-between text-[10px] text-muted-foreground">
      <span className="font-semibold uppercase tracking-wider">Weekly revenue</span>
      <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Auto-refreshed 08:00</span>
    </div>
    <div className="relative flex-1">
      <div className="absolute inset-0 flex items-end justify-between gap-2 px-1">
        {bars.map((h, i) => <motion.div key={i} className="w-full rounded-t-md bg-primary/30" animate={{ height: `${h}%` }} transition={{ ...spring, delay: i * 0.05 }} />)}
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <motion.path key={step} d={line} fill="none" stroke="var(--primary)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
      </svg>
    </div>
    <AnimatePresence mode="wait">
      <motion.p key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 flex items-center gap-1.5 text-[11px]">
        <Sparkles className="h-3 w-3 shrink-0 text-primary" />
        {['Up 12% on last week, led by the north region.', 'Best week this quarter; repeat orders rising.', 'Dip on Tuesday traced to a stock-out.'][step]}
      </motion.p>
    </AnimatePresence>
  </div>
}

/** Training: each team's AI skill grows as they practise on real tasks. */
function TrainingScene() {
  const { ref, live } = useLive<HTMLDivElement>()
  const [step] = useStepper(3, 1800, live, 2)
  const teams = [['Sales', [30, 62, 88]], ['Finance', [20, 55, 80]], ['Support', [35, 70, 92]], ['Leaders', [25, 50, 76]]] as const
  return <div ref={ref} className={cn(frame, 'flex flex-col justify-center gap-2.5')} aria-hidden="true">
    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
      <span>AI confidence by team</span><span className="text-primary">{['Week 1', 'Week 3', 'Week 6'][step]}</span>
    </div>
    {teams.map(([team, levels], i) => {
      const v = levels[step]
      return <div key={team} className="flex items-center gap-3 text-xs">
        <span className="w-14 shrink-0 text-muted-foreground">{team}</span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted/60">
          <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${v}%` }} transition={{ duration: 0.9, delay: i * 0.08, ease: 'easeOut' }} />
        </div>
        <span className="w-12 text-right">{v >= 75 ? <span className="inline-flex items-center gap-0.5 text-primary"><Check className="h-3 w-3" />Ready</span> : <span className="tabular-nums text-muted-foreground">{v}%</span>}</span>
      </div>
    })}
  </div>
}

export const serviceScenes: Record<string, () => React.JSX.Element> = {
  strategy: StrategyScene,
  automation: AutomationScene,
  assistants: AssistantScene,
  custom: AgentScene,
  reporting: ReportingScene,
  training: TrainingScene,
}
