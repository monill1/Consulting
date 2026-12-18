'use client'

import { motion } from 'framer-motion'
import type { Profile } from '@/hooks/use-portfolio-data'

const TECHNOLOGIES = ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'Power BI', 'Docker', 'AWS', 'React']

export function Skills({ profile: _profile }: { profile: Profile | null }) {
  const marqueeItems = [...TECHNOLOGIES, ...TECHNOLOGIES]
  return <section id="skills" className="relative py-24 px-4 overflow-hidden">
    <div className="container mx-auto max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-14">
        <p className="text-primary text-sm font-mono mb-3">05 / Technologies</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Tools that fit the job</h2>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">We look at what your team already uses and whether an existing tool can do the job. When you need something custom, we build it to fit your systems.</p>
      </motion.div>
      <div className="relative mb-10">
        <div className="absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-background to-transparent z-10" /><div className="absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-3 animate-marquee whitespace-nowrap">{marqueeItems.map((item, i) => <span key={`${item}-${i}`} className="px-5 py-2.5 rounded-full glass text-sm font-medium">{item}</span>)}</div>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center gap-3">
        {TECHNOLOGIES.map(item => <span key={item} className="px-5 py-3 rounded-xl glass text-sm font-medium hover:-translate-y-1 hover:border-primary/40 hover:text-primary transition-all">{item}</span>)}
      </motion.div>
    </div>
  </section>
}
