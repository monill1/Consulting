import type { ReactNode } from 'react'

/*
 * On-brand illustrations for the example projects. Drawn as SVG with the site's
 * theme variables so they match the UI in both dark and light mode.
 */

const C = {
  primary: 'var(--primary)',
  fg: 'var(--foreground)',
  muted: 'var(--muted-foreground)',
  border: 'var(--border)',
  bg: 'var(--background)',
  violet: 'oklch(0.68 0.18 285)',
  amber: 'oklch(0.8 0.15 75)',
}

function Scene({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-hidden="true" fontFamily="inherit">
      <defs>
        <radialGradient id={`${id}-glow-a`} cx="18%" cy="10%" r="60%">
          <stop offset="0%" stopColor={C.primary} stopOpacity="0.28" />
          <stop offset="100%" stopColor={C.primary} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glow-b`} cx="92%" cy="95%" r="55%">
          <stop offset="0%" stopColor={C.violet} stopOpacity="0.2" />
          <stop offset="100%" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke={C.fg} strokeOpacity="0.05" />
        </pattern>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.primary} stopOpacity="0.95" />
          <stop offset="100%" stopColor={C.primary} stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.primary} stopOpacity="0.35" />
          <stop offset="100%" stopColor={C.primary} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill={C.bg} />
      <rect width="480" height="300" fill={`url(#${id}-grid)`} />
      <rect width="480" height="300" fill={`url(#${id}-glow-a)`} />
      <rect width="480" height="300" fill={`url(#${id}-glow-b)`} />
      <g className="transition-transform duration-700 ease-out group-hover:-translate-y-1">{children}</g>
    </svg>
  )
}

/** A glass window panel. */
function Panel({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title?: string }) {
  return (
    <g>
      <rect x={x} y={y + 6} width={w} height={h} rx="14" fill="black" opacity="0.25" />
      <rect x={x} y={y} width={w} height={h} rx="14" fill={C.fg} fillOpacity="0.045" stroke={C.fg} strokeOpacity="0.12" />
      {title && (
        <>
          <circle cx={x + 16} cy={y + 15} r="3" fill={C.muted} opacity="0.5" />
          <circle cx={x + 27} cy={y + 15} r="3" fill={C.muted} opacity="0.35" />
          <circle cx={x + 38} cy={y + 15} r="3" fill={C.muted} opacity="0.2" />
          <text x={x + 52} y={y + 18.5} fontSize="9" fill={C.muted} letterSpacing="0.6">{title}</text>
          <line x1={x} x2={x + w} y1={y + 30} y2={y + 30} stroke={C.fg} strokeOpacity="0.08" />
        </>
      )}
    </g>
  )
}

function Check({ x, y, done }: { x: number; y: number; done: boolean }) {
  return done ? (
    <g>
      <circle cx={x} cy={y} r="7" fill={C.primary} fillOpacity="0.18" />
      <path d={`M${x - 3} ${y} l2.2 2.3 l4 -4.6`} fill="none" stroke={C.primary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ) : (
    <circle cx={x} cy={y} r="6.5" fill="none" stroke={C.muted} strokeOpacity="0.6" strokeDasharray="2.5 2.5" />
  )
}

function OnboardingVisual() {
  return (
    <Scene id="onb">
      {/* Practice chat */}
      <Panel x={34} y={34} w={262} h={232} title="PRACTICE CASE · SUPPORT" />
      <circle cx={58} cy={88} r="11" fill={C.violet} fillOpacity="0.3" />
      <text x={58} y={91.5} fontSize="9" fontWeight="700" fill={C.fg} textAnchor="middle">C</text>
      <rect x={76} y={74} width={150} height={28} rx="10" fill={C.fg} fillOpacity="0.08" />
      <text x={88} y={92} fontSize="10" fill={C.fg}>My order is 5 days late…</text>

      {/* AI suggestion */}
      <rect x={76} y={114} width={200} height={62} rx="10" fill={C.primary} fillOpacity="0.1" stroke={C.primary} strokeOpacity="0.35" />
      <text x={88} y={131} fontSize="8" fontWeight="700" fill={C.primary} letterSpacing="1">AI ASSISTANT · POLICY FOUND</text>
      <text x={88} y={147} fontSize="10" fill={C.fg}>Late deliveries, section 3.2:</text>
      <text x={88} y={162} fontSize="10" fill={C.muted}>offer tracking + refund option</text>

      {/* Draft reply */}
      <rect x={110} y={188} width={166} height={28} rx="10" fill={C.primary} />
      <text x={122} y={206} fontSize="10" fontWeight="600" fill={C.bg}>Sorry about the delay! Here…</text>
      <text x={274} y={234} fontSize="8.5" fill={C.muted} textAnchor="end">Checked by a colleague ✓</text>

      {/* Readiness card */}
      <Panel x={312} y={70} w={136} h={170} />
      <text x={326} y={94} fontSize="8" fontWeight="700" fill={C.muted} letterSpacing="1">READINESS</text>
      <text x={326} y={122} fontSize="26" fontWeight="700" fill={C.fg}>78%</text>
      <rect x={326} y={132} width={108} height={6} rx="3" fill={C.fg} fillOpacity="0.1" />
      <rect x={326} y={132} width={84} height={6} rx="3" fill={C.primary} />
      {[
        ['Find policy', true],
        ['Check answer', true],
        ['Manager review', false],
      ].map(([label, done], i) => (
        <g key={label as string}>
          <Check x={333} y={160 + i * 24} done={done as boolean} />
          <text x={346} y={163.5 + i * 24} fontSize="9.5" fill={done ? C.fg : C.muted}>{label as string}</text>
        </g>
      ))}
    </Scene>
  )
}

function ReportingVisual() {
  const bars = [52, 70, 58, 86, 74, 104, 92, 120]
  const line = [128, 116, 122, 98, 104, 84, 90, 70]
  return (
    <Scene id="rep">
      <Panel x={30} y={30} w={420} h={240} title="OPERATIONS DASHBOARD" />
      {/* KPI tiles */}
      {[
        ['REVENUE', '+12.4%', C.primary],
        ['ORDERS', '+8.1%', C.primary],
        ['AVG ORDER', '−1.3%', C.amber],
      ].map(([label, delta, color], i) => (
        <g key={label}>
          <rect x={46 + i * 130} y={74} width={118} height={52} rx="10" fill={C.fg} fillOpacity="0.05" stroke={C.fg} strokeOpacity="0.08" />
          <text x={58 + i * 130} y={93} fontSize="8" fontWeight="700" fill={C.muted} letterSpacing="1">{label}</text>
          <rect x={58 + i * 130} y={102} width={50} height={10} rx="3" fill={C.fg} fillOpacity="0.2" />
          <text x={152 + i * 130} y={111} fontSize="10" fontWeight="700" fill={color} textAnchor="end">{delta}</text>
        </g>
      ))}
      {/* Bar chart */}
      <rect x={46} y={138} width={248} height={118} rx="10" fill={C.fg} fillOpacity="0.03" />
      {bars.map((h, i) => (
        <rect key={i} x={62 + i * 28} y={248 - h * 0.85} width={16} height={h * 0.85} rx="4" fill="url(#rep-bar)" opacity={i === bars.length - 1 ? 1 : 0.75} />
      ))}
      <polyline points={line.map((y, i) => `${70 + i * 28},${y + 46}`).join(' ')} fill="none" stroke={C.violet} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={70 + 7 * 28} cy={line[7] + 46} r="4" fill={C.violet} stroke={C.bg} strokeWidth="2" />
      {/* Donut + legend */}
      <rect x={306} y={138} width={128} height={118} rx="10" fill={C.fg} fillOpacity="0.03" />
      <circle cx={340} cy={197} r="22" fill="none" stroke={C.fg} strokeOpacity="0.1" strokeWidth="9" />
      <circle cx={340} cy={197} r="22" fill="none" stroke={C.primary} strokeWidth="9" strokeDasharray="76 138" transform="rotate(-90 340 197)" strokeLinecap="round" />
      <circle cx={340} cy={197} r="22" fill="none" stroke={C.violet} strokeWidth="9" strokeDasharray="34 138" strokeDashoffset="-82" transform="rotate(-90 340 197)" strokeLinecap="round" />
      {[C.primary, C.violet, C.muted].map((color, i) => (
        <g key={i}>
          <circle cx={376} cy={182 + i * 15} r="3" fill={color} />
          <rect x={384} y={179 + i * 15} width={36 - i * 8} height={6} rx="3" fill={C.fg} fillOpacity="0.18" />
        </g>
      ))}
    </Scene>
  )
}

function LeadScoringVisual() {
  const leads = [
    ['Northwind Academy', 92, 'HOT', C.primary],
    ['Brightpath Tutors', 76, 'WARM', C.amber],
    ['Summit Learning', 58, 'WARM', C.amber],
    ['Oakridge College', 31, 'LOW', C.muted],
  ] as const
  return (
    <Scene id="lead">
      <Panel x={30} y={30} w={420} h={240} title="LEAD PRIORITIZATION · SCORED TODAY" />
      <text x={50} y={72} fontSize="8" fontWeight="700" fill={C.muted} letterSpacing="1">LEAD</text>
      <text x={260} y={72} fontSize="8" fontWeight="700" fill={C.muted} letterSpacing="1">SCORE</text>
      <text x={430} y={72} fontSize="8" fontWeight="700" fill={C.muted} letterSpacing="1" textAnchor="end">PRIORITY</text>
      {leads.map(([name, score, tag, color], i) => {
        const y = 82 + i * 45
        return (
          <g key={name}>
            <rect x={42} y={y} width={396} height={38} rx="10" fill={i === 0 ? C.primary : C.fg} fillOpacity={i === 0 ? 0.1 : 0.04} stroke={i === 0 ? C.primary : C.fg} strokeOpacity={i === 0 ? 0.4 : 0.06} />
            <circle cx={62} cy={y + 19} r="10" fill={color} fillOpacity="0.22" />
            <text x={62} y={y + 22.5} fontSize="9" fontWeight="700" fill={C.fg} textAnchor="middle">{name[0]}</text>
            <text x={80} y={y + 23} fontSize="10.5" fontWeight={i === 0 ? 600 : 400} fill={C.fg}>{name}</text>
            <rect x={260} y={y + 15} width={90} height={7} rx="3.5" fill={C.fg} fillOpacity="0.1" />
            <rect x={260} y={y + 15} width={score * 0.9} height={7} rx="3.5" fill={color} />
            <text x={358} y={y + 22.5} fontSize="10" fontWeight="700" fill={C.fg}>{score}</text>
            <rect x={390} y={y + 11} width={40} height={16} rx="8" fill={color} fillOpacity="0.18" />
            <text x={410} y={y + 22} fontSize="7.5" fontWeight="700" fill={color} textAnchor="middle" letterSpacing="0.8">{tag}</text>
          </g>
        )
      })}
    </Scene>
  )
}

const visuals: Record<string, () => ReactNode> = {
  'team-onboarding': OnboardingVisual,
  'pizza-sales': ReportingVisual,
  'lead-scoring': LeadScoringVisual,
}

export function hasProjectVisual(id: string) {
  return id in visuals
}

export function ProjectVisual({ id }: { id: string }) {
  const Visual = visuals[id]
  return Visual ? <Visual /> : null
}
