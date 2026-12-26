import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { site } from '@/data/site'

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-border/40">
      <div className="container mx-auto grid max-w-6xl gap-6 px-4 pb-24 pt-10 sm:grid-cols-[1fr_auto] sm:pb-20">
        <div>
          <p className="font-semibold">{site.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">AI strategy, intelligent systems, and workforce development</p>
          <p className="mt-2 text-sm text-muted-foreground">{site.location} · {site.availability}</p>
          <a href={`mailto:${site.email}`} className="mt-2 inline-block break-all text-sm text-muted-foreground hover:text-primary">{site.email}</a>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground sm:justify-end sm:self-start">
          {site.linkedinUrl && <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Company LinkedIn</a>}
          <Link href="/privacy" className="hover:text-primary">Privacy policy</Link>
          <Link href="/terms" className="hover:text-primary">Website terms</Link>
          <a href="#home" className="inline-flex items-center gap-1 hover:text-primary"><ArrowUp aria-hidden="true" className="h-4 w-4" />Back to top</a>
        </div>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}
