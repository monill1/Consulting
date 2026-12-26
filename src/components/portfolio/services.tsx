'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, ChartNoAxesCombined, Compass, GraduationCap, Network, Workflow } from 'lucide-react'
import { enquiryLink, services } from '@/data/consulting'
import { serviceScenes } from './service-scenes'
import { fadeUp } from './motion-utils'

const icons = { strategy: Compass, automation: Workflow, assistants: Bot, custom: Network, reporting: ChartNoAxesCombined, training: GraduationCap } as const

export function Services() {
  return <section id="services" className="relative overflow-hidden px-4 py-24">
    <div className="container mx-auto max-w-6xl">
      <motion.div {...fadeUp} className="mb-14 max-w-3xl">
        <p className="mb-3 font-mono text-sm text-primary">What we do</p>
        <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-5xl">Six ways we put AI <span className="gradient-text">to work for you</span></h2>
        <p className="text-lg leading-relaxed text-muted-foreground">From deciding where to start, to building the solution, to training the people who use it. Each card shows what the service does in practice.</p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[service.id]
          const Scene = serviceScenes[service.id]
          return <motion.article key={service.id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: (index % 3) * 0.08 }} whileHover={{ y: -6 }}
            className="group glass flex flex-col rounded-3xl p-5 transition-colors hover:border-primary/40">
            <Scene />
            <div className="mt-5 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                <h3 className="text-lg font-semibold leading-tight">{service.title}</h3>
              </div>
              <a href={enquiryLink('services', service.id)} aria-label={`Enquire about ${service.title}`} className="-m-2 rounded-lg p-2">
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
              </a>
            </div>
            <p className="mt-4 font-medium leading-snug">{service.outcome}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
            <ul className="mt-4 space-y-1.5">
              {service.offerings.map(o => <li key={o} className="flex gap-2 text-sm"><span className="text-primary">•</span>{o}</li>)}
            </ul>
            <p className="mt-auto pt-5 text-sm"><span className="block border-t border-border/60 pt-4"><span className="font-semibold text-primary">You get: </span>{service.deliverable}</span></p>
          </motion.article>
        })}
      </div>
    </div>
  </section>
}
