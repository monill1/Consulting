import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { site } from '@/data/site'
import { enquiryReady } from '@/lib/enquiries'
import { BookingLink } from './site-actions'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, site.url).href
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, siteName: site.name, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function ContentPage({ title, intro, children, backHref = '/', backLabel = 'Home', booking = false }: {
  title: string; intro?: string; children: ReactNode; backHref?: string; backLabel?: string; booking?: boolean
}) {
  return (
    <main id="main-content" className="site-shell content-page" tabIndex={-1}>
      <Link className="back-link" href={backHref}><span aria-hidden="true">←</span> {backLabel}</Link>
      <h1>{title}</h1>
      {intro && <p className="lead">{intro}</p>}
      <div className="prose">{children}</div>
      {booking && <BookingLink source="services" url={site.bookingUrl} measure={enquiryReady} className="button content-booking" />}
    </main>
  )
}
