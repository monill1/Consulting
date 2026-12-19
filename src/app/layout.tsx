import type { Metadata } from 'next'
import './globals.css'
import { MobileBooking, SiteFooter, SiteHeader } from '@/components/consulting/site-chrome'
import { SiteMetrics } from '@/components/portfolio/site-metrics'
import { homeDescription } from '@/data/minimal-site'
import { site } from '@/data/site'
import { enquiryReady } from '@/lib/enquiries'

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: homeDescription,
  metadataBase: new URL(site.url),
  openGraph: { siteName: site.name, type: 'website', description: homeDescription },
  twitter: { card: 'summary_large_image', description: homeDescription },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBooking />
        {enquiryReady && <SiteMetrics />}
      </body>
    </html>
  )
}
