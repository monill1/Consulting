import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-5 pb-20 pt-16 sm:px-8">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-primary hover:underline"><ArrowLeft className="h-4 w-4" />Back to home</Link>
      <article className="glass rounded-3xl p-6 sm:p-10">
        <h1 className="mb-7 text-3xl font-bold sm:text-4xl">{title}</h1>
        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base [&_h2]:mb-1 [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:underline">{children}</div>
      </article>
    </main>
  )
}
