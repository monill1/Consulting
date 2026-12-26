'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, FileText, MessageSquare, BarChart3, Pause, Play, RotateCcw } from 'lucide-react'

const examples = [
  {
    label: 'Invoices', icon: FileText, before: 'Copy invoice details into a spreadsheet.', after: 'Check the details AI prepares for you.',
    steps: ['Receive a file', 'Read the details', 'Flag a mismatch', 'Review and approve'],
    captions: ['An invoice arrives as a PDF.', 'AI prepares the supplier, invoice number, and total.', 'The invoice total differs from the purchase order.', 'A person checks the difference before anything is posted.'],
    previews: [
      ['invoice-1042.pdf', 'Purchase order attached', 'Ready to read'],
      ['Supplier: Example Supplies', 'Invoice: INV-1042', 'Total: INR 12,500'],
      ['Invoice: INR 12,500', 'Purchase order: INR 12,000', 'Difference: INR 500'],
      ['Source document linked', 'Difference sent to reviewer', 'Waiting for approval'],
    ],
  },
  {
    label: 'Team questions', icon: MessageSquare, before: 'Search folders or ask a colleague.', after: 'Get a draft answer with its source.',
    steps: ['Ask a question', 'Find a source', 'Draft an answer', 'Check and use'],
    captions: ['A new hire asks how to handle a late order.', 'The assistant finds an approved support policy.', 'It prepares a reply and links to the relevant policy.', 'The employee checks the source before sending the reply.'],
    previews: [
      ['How do I handle a late order?', 'Team: Customer support', 'Looking for guidance'],
      ['Source: Support handbook', 'Section: Delayed orders', 'Approved company guidance'],
      ['Check the latest delivery date.', 'Share an update with the customer.', 'Source: Support handbook, section 4'],
      ['Read the linked policy', 'Confirm the order details', 'Employee reviews the reply'],
    ],
  },
  {
    label: 'Reports', icon: BarChart3, before: 'Combine spreadsheets every week.', after: 'Review one report with checked totals.',
    steps: ['Collect records', 'Combine data', 'Check totals', 'Review the report'],
    captions: ['Order and sales files are ready for the weekly report.', 'Automation brings the records into one view.', 'Checks flag missing records and totals that do not match.', 'A manager reviews the report and decides what to do next.'],
    previews: [
      ['orders.csv', 'sales.csv', 'Weekly reporting inputs'],
      ['Orders linked to sales', 'Dates grouped by week', 'One reporting table'],
      ['Totals compared with source', 'Missing records flagged', 'Exceptions ready for review'],
      ['Revenue and orders in one view', 'Source records linked', 'Manager checks the report'],
    ],
  },
] as const

export function WorkflowDemo() {
  const [example, setExample] = useState(0)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const reducedMotion = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const current = examples[example]

  useEffect(() => {
    if (!playing || reducedMotion) return
    const timeout = window.setTimeout(() => {
      if (step === 3) setPlaying(false)
      else setStep(value => value + 1)
    }, 2600)
    return () => window.clearTimeout(timeout)
  }, [playing, step, reducedMotion])

  useEffect(() => {
    const pause = () => { if (document.hidden) setPlaying(false) }
    document.addEventListener('visibilitychange', pause)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false)
    })
    if (panel.current) observer.observe(panel.current)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', pause) }
  }, [])

  return (
    <div ref={panel} className="workflow-demo min-w-0 rounded-3xl border border-primary/25 bg-card p-5 shadow-xl shadow-primary/5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">See how it works</h2>
        <span className="text-xs text-muted-foreground">Illustrative example</span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose a workflow example">
        {examples.map((item, index) => <button key={item.label} type="button" aria-pressed={example === index}
          onClick={() => { setExample(index); setStep(0); setPlaying(false) }}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${example === index ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'}`}>
          <item.icon aria-hidden className="size-3.5" />{item.label}
        </button>)}
      </div>
      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm">
        <div><p className="mb-1 text-xs text-muted-foreground">Today</p><p>{current.before}</p></div>
        <ArrowRight aria-hidden className="size-4 text-primary" />
        <div><p className="mb-1 text-xs text-primary">With AI support</p><p>{current.after}</p></div>
      </div>
      <ol className="my-6 grid grid-cols-4 gap-2" aria-label="Workflow steps">
        {current.steps.map((title, index) => <li key={title}>
          <button type="button" aria-current={step === index ? 'step' : undefined}
            aria-label={`Step ${index + 1}: ${title}`} onClick={() => { setStep(index); setPlaying(false) }}
            className={`w-full rounded-lg border px-1 py-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-primary ${index <= step ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}>
            <span className="mx-auto mb-2 flex size-5 items-center justify-center rounded-full border border-current">{index < step ? <Check aria-hidden className="size-3" /> : index + 1}</span>
            {title}
          </button>
        </li>)}
      </ol>
      <div aria-live="polite" aria-atomic="true" className="min-h-52 rounded-2xl border border-border bg-background p-5">
        <div key={`${example}-${step}`} className="workflow-frame">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary">{current.steps[step]}</p>
          <ul className="space-y-2 font-mono text-xs sm:text-sm">{current.previews[step].map(line => <li key={line}>{line}</li>)}</ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{current.captions[step]}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">AI prepares. Your team stays in control.</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Reset example" onClick={() => { setStep(0); setPlaying(false) }} className="rounded-full border border-border p-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"><RotateCcw aria-hidden className="size-4" /></button>
          {!reducedMotion && <button type="button" onClick={() => { if (!playing && step === 3) setStep(0); setPlaying(value => !value) }} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary">
            {playing ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}{playing ? 'Pause' : step === 3 ? 'Replay' : 'Play example'}
          </button>}
        </div>
      </div>
    </div>
  )
}
