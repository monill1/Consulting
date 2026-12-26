'use client'

import { useEffect, useRef } from 'react'
import { getChannel, recordEvent } from '@/lib/site-metrics'

export function SiteMetrics() {
  const recorded = useRef(false)
  useEffect(() => {
    if (recorded.current) return
    recorded.current = true
    getChannel()
    try {
      if (sessionStorage.getItem('consulting:visit')) return
      sessionStorage.setItem('consulting:visit', '1')
    } catch {}
    recordEvent('visit')
  }, [])
  return null
}

