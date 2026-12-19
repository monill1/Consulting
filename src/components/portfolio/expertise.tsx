'use client'

import { enquiryLink } from '@/data/consulting'
import { motion } from 'framer-motion'
import { ArrowUpRight, Braces, BrainCircuit, ChartNoAxesCombined, Layers3 } from 'lucide-react'

const expertise = [
  {
    icon: BrainCircuit,
    eyebrow: 'Discovery',
    title: 'Choose what to improve',
    description: 'Review how work gets done today and pick one outcome to measure.',
    deliverable: 'A prioritized plan.',
  },
  {
    icon: Braces,
    eyebrow: 'Pilot',
    title: 'Test on real work',
    description: 'Run a small trial with your team. Compare time, quality, and cost.',
    deliverable: 'A working pilot and rollout plan.',
  },
  {
    icon: ChartNoAxesCombined,
    eyebrow: 'Rollout',
    title: 'Launch and train your team',
    description: 'Connect the tools, train staff, and review how well the solution works.',
    deliverable: 'A live solution, training, and a handover guide.',
  },
]

const delivery = expertise.map(({ eyebrow }) => eyebrow)

export function Expertise() {
  return (
    <section id="expertise" className="relative px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="glass-strong relative overflow-hidden rounded-[2rem] border border-border/80 shadow-2xl shadow-black/10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_14%,oklch(0.75_0.18_162/0.13),transparent_32%),radial-gradient(circle_at_5%_100%,oklch(0.68_0.18_285/0.09),transparent_38%)]" />
          <div className="absolute inset-0 bg-grid opacity-20" />

          <div className="relative grid lg:grid-cols-[0.82fr_1.18fr]">
            <div className="flex flex-col border-b border-border/60 p-8 sm:p-12 lg:border-b-0 lg:border-r lg:p-14">
              <div className="mb-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="h-px w-8 bg-primary" />
                Approach
              </div>

              <h2 className="max-w-xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Start small. <span className="gradient-text">Expand when it works.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                We agree on what success looks like before we build.
              </p>

              <div className="mt-10 border-y border-border/60 py-6">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Engagement stages</p>
                <div className="flex flex-wrap items-center gap-y-3">
                  {delivery.map((item, index) => (
                    <div key={item} className="flex items-center">
                      <span className="text-sm font-medium text-foreground">{item}</span>
                      {index < delivery.length - 1 && <span className="mx-3 text-primary/60">/</span>}
                    </div>
                  ))}
                </div>
              </div>

              <a href={enquiryLink('approach')} className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-transform hover:-translate-y-0.5">
                Request a discovery call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="mb-6 flex items-center gap-3">
                <Layers3 className="h-4 w-4 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">What happens at each stage</p>
                <span className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent sm:block" />
              </div>

              <div className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-background/30 backdrop-blur-md">
                {expertise.map(({ icon: Icon, eyebrow, title, description, deliverable }, index) => (
                  <motion.article
                    key={title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="group relative p-6 transition-colors hover:bg-primary/[0.035] sm:p-7"
                  >
                    <div className="flex gap-4 sm:gap-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/80">{eyebrow}</p>
                        <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                        <p className="mt-3 text-sm leading-relaxed"><span className="font-semibold text-primary">You receive</span> {deliverable}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/[0.06] px-5 py-4">
                <p className="text-sm leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Data and oversight.</span> We agree who can access data, what needs human review, and how to handle errors.</p>
                <a href="#projects" aria-label="See examples" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
