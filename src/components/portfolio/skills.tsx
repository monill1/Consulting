'use client'

import { motion } from 'framer-motion'

const capabilities = [
  ['Generative AI', 'LLM APIs, retrieval-augmented generation (RAG), source citations'],
  ['AI engineering', 'LangChain, LangGraph, AI agents with approval steps'],
  ['Data engineering', 'Python, SQL, PostgreSQL'],
  ['Business intelligence', 'Power BI, Tableau, forecasting'],
  ['Cloud and deployment', 'AWS, Docker'],
  ['Applications and integrations', 'FastAPI, React, REST APIs, ERP and CRM integrations'],
]
const TECHNOLOGIES = ['LLM APIs', 'RAG', 'LangGraph', 'Python', 'PostgreSQL', 'Power BI', 'Docker', 'AWS', 'FastAPI', 'React']

export function Skills() {
  const marqueeItems = [...TECHNOLOGIES, ...TECHNOLOGIES]
  return <section id="skills" className="relative py-24 px-4 overflow-hidden">
    <div className="container mx-auto max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} className="text-center mb-14">
        <p className="text-primary text-sm font-mono mb-3">Technology</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Technology built around your business</h2>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">We select tools based on your existing systems, security needs, operating costs, and what your team can maintain.</p>
      </motion.div>
      <div className="relative mb-10" aria-hidden="true">
        <div className="absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-background to-transparent z-10" /><div className="absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-3 animate-marquee whitespace-nowrap motion-reduce:animate-none">{marqueeItems.map((item, i) => <span key={`${item}-${i}`} className="px-5 py-2.5 rounded-full glass text-sm font-medium">{item}</span>)}</div>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map(([name, items]) => <div key={name} className="glass rounded-2xl p-4">
          <dt className="text-sm font-semibold">{name}</dt>
          <dd className="mt-1 text-sm text-muted-foreground">{items}</dd>
        </div>)}
      </dl>
    </div>
  </section>
}
