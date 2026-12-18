'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Award } from 'lucide-react'

const JOURNEY = [
  { year: '2023 — Present', title: 'Freelance Data Analyst', org: 'Remote · India', icon: Briefcase, description: 'Delivering end-to-end analytics solutions with Python, SQL, Excel, and Power BI—from automated data pipelines and validation to interactive dashboards and business KPI reporting.' },
  { year: 'Jul 2024 — Feb 2025', title: 'Python Developer (AI/ML) Intern', org: 'Brainer Hub · Ahmedabad', icon: Briefcase, description: 'Built scalable Python backends and REST APIs, optimized SQL workflows, created stakeholder-ready visualizations, and improved reliability through debugging and performance tuning.' },
  { year: 'Jan 2024 — Mar 2024', title: 'Data Support Executive', org: 'Advantmed India LLP · Ahmedabad', icon: Briefcase, description: 'Analyzed healthcare insurance data with Excel and SQL, improved data quality, supported preventive-care decisions, and optimized Nurse Practitioner visit routes.' },
  { year: '2022 — 2023', title: 'PG Diploma in Data Science', org: 'IIIT Bangalore · CGPA 3.57/4.0', icon: GraduationCap, description: 'Advanced study in data science, statistics, machine learning, analytics, and practical problem solving.' },
  { year: '2016 — 2021', title: 'Bachelor of Engineering', org: 'L.J. Institute of Engineering & Technology · 8.03/10', icon: GraduationCap, description: 'Engineering foundation developed in Ahmedabad, Gujarat.' },
]

const CERTS = ['Python & SQL — DataCamp / HackerRank / CodeChef', 'Fundamentals of Digital Marketing — Google', 'Data Analytics & Visualization — Accenture']

export function Experience() {
  return <section id="experience" className="relative py-24 px-4">
    <div className="container mx-auto max-w-5xl">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <p className="text-primary text-sm font-mono mb-3">04 / Journey</p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Experience &amp; education</h2>
      </motion.div>
      <div className="grid lg:grid-cols-[1.5fr_.8fr] gap-6">
        <div className="space-y-4">
          {JOURNEY.map((item, i) => <motion.article key={item.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }} className="glass rounded-2xl p-5 flex gap-4 hover:border-primary/30 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><item.icon className="h-5 w-5" /></div>
            <div><p className="text-xs font-mono text-primary mb-1">{item.year}</p><h3 className="font-semibold text-lg">{item.title}</h3><p className="text-sm text-foreground/70 mb-2">{item.org}</p><p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p></div>
          </motion.article>)}
        </div>
        <motion.aside initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-strong rounded-3xl p-6 h-fit lg:sticky lg:top-24">
          <Award className="h-7 w-7 text-primary mb-4" /><h3 className="text-xl font-semibold mb-5">Certifications</h3>
          <div className="space-y-4">{CERTS.map((cert) => <div key={cert} className="border-l-2 border-primary/40 pl-4 text-sm text-muted-foreground leading-relaxed">{cert}</div>)}</div>
        </motion.aside>
      </div>
    </div>
  </section>
}
