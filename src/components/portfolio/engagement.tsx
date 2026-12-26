'use client'

import { motion } from 'framer-motion'
import { ClipboardList, FlaskConical, LifeBuoy, Rocket } from 'lucide-react'
import { engagementFormats } from '@/data/consulting'
import { ease, fadeUp } from './motion-utils'

const icons = [ClipboardList, FlaskConical, Rocket, LifeBuoy]

export function Engagement() {
  return (
    <section id="engage" className="relative px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.div {...fadeUp} className="mb-14 max-w-3xl">
          <p className="mb-3 font-mono text-sm text-primary">Ways to work with us</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Clear scope. <span className="gradient-text">Fixed fees. No surprises.</span></h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Join at the stage that fits. Most clients start with an assessment or a pilot. Scope, fee, and any ongoing software costs are agreed before work begins.</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-border lg:block" aria-hidden="true">
            <motion.div className="h-full origin-left bg-primary" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1.6, ease }} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementFormats.map((f, i) => {
              const Icon = icons[i]
              return <motion.article key={f.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease }} whileHover={{ y: -6 }}
                className="relative flex flex-col">
                <span className="relative z-10 mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl border border-primary/40 bg-background text-primary shadow-lg shadow-primary/15">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                </span>
                <div className="glass flex flex-1 flex-col rounded-3xl p-6 transition-colors hover:border-primary/40">
                  <p className="text-xs font-medium text-primary">{f.format}</p>
                  <h3 className="mt-1.5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                  <dl className="mt-auto space-y-2 border-t border-border/60 pt-4 text-sm">
                    <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Best for</dt><dd className="font-medium">{f.bestFor}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">You walk away with</dt><dd className="font-medium">{f.outcome}</dd></div>
                  </dl>
                </div>
              </motion.article>
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
