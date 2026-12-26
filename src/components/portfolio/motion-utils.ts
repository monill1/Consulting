'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/** True while the element is on screen and the visitor allows motion. */
export function useLive<T extends Element>() {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { margin: '-10% 0px' })
  const reduce = useReducedMotion()
  return { ref, live: inView && !reduce, reduce: !!reduce }
}

/** Cycles 0..count-1 every `ms` while `live`. Holds the last step when paused. */
export function useStepper(count: number, ms: number, live: boolean, initial = 0) {
  const [step, setStep] = useState(initial)
  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setStep(s => (s + 1) % count), ms)
    return () => clearInterval(t)
  }, [count, ms, live])
  return [step, setStep] as const
}

export const ease = [0.22, 1, 0.36, 1] as const

export const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease },
}
