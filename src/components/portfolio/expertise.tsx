import { ArrowUpRight } from 'lucide-react'
import { deliveryStages, enquiryLink } from '@/data/consulting'

export function Expertise() {
  return (
    <section id="expertise" className="border-y border-border bg-card/55 px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">How we work</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8">
          {deliveryStages.map((stage, index) => (
            <li key={stage.title} className="border-t border-primary/45 pt-5">
              <span aria-hidden className="mb-4 flex size-9 items-center justify-center rounded-full bg-primary/10 font-mono text-sm text-primary">0{index + 1}</span>
              <h3 className="text-xl font-semibold tracking-tight">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
              <p className="mt-4 text-sm"><span className="font-medium">You get: </span>{stage.deliverable}</p>
            </li>
          ))}
        </ol>
        <a href={enquiryLink('approach')} className="mt-8 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2">
          Talk through your first project <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  )
}
