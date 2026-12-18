'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, ChartNoAxesCombined, Cloud, Database, GraduationCap, Workflow } from 'lucide-react'

const groups = [
  { icon: Database, title: 'AI Strategy & Tool Selection', text: 'Decide where AI could help, which tools fit your team, and what to test first.', services: ['Review how your team works', 'Compare tools and costs', 'Plan a small first project'] },
  { icon: Workflow, title: 'Workflow Automation', text: 'Cut down repetitive work across sales, customer support, finance, and operations.', services: ['Route enquiries and approvals', 'Move data between tools', 'Process forms and invoices'] },
  { icon: Bot, title: 'AI Assistants & Chatbots', text: 'Help employees find answers in company guides and give customers a quicker way to get help.', services: ['Company knowledge assistants', 'Customer support chatbots', 'Hand off to a person when needed'] },
  { icon: ChartNoAxesCombined, title: 'Data & Reporting', text: 'Bring information from different systems together so your team can see what is changing and where to act.', services: ['Sales and service dashboards', 'Recurring reports', 'Demand and workload forecasts'] },
  { icon: GraduationCap, title: 'Employee AI Training', text: 'Help new hires practice key tasks, existing staff use AI in daily work, and managers coach their teams.', services: ['New-hire onboarding', 'Workshops for each role', 'Check AI outputs and handle errors'] },
  { icon: Cloud, title: 'Custom Solutions & Integrations', text: 'Build tools that fit the way you work and connect them to the systems your team already uses.', services: ['Internal tools and prototypes', 'Connect apps and data', 'Handover and ongoing support'] },
]

export function Services() {
  return <section id="services" className="relative py-24 px-4 overflow-hidden">
    <div className="container mx-auto max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mb-14">
        <p className="text-primary text-sm font-mono mb-3">01 / Services</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">How we can <span className="gradient-text">help your business</span></h2>
        <p className="text-muted-foreground text-lg leading-relaxed">Whether you’re exploring AI for the first time or have a project in mind, we can help you choose an approach, build it, and bring your team up to speed.</p>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((group, index) => <motion.article key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: index * .07 }} whileHover={{ y: -6 }} className="group glass rounded-3xl p-6 hover:border-primary/40 transition-colors">
          <div className="flex justify-between items-start mb-7"><span className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><group.icon className="h-5 w-5" /></span><ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" /></div>
          <h3 className="text-xl font-semibold mb-2">{group.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mb-5">{group.text}</p>
          <ul className="space-y-2">{group.services.map(service => <li key={service} className="text-sm flex gap-2"><span className="text-primary">•</span>{service}</li>)}</ul>
        </motion.article>)}
      </div>
    </div>
  </section>
}
