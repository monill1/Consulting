import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { enquiryLink } from '@/data/consulting'
import { WorkflowDemo } from './workflow-demo'

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-border px-5 pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,color-mix(in_oklch,var(--primary)_12%,transparent),transparent_60%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-medium text-primary">AI consulting for growing businesses</p>
          <h1 className="text-[clamp(2.9rem,6.2vw,5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
            Less busywork.<br /><span className="text-primary">More time for your business.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We automate repetitive tasks, build AI assistants, and train your team. Start with one task. See what improves.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild size="lg" className="h-12 rounded-full px-6">
              <a href={enquiryLink('hero')}>Request a discovery call <ArrowUpRight aria-hidden /></a>
            </Button>
            <a href="#services" className="inline-flex items-center gap-2 rounded-sm text-sm font-medium hover:text-primary focus-visible:outline-2">
              See what we do <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Find the right task. Test it. Build on what works.</p>
        </div>
        <WorkflowDemo />
      </div>
    </section>
  )
}
