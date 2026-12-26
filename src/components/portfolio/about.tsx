import { site } from '@/data/site'

export function About() {
  return (
    <section id="about" className="border-t border-border px-5 py-12">
      <div className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-[1fr_2fr] sm:gap-8">
        <h2 className="text-xl font-semibold tracking-tight">Founder-led AI consulting</h2>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Work directly with the person designing and building your solution. {site.availability}.
        </p>
      </div>
    </section>
  )
}
