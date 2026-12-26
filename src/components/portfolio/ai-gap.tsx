'use client'

import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, X, Check } from 'lucide-react'
import { aiStats, stallReasons } from '@/data/consulting'
import { ease, fadeUp } from './motion-utils'

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: v => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}` } })
    return () => controls.stop()
  }, [inView, reduce, value, suffix])
  return <span ref={ref} className="tabular-nums">{reduce ? value : 0}{suffix}</span>
}

export function AiGap() {
  return (
    <section id="why" className="relative px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.div {...fadeUp} className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 font-mono text-sm text-primary">Why this matters</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Everyone is trying AI. <span className="gradient-text">Few are getting results.</span></h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">The technology works. What usually fails is the choice of problem, the connection to real systems, and the people who are expected to use it.</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiStats.map((stat, i) => (
            <motion.figure key={stat.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: i * 0.08, ease }}
              className="glass group relative overflow-hidden rounded-3xl p-6">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
              <p className="text-5xl font-bold tracking-tight text-primary"><CountUp value={stat.value} suffix={stat.suffix} /></p>
              <div className="my-4 h-1.5 overflow-hidden rounded-full bg-muted/60">
                <motion.div className="h-full origin-left rounded-full bg-primary" initial={{ scaleX: 0 }} whileInView={{ scaleX: stat.value / 100 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.2 + i * 0.08, ease: 'easeOut' }} />
              </div>
              <figcaption className="text-sm leading-relaxed text-foreground/90">{stat.label}</figcaption>
              <a href={stat.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline">{stat.source}</a>
            </motion.figure>
          ))}
        </div>

        <motion.div {...fadeUp} className="glass-strong mt-12 overflow-hidden rounded-[2rem] p-6 sm:p-10">
          <div className="mb-8 grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Why AI projects stall</p>
            <span className="hidden w-8 sm:block" />
            <p className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:block">What we do instead</p>
          </div>
          <ul className="space-y-4">
            {stallReasons.map(([problem, fix], i) => (
              <li key={problem} className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: i * 0.15, ease }}
                  className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-4 py-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-destructive/15 text-destructive"><X className="h-4 w-4" /></span>
                  <span className="relative text-sm text-muted-foreground">
                    {problem}
                    <motion.span aria-hidden="true" className="absolute left-0 top-1/2 h-px w-full origin-left bg-muted-foreground/60" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }} />
                  </span>
                </motion.div>
                <motion.span initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.7 + i * 0.15 }} className="mx-auto text-primary">
                  <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
                </motion.span>
                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: 0.85 + i * 0.15, ease }}
                  className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/[0.07] px-4 py-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/20 text-primary"><Check className="h-4 w-4" /></span>
                  <span className="text-sm font-medium">{fix}</span>
                </motion.div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
