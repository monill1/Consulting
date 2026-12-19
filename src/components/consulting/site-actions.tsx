'use client'

import { useRef } from 'react'
import type { EnquirySource } from '@/data/consulting'
import { recordEvent } from '@/lib/site-metrics'

const DISCOVERY_LABEL = 'Book a discovery call'

export function BookingLink({ source, url, measure, className }: {
  source: EnquirySource; url?: string; measure: boolean; className?: string
}) {
  return (
    <a
      className={className}
      href={url ?? '/#contact'}
      onClick={() => {
        if (!measure) return
        if (url) recordEvent('booking-click')
        else {
          try { sessionStorage.setItem('consulting:form-source', source) } catch {}
        }
      }}
    >{DISCOVERY_LABEL}</a>
  )
}

export function MobileNavigation({ links }: { links: readonly { href: string; label: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)
  return (
    <details className="mobile-menu" ref={menu} onKeyDown={event => {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false
        trigger.current?.focus()
      }
    }}>
      <summary ref={trigger} aria-label="Navigation menu" className="menu-toggle">
        <span aria-hidden="true" />
      </summary>
      <nav aria-label="Mobile navigation">
        {links.map(item => <a key={item.href} href={item.href} onClick={() => {
          if (menu.current) menu.current.open = false
        }}>{item.label}</a>)}
      </nav>
    </details>
  )
}
