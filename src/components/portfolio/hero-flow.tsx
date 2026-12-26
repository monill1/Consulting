'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { BrainCircuit, CheckCircle2, FileText, Mail, Sheet, Ticket, UserCheck, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLive, useStepper } from './motion-utils'

const W = 560
const H = 440
const CX = 280
const CY = 220
const R = 58
const ROWS = [70, 170, 270, 370]

const INPUTS: { icon: LucideIcon; label: string }[] = [
  { icon: FileText, label: 'Invoices' },
  { icon: Mail, label: 'Emails' },
  { icon: Sheet, label: 'Spreadsheets' },
  { icon: Ticket, label: 'Tickets' },
]
const OUTPUTS = ['Data entered', 'Reply drafted', 'Report sent', 'Ticket routed']
const STORIES = [
  ['Invoice read', 'Matched to purchase order', 'Sent to finance for approval'],
  ['“Where is my order?”', 'Order and policy found', 'Reply drafted with tracking link'],
  ['3 sheets combined', 'Totals reconciled', 'Monday report published'],
  ['Ticket classified: billing', 'Marked urgent', 'Routed to the right team'],
]

const inPath = (y: number) => `M150 ${y} C 205 ${y}, 205 ${CY}, ${CX - R} ${CY}`
const outPath = (y: number) => `M${CX + R} ${CY} C 355 ${CY}, 355 ${y}, 410 ${y}`
const pct = (v: number, of: number) => `${(v / of) * 100}%`

/** Animated diagram: business inputs flow through an AI layer, a person checks, results come out. */
export function HeroFlow() {
  const { ref, live, reduce } = useLive<HTMLDivElement>()
  const [tick] = useStepper(16, 1000, live)
  const active = Math.floor(tick / 4)
  const stage = tick % 4 // 0 input, 1 AI working, 2 human check, 3 output

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[580px] rounded-[2rem] border border-border/70 bg-background/80 p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-5">
      <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        <span>Your work in</span><span>Results out</span>
      </div>
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label="Diagram: invoices, emails, spreadsheets and tickets flow into an AI layer. A person checks the result before it is entered, sent, published or routed.">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="flow-line" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id="core-fill">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.05" />
            </radialGradient>
          </defs>
          {ROWS.map((y, i) => {
            const on = i === active
            return <g key={y}>
              <path d={inPath(y)} fill="none" stroke="url(#flow-line)" strokeWidth={on ? 2.5 : 1.2} strokeDasharray={on ? undefined : '4 6'} className="transition-all duration-500" />
              <path d={outPath(y)} fill="none" stroke="url(#flow-line)" strokeWidth={on && stage === 3 ? 2.5 : 1.2} strokeDasharray={on && stage === 3 ? undefined : '4 6'} className="transition-all duration-500" />
              {!reduce && <>
                <circle r={on ? 4.5 : 2.5} fill="var(--primary)" opacity={on ? 1 : 0.45}>
                  <animateMotion dur={on ? '1.4s' : '3.2s'} begin={`${i * 0.4}s`} repeatCount="indefinite" path={inPath(y)} />
                </circle>
                <circle r={on ? 4.5 : 2.5} fill="var(--primary)" opacity={on ? 1 : 0.45}>
                  <animateMotion dur={on ? '1.4s' : '3.2s'} begin={`${0.7 + i * 0.4}s`} repeatCount="indefinite" path={outPath(y)} />
                </circle>
              </>}
            </g>
          })}
          <circle cx={CX} cy={CY} r={R + 34} fill="url(#core-fill)" opacity={stage === 1 ? 1 : 0.55} className="transition-opacity duration-500" />
          <g style={{ transformOrigin: `${CX}px ${CY}px` }} className={reduce ? '' : 'animate-[spin_14s_linear_infinite]'}>
            <circle cx={CX} cy={CY} r={R + 14} fill="none" stroke="var(--primary)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="2 10" />
          </g>
          <g style={{ transformOrigin: `${CX}px ${CY}px` }} className={reduce ? '' : 'animate-[spin_22s_linear_infinite_reverse]'}>
            <circle cx={CX} cy={CY} r={R + 24} fill="none" stroke="var(--primary)" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="30 18" />
          </g>
        </svg>

        {/* AI core */}
        <div className="absolute grid place-items-center rounded-full border border-primary/40 bg-background/70 text-center shadow-[0_0_40px_-12px_var(--primary)] backdrop-blur-md"
          style={{ left: pct(CX - R, W), top: pct(CY - R, H), width: pct(R * 2, W), height: pct(R * 2, H) }}>
          <div>
            <motion.div animate={stage === 1 && !reduce ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={{ duration: 0.9 }}>
              <BrainCircuit className="mx-auto h-7 w-7 text-primary" />
            </motion.div>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs">AI layer</p>
          </div>
        </div>

        {/* Human check */}
        <div className="absolute -translate-x-1/2" style={{ left: pct(CX, W), top: pct(CY + R + 38, H) }}>
          <div className={cn('flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md transition-all duration-500 sm:text-xs',
            stage >= 2 ? 'border-primary/60 bg-primary/15 text-foreground shadow-lg shadow-primary/20' : 'border-border/70 bg-background/60 text-muted-foreground')}>
            <UserCheck className={cn('h-3.5 w-3.5', stage >= 2 && 'text-primary')} />
            {stage >= 2 ? 'Approved by your team' : 'Human check'}
          </div>
        </div>

        {INPUTS.map(({ icon: Icon, label }, i) => {
          const on = i === active
          return <div key={label} className="absolute -translate-y-1/2" style={{ left: 0, top: pct(ROWS[i], H), width: pct(150, W) }}>
            <div className={cn('flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[11px] font-medium backdrop-blur-md transition-all duration-500 sm:text-sm',
              on ? 'border-primary/60 bg-primary/10 text-foreground shadow-lg shadow-primary/15' : 'border-border/70 bg-muted/40 text-muted-foreground')}>
              <Icon className={cn('h-4 w-4 shrink-0', on ? 'text-primary' : 'text-muted-foreground')} />
              <span className="truncate">{label}</span>
            </div>
          </div>
        })}

        {OUTPUTS.map((label, i) => {
          const on = i === active && stage === 3
          return <div key={label} className="absolute -translate-y-1/2" style={{ left: pct(410, W), top: pct(ROWS[i], H), width: pct(150, W) }}>
            <div className={cn('flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[11px] font-medium backdrop-blur-md transition-all duration-500 sm:text-sm',
              on ? 'scale-105 border-primary/60 bg-primary/15 text-foreground shadow-lg shadow-primary/20' : 'border-border/70 bg-muted/40 text-muted-foreground')}>
              <CheckCircle2 className={cn('h-4 w-4 shrink-0', on ? 'text-primary' : 'text-muted-foreground/60')} />
              <span className="truncate">{label}</span>
            </div>
          </div>
        })}
      </div>

      {/* Live ticker */}
      <div className="relative mt-3 overflow-hidden rounded-2xl border border-border/60 bg-muted/30 px-4 py-3" aria-live="off">
        <div className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="relative flex h-2 w-2"><span className={cn('absolute inline-flex h-full w-full rounded-full bg-primary opacity-75', !reduce && 'animate-ping')} /><span className="relative inline-flex h-2 w-2 rounded-full bg-primary" /></span>
          Example workflow
        </div>
        <AnimatePresence mode="wait">
          <motion.ol key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            {STORIES[active].map((s, j) => <li key={s} className={cn('flex items-center gap-2 transition-colors duration-500', j < stage ? 'text-foreground' : 'text-muted-foreground/60')}>
              {j > 0 && <span className="text-primary/60">→</span>}{s}
            </li>)}
          </motion.ol>
        </AnimatePresence>
      </div>
    </div>
  )
}
