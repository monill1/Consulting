import { ArrowUpRight, Bot, ChartNoAxesCombined, Compass, GraduationCap, Plug, Workflow } from 'lucide-react'
import { enquiryLink, services } from '@/data/consulting'

const icons = [Compass, Workflow, Bot, ChartNoAxesCombined, GraduationCap, Plug]

export function Services() {
  return (
    <section id="services" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-4xl font-semibold tracking-tight sm:text-5xl">What we do</h2>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index]
            return (
              <a key={service.id} href={enquiryLink('services', service.id)} className="group flex flex-col bg-card p-6 transition-colors hover:bg-muted focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary sm:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <Icon aria-hidden className="size-5 text-primary" />
                  <ArrowUpRight aria-hidden className="size-4 text-muted-foreground group-hover:text-primary" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
