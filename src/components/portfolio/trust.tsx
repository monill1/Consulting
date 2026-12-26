'use client'

import { motion } from 'framer-motion'
import { BookOpenCheck, FileSearch, KeyRound, LineChart, ShieldCheck, UserCheck } from 'lucide-react'
import { ease, fadeUp, useLive } from './motion-utils'

const pillars = [
  { icon: KeyRound, title: 'Your data, your rules', text: 'We agree what the system may use, where it is stored, who can see it, and how long it is kept. Access follows your existing permissions.' },
  { icon: UserCheck, title: 'People approve what matters', text: 'Payments, customer replies, and other important actions wait for a person. You decide where the approval gates go.' },
  { icon: FileSearch, title: 'Answers show their sources', text: 'Assistants link to the document they used, so anyone can check an answer in seconds instead of trusting it blindly.' },
  { icon: LineChart, title: 'Measured before it scales', text: 'Every pilot is tested against agreed pass/fail measures on real and messy examples, not a polished demo.' },
  { icon: BookOpenCheck, title: 'No lock-in', text: 'You own what we build for you. Documentation, handover, and training mean your team can run it without us.' },
]

export function Trust() {
  const { ref, live } = useLive<HTMLDivElement>()
  return (
    <section id="trust" className="relative px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,oklch(0.75_0.18_162/0.14),transparent_40%)]" aria-hidden="true" />
          <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div {...fadeUp}>
              <p className="mb-3 font-mono text-sm text-primary">Responsible AI</p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">AI you can <span className="gradient-text">trust and check.</span></h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">AI can be confidently wrong. We design for that from day one, so mistakes are caught by the process, not by your customers.</p>
              <div ref={ref} className="relative mx-auto mt-10 grid h-44 w-44 place-items-center lg:mx-0" aria-hidden="true">
                {[0, 1, 2].map(r => <motion.span key={r} className="absolute inset-0 rounded-full border border-primary/40"
                  animate={live ? { scale: [0.55, 1.15], opacity: [0.8, 0] } : { scale: 0.8, opacity: 0.3 }}
                  transition={{ duration: 3, repeat: Infinity, delay: r, ease: 'easeOut' }} />)}
                <span className="grid h-24 w-24 place-items-center rounded-3xl border border-primary/50 bg-background/80 text-primary shadow-[0_0_50px_-8px_var(--primary)]">
                  <ShieldCheck className="h-11 w-11" />
                </span>
              </div>
            </motion.div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => <motion.li key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay: i * 0.08, ease }}
                className={`rounded-2xl border border-border/60 bg-background/40 p-5 ${i === pillars.length - 1 ? 'sm:col-span-2' : ''}`}>
                <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><p.icon className="h-5 w-5" /></span>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </motion.li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
