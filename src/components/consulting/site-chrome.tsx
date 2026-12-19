import Link from 'next/link'
import { site } from '@/data/site'
import { enquiryReady } from '@/lib/enquiries'
import { BookingLink, MobileNavigation } from './site-actions'

export const navigation = [
  { href: '/#services', label: 'Services' },
  { href: '/#work', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/#about', label: 'About' },
]

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link href="/" className="wordmark">
          <span className="wordmark-type">{site.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <BookingLink source="navigation" url={site.bookingUrl} measure={enquiryReady} className="button header-booking" />
        <MobileNavigation links={navigation} />
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <p className="footer-brand">{site.name}<span>Ahmedabad, India</span></p>
        <nav aria-label="Footer navigation" className="footer-nav">
          <Link href="/checklist">AI readiness checklist</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  )
}

export function MobileBooking() {
  return (
    <div className="mobile-booking">
      <BookingLink source="navigation" url={site.bookingUrl} measure={enquiryReady} className="button" />
    </div>
  )
}
