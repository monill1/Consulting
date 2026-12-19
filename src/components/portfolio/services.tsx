'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, ChartNoAxesCombined, Cloud, Database, GraduationCap, Workflow } from 'lucide-react'

import { engagementFormats, enquiryLink, services, workforceExamples } from '@/data/consulting'

const icons = [Database, Workflow, Bot, ChartNoAxesCombined, GraduationCap, Cloud]

export function Services() {
  return <section id="services" className="relative py-24 px-4 overflow-hidden">
    <div className="container mx-auto max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mb-14">
        <p className="text-primary text-sm font-mono mb-3">Services</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">From AI strategy <span className="gradient-text">to daily operations</span></h2>
        <p className="text-muted-foreground text-lg leading-relaxed">Start with one workflow or plan a wider rollout. We help you decide what to change, build the solution, and give your team the skills to run it.</p>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((group, index) => {
          const Icon = icons[index]
          return <motion.article key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: index * .07 }} whileHover={{ y: -6 }} className="group glass rounded-3xl p-6 hover:border-primary/40 transition-colors">
          <div className="flex justify-between items-start mb-7"><span className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><Icon className="h-5 w-5" /></span><a href={enquiryLink('services', group.id)} aria-label={`Enquire about ${group.title}`} className="rounded-lg p-2 -m-2 focus-visible:outline-primary"><ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" /></a></div>
          <h3 className="text-xl font-semibold mb-2">{group.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mb-5">{group.text}</p>
          <ul className="space-y-2">{group.offerings.map(service => <li key={service} className="text-sm flex gap-2"><span className="text-primary">•</span>{service}</li>)}</ul>
        </motion.article>
        })}
      </div>

      <div className="glass mt-12 rounded-3xl p-6 sm:p-9">
        <h3 className="text-2xl font-semibold">Build AI skills across your business</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">Give each team practice on the tasks it owns. Follow up with adoption reviews and coaching as workflows change.</p>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {workforceExamples.map(([role, example]) => <div key={role}><dt className="text-sm font-semibold">{role}</dt><dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{example}</dd></div>)}
        </dl>
      </div>

      <div className="mt-14">
        <h3 className="mb-6 text-2xl font-semibold">Ways to work with us</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engagementFormats.map(item => <article key={item.title} className="glass rounded-2xl p-5">
            <p className="mb-2 text-xs font-medium text-primary">{item.format}</p>
            <h4 className="font-semibold">{item.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </article>)}
        </div>
      </div>
    </div>
  </section>
}
