'use client'

import { useEffect, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { MapPin, Mail, Coffee, Code2, Rocket, Heart } from 'lucide-react'
import type { Profile } from '@/hooks/use-portfolio-data'
import { enquiryLink, industries } from '@/data/consulting'
import { cn } from '@/lib/utils'

const ENGAGEMENT_STEPS = [
  { icon: Coffee, label: 'Identify opportunities', value: 'Discover' },
  { icon: Code2, label: 'Validate the solution', value: 'Design' },
  { icon: Rocket, label: 'Deploy and integrate', value: 'Implement' },
  { icon: Heart, label: 'Coach and improve', value: 'Evolve' },
]

const STAGE_MS = 3200

export function About({ profile }: { profile: Profile | null }) {
  const bio = profile?.bioLong || profile?.bio || ''
  const name = profile?.name || 'AI Consulting'
  const location = profile?.location || 'Earth'
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (paused || reduceMotion) return
    const t = setInterval(() => setActive((i) => (i + 1) % ENGAGEMENT_STEPS.length), STAGE_MS)
    return () => clearInterval(t)
  }, [paused, reduceMotion])

  return (
    <section id="about" className="relative overflow-x-clip px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="mb-16 text-center">
          <p className="mb-3 font-mono text-sm text-primary">About</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Your AI strategy and implementation partner</h2>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, x: -36, scale: 0.97 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-2">
            <div className="relative">
              <motion.div aria-hidden="true" animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.97, 1.035, 0.97] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-primary/30 via-transparent to-indigo-500/25 blur-2xl" />
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-transparent shadow-2xl shadow-black/20">
                {profile?.avatarUrl ? <img src={profile.avatarUrl} alt={name} className="h-full w-full object-cover" /> : <AiEngine active={active} onSelect={setActive} />}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }} className="space-y-5 lg:col-span-3">
            <h3 className="text-2xl font-semibold sm:text-3xl">Independent and <span className="gradient-text">founder-led</span></h3>
            <div className="space-y-4 leading-relaxed text-muted-foreground">{bio.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="flex flex-wrap gap-4 pt-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" />{location} · Available for international engagements</div>
              <div className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4 text-primary" /><a href={enquiryLink('approach')}>Request a discovery call</a></div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-6 sm:grid-cols-4" onMouseLeave={() => setPaused(false)}>
              {ENGAGEMENT_STEPS.map((stat, index) => {
                const isActive = index === active
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                    onMouseEnter={() => { setPaused(true); setActive(index) }}
                    className={cn(
                      'glass relative overflow-hidden rounded-2xl p-4 text-center transition-[border-color,box-shadow] duration-500',
                      isActive ? 'border-primary/45 shadow-lg shadow-primary/10' : 'hover:shadow-lg hover:shadow-primary/5',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-step-glow"
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.75_0.18_162/0.18),transparent_70%)]"
                        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                      />
                    )}
                    <stat.icon className={cn('relative mx-auto mb-2 h-5 w-5 transition-colors', isActive ? 'text-primary' : 'text-primary/70')} />
                    <div className="relative text-lg font-bold sm:text-xl">{stat.value}</div>
                    <div className="relative mt-1 text-xs text-muted-foreground">{stat.label}</div>
                    {isActive && !paused && (
                      <motion.span
                        key={`progress-${active}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: STAGE_MS / 1000, ease: 'linear' }}
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary/80"
                      />
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
        <div className="mt-14">
          <h3 className="mb-3 text-2xl font-semibold">How AI can help in your industry</h3>
          <p className="mb-6 text-sm text-muted-foreground">Common starting points for a discovery conversation.</p>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(item => <div key={item.id} className="glass rounded-2xl p-5">
              <dt className="font-semibold">{item.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
            </div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

// ── Animated "AI engine" ──────────────────────────────────────────────

const C = 250
const STAGE_R = 168
// Discover (top), Design (right), Implement (bottom), Evolve (left)
const STAGE_POS = [
  [C, C - STAGE_R],
  [C + STAGE_R, C],
  [C, C + STAGE_R],
  [C - STAGE_R, C],
] as const

// Deterministic pseudo-random so server and client render the same stars.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280
  return x - Math.floor(x)
}
const STARS = Array.from({ length: 34 }, (_, i) => ({
  x: Math.round(seeded(i) * 1000) / 10,
  y: Math.round(seeded(i + 100) * 1000) / 10,
  size: seeded(i + 200) > 0.85 ? 2 : 1,
  delay: seeded(i + 300) * 4,
  duration: 2.5 + seeded(i + 400) * 3,
}))

function AiEngine({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 120, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 120, damping: 18 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
  }
  const onLeave = () => { rx.set(0); ry.set(0) }

  const spin = (duration: number, dir = 1) =>
    reduce ? {} : { animate: { rotate: 360 * dir }, transition: { duration, repeat: Infinity, ease: 'linear' as const } }

  const step = ENGAGEMENT_STEPS[active]
  const [ax, ay] = STAGE_POS[active]

  return (
    <div className="relative h-full w-full overflow-hidden" onPointerMove={onMove} onPointerLeave={onLeave} style={{ perspective: 900 }}>
      {/* Grid + stars */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,oklch(1_0_0/0.035)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.035)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_76%)]" />
      {STARS.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={reduce ? { opacity: 0.4 } : { opacity: [0.1, 0.8, 0.1] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
        {/* Radar sweep */}
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,oklch(0.75_0.18_162/0.18)_40deg,transparent_70deg)] [mask-image:radial-gradient(circle,black_30%,transparent_70%)]"
          {...spin(9)}
        />
        {/* Core glow */}
        <motion.div
          aria-hidden="true"
          animate={reduce ? undefined : { opacity: [0.35, 0.7, 0.35], scale: [0.85, 1.1, 0.85] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[60px]"
        />

        <svg aria-hidden="true" viewBox="0 0 500 500" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <radialGradient id="engine-core">
              <stop stopColor="#ecfdf5" stopOpacity="1" />
              <stop offset="0.3" stopColor="#34d399" stopOpacity="0.85" />
              <stop offset="1" stopColor="#34d399" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="engine-ring" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#34d399" stopOpacity="0.7" />
              <stop offset="0.5" stopColor="#5eead4" stopOpacity="0.15" />
              <stop offset="1" stopColor="#818cf8" stopOpacity="0.7" />
            </linearGradient>
            <filter id="engine-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Stage orbit + progress arc */}
          <circle cx={C} cy={C} r={STAGE_R} fill="none" stroke="white" strokeOpacity="0.07" strokeWidth="1" />
          <motion.circle
            cx={C}
            cy={C}
            r={STAGE_R}
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#engine-glow)"
            transform={`rotate(-90 ${C} ${C})`}
            initial={{ pathLength: 0.02 }}
            animate={{ pathLength: Math.max(0.02, active / 4) }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Rotating rings */}
          <motion.g style={{ transformOrigin: `${C}px ${C}px` }} {...spin(60)}>
            <circle cx={C} cy={C} r="128" fill="none" stroke="url(#engine-ring)" strokeWidth="1" strokeDasharray="2 10" />
            {[0, 72, 144, 216, 288].map((deg, i) => (
              <g key={deg} transform={`rotate(${deg} ${C} ${C})`}>
                <circle cx={C + 128} cy={C} r={i % 2 ? 3 : 4} fill={i % 2 ? '#818cf8' : '#34d399'} filter="url(#engine-glow)" />
              </g>
            ))}
          </motion.g>
          <motion.g style={{ transformOrigin: `${C}px ${C}px` }} {...spin(28, -1)}>
            <circle cx={C} cy={C} r="92" fill="none" stroke="#5eead4" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="60 18 8 18" />
          </motion.g>
          <motion.g style={{ transformOrigin: `${C}px ${C}px` }} {...spin(14)}>
            <circle cx={C} cy={C} r="70" fill="none" stroke="#34d399" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="40 400" strokeLinecap="round" filter="url(#engine-glow)" />
          </motion.g>

          {/* Beam to the active stage */}
          <motion.line
            key={`beam-${active}`}
            x1={C}
            y1={C}
            x2={ax}
            y2={ay}
            stroke="#5eead4"
            strokeWidth="1.5"
            strokeDasharray="4 8"
            filter="url(#engine-glow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85, strokeDashoffset: reduce ? 0 : [0, -48] }}
            transition={{ opacity: { duration: 0.5 }, strokeDashoffset: { duration: 1.2, repeat: Infinity, ease: 'linear' } }}
          />
          {/* Faint spokes to the other stages */}
          {STAGE_POS.map(([x, y], i) => i !== active && (
            <line key={`spoke-${i}`} x1={C} y1={C} x2={x} y2={y} stroke="white" strokeOpacity="0.06" strokeWidth="1" />
          ))}

          {/* Data packets flowing between core and stages */}
          {!reduce && STAGE_POS.map(([x, y], i) => (
            <g key={`packets-${i}`}>
              {[0, 1].map((k) => (
                <circle key={k} r={i === active ? 3.5 : 2} fill={i === active ? '#ecfdf5' : '#a5b4fc'} filter="url(#engine-glow)" opacity={i === active ? 1 : 0.6}>
                  <animateMotion dur={i === active ? '1.4s' : '3.2s'} begin={`${k * (i === active ? 0.7 : 1.6) + i * 0.3}s`} repeatCount="indefinite" path={`M${x},${y} Q${(x + C) / 2 + (y - C) * 0.18},${(y + C) / 2 - (x - C) * 0.18} ${C},${C}`} />
                  <animate attributeName="opacity" values="0;1;1;0" dur={i === active ? '1.4s' : '3.2s'} begin={`${k * (i === active ? 0.7 : 1.6) + i * 0.3}s`} repeatCount="indefinite" />
                </circle>
              ))}
            </g>
          ))}

          {/* Pulse rings from the core */}
          {!reduce && [0, 1, 2].map((i) => (
            <motion.circle
              key={`pulse-${i}`}
              cx={C}
              cy={C}
              r={40}
              fill="none"
              stroke="#34d399"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
              style={{ transformOrigin: `${C}px ${C}px` }}
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: [1, 3.75], opacity: [0.55, 0] }}
              transition={{ duration: 3.6, delay: i * 1.2, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}

          {/* Core */}
          <motion.polygon
            points="250,196 297,223 297,277 250,304 203,277 203,223"
            fill="#061a16"
            fillOpacity="0.9"
            stroke="#5eead4"
            strokeWidth="1.5"
            filter="url(#engine-glow)"
            style={{ transformOrigin: `${C}px ${C}px` }}
            animate={reduce ? undefined : { rotate: [0, 0, 60, 60], scale: [1, 1.04, 1, 1] }}
            transition={{ duration: STAGE_MS / 1000, repeat: Infinity, times: [0, 0.7, 0.85, 1], ease: 'easeInOut' }}
          />
          <motion.circle cx={C} cy={C} r={44} fill="url(#engine-core)" opacity="0.35" style={{ transformOrigin: `${C}px ${C}px` }} animate={reduce ? undefined : { scale: [0.86, 1.14, 0.86] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }} />
        </svg>

        {/* Active stage icon in the core */}
        <div className="absolute left-1/2 top-1/2 grid h-[14%] w-[14%] -translate-x-1/2 -translate-y-1/2 place-items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.4, rotate: 30 }}
              transition={{ duration: 0.35 }}
              className="text-emerald-100 drop-shadow-[0_0_10px_rgba(52,211,153,0.9)]"
            >
              <step.icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Caption under the core */}
        <div className="absolute left-1/2 top-[66%] w-[44%] -translate-x-1/2 text-center">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-primary/90 sm:text-[10px]">Step {active + 1} / 4</p>
              <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">{step.label}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Stage nodes */}
        {ENGAGEMENT_STEPS.map((s, i) => {
          const [x, y] = STAGE_POS[i]
          const isActive = i === active
          return (
            <button
              key={s.value}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`${s.value}: ${s.label}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
              style={{ left: `${(x / 500) * 100}%`, top: `${(y / 500) * 100}%` }}
            >
              <motion.span
                animate={{ scale: isActive ? 1.08 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={cn(
                  'relative flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-colors duration-500 sm:px-3 sm:text-xs',
                  isActive
                    ? 'border-primary/70 bg-primary text-primary-foreground shadow-[0_0_24px_rgba(52,211,153,0.55)]'
                    : 'border-white/15 bg-black/40 text-white/70 hover:border-primary/40 hover:text-white',
                )}
              >
                {isActive && !reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-primary"
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 1.6, opacity: 0 }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <s.icon className="h-3.5 w-3.5" />
                {s.value}
              </motion.span>
            </button>
          )
        })}
      </motion.div>

      {/* Frame details */}
      <div aria-hidden="true" className="absolute left-5 top-5 h-8 w-8 border-l border-t border-primary/35" />
      <div aria-hidden="true" className="absolute bottom-5 right-5 h-8 w-8 border-b border-r border-indigo-300/30" />
      <div aria-hidden="true" className="absolute right-6 top-6 flex gap-1">
        {ENGAGEMENT_STEPS.map((s, i) => (
          <span key={s.value} className={cn('h-1 rounded-full transition-all duration-500', i === active ? 'w-4 bg-primary/80' : 'w-1 bg-white/20')} />
        ))}
      </div>
      <div aria-hidden="true" className="absolute bottom-6 left-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
        <motion.span animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
        Live
      </div>
    </div>
  )
}
