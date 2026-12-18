'use client'

import { ArrowUp } from 'lucide-react'
import type { Profile } from '@/hooks/use-portfolio-data'

export function Footer({ profile }: { profile: Profile | null }) {
  const name = profile?.name || 'AI Consulting'
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border/40 mt-auto">
      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono">©</span>
            <span>{year}</span>
            <span>·</span>
            <span>{name}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:flex items-center gap-1">
              AI strategy, implementation, and training
            </span>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            Back to top
            <span className="w-7 h-7 rounded-full glass flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
