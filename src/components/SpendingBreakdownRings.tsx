import { useEffect, useMemo, useRef } from 'react'
import { animateStrokeDashoffset } from '../lib/animations'
import { cn } from '../lib/cn'

type Slice = { category: string; amount: number; color: string }

const COLORS = [
  'rgba(99,102,241,0.9)', // indigo
  'rgba(236,72,153,0.9)', // pink
  'rgba(34,211,238,0.85)', // cyan
  'rgba(168,85,247,0.85)', // purple
  'rgba(34,197,94,0.85)', // green
  'rgba(251,191,36,0.85)', // amber
]

export function SpendingBreakdownRings(props: {
  title?: string
  slices: { category: string; amount: number }[]
  className?: string
}) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const prevOffsets = useRef<Record<string, number>>({})

  const normalized: Slice[] = useMemo(() => {
    const total = props.slices.reduce((a, s) => a + s.amount, 0)
    const sorted = [...props.slices].sort((a, b) => b.amount - a.amount).slice(0, 6)
    return sorted
      .filter((s) => s.amount > 0)
      .map((s, i) => ({
        category: s.category,
        amount: total ? s.amount / total : 0,
        color: COLORS[i % COLORS.length],
      }))
  }, [props.slices])

  const circlesRef = useRef<Record<string, SVGCircleElement | null>>({})

  useEffect(() => {
    let acc = 0
    normalized.forEach((slice, idx) => {
      const len = circumference * slice.amount
      const gap = circumference - len
      const offset = circumference - acc
      const dasharray = `${len} ${gap}`

      const el = circlesRef.current[slice.category]
      if (el) {
        el.style.stroke = slice.color
        el.style.strokeDasharray = dasharray
        const prev = prevOffsets.current[slice.category] ?? offset
        animateStrokeDashoffset(el, prev, offset, { delay: idx * 60 })
        prevOffsets.current[slice.category] = offset
      }

      acc += len
    })
  }, [circumference, normalized])

  const totalPct = Math.round(normalized.reduce((a, s) => a + s.amount, 0) * 100)

  return (
    <div className={cn('flex items-center gap-5', props.className)}>
      <div className="relative grid place-items-center">
        <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="10"
          />
          {normalized.map((slice) => (
            <circle
              key={slice.category}
              ref={(n) => {
                circlesRef.current[slice.category] = n
              }}
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${0} ${circumference}`}
              strokeDashoffset={circumference}
              style={{ filter: 'drop-shadow(0px 10px 30px rgba(0,0,0,0.55))' }}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <div className="text-xs font-medium text-slate-300">{props.title ?? 'Breakdown'}</div>
            <div className="tabular-nums text-2xl font-semibold text-white">{totalPct}%</div>
          </div>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="space-y-2">
          {normalized.length ? (
            normalized.map((s) => (
              <div key={s.category} className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: s.color }}
                  />
                  <span className="truncate text-sm text-slate-200">{s.category}</span>
                </div>
                <span className="tabular-nums text-xs font-medium text-slate-300">
                  {Math.round(s.amount * 100)}%
                </span>
              </div>
            ))
          ) : (
            <div className="text-sm text-slate-300">No spending in this range.</div>
          )}
        </div>
      </div>
    </div>
  )
}

