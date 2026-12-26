'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, FlaskConical, GitBranch, Rocket, Search, TrendingUp } from 'lucide-react'
import { enquiryLink } from '@/data/consulting'
import { ease, fadeUp } from './motion-utils'

const phases = [
  { icon: Search, step: 'Discover', title: 'Map the work and measure today', text: 'We talk to the people who do the task, map each step, check your data and systems, and record a baseline: time, errors, and cost.', get: 'Opportunity assessment and a prioritized roadmap' },
  { icon: FlaskConical, step: 'Pilot', title: 'Prove it on real work', text: 'We build a small working version and test it on your real examples, including the messy ones. Then we compare the results with the baseline.', get: 'A working pilot and an evaluation report', gate: 'Decision point: scale, adjust, or stop. Your call, backed by numbers.' },
  { icon: Rocket, step: 'Scale', title: 'Put it into daily work', text: 'We connect it to your systems, add review steps, access controls, and a manual fallback, then train each role on how to use and check it.', get: 'A production solution, documentation, and training' },
  { icon: TrendingUp, step: 'Improve', title: 'Keep it accurate and useful', text: 'We track accuracy, adoption, and running costs, fix what drifts, and pick the next workflow worth improving.', get: 'Regular performance reviews and an updated roadmap' },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="how" className="relative px-4 py-24">
      <div className="container mx-auto max-w-5xl">
        <motion.div {...fadeUp} className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 font-mono text-sm text-primary">How it works</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Start small. <span className="gradient-text">Prove it. Then scale.</span></h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Four stages, each with a clear deliverable. You never commit to a big rollout before you have seen it work on your own data.</p>
        </motion.div>

        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-border sm:left-1/2" aria-hidden="true" />
          <motion.div style={{ scaleY: progress }} className="absolute bottom-0 left-6 top-0 w-px origin-top bg-gradient-to-b from-primary via-primary to-primary/30 shadow-[0_0_12px_var(--primary)] sm:left-1/2" aria-hidden="true" />

          <ol className="space-y-14">
            {phases.map((p, i) => {
              const right = i % 2 === 1
              return <li key={p.step} className="relative">
                <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-30% 0px' }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="absolute left-6 top-6 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border border-primary/50 bg-background text-primary shadow-lg shadow-primary/20 sm:left-1/2">
                  <p.icon className="h-5 w-5" />
                </motion.span>
                <motion.div initial={{ opacity: 0, x: right ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-20% 0px' }} transition={{ duration: 0.7, ease }}
                  className={`ml-16 sm:ml-0 sm:w-[calc(50%-3rem)] ${right ? 'sm:ml-auto' : ''}`}>
                  <div className="glass rounded-3xl p-6 sm:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">0{i + 1} · {p.step}</p>
                    <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                    <p className="mt-4 rounded-xl bg-primary/[0.08] px-3 py-2 text-sm"><span className="font-semibold text-primary">You get: </span>{p.get}</p>
                  </div>
                  {p.gate && <div className="mt-4 flex items-start gap-2 rounded-2xl border border-dashed border-amber-400/50 bg-amber-400/[0.06] px-4 py-3 text-sm">
                    <GitBranch className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />{p.gate}
                  </div>}
                </motion.div>
              </li>
            })}
          </ol>
        </div>

        <motion.div {...fadeUp} className="mt-16 text-center">
          <a href={enquiryLink('approach')} className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5">
            Start with a discovery call
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
