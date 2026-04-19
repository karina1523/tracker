import { useEffect, useMemo, useRef, useState } from 'react'
import { animateNumber } from '../lib/animations'
import { cn } from '../lib/cn'

function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function OdometerNumber(props: {
  value: number
  currency?: string
  className?: string
}) {
  const currency = props.currency ?? 'USD'
  const [display, setDisplay] = useState(props.value)
  const prev = useRef(props.value)

  const formatter = useMemo(() => (n: number) => formatCurrency(n, currency), [currency])

  useEffect(() => {
    const from = prev.current
    const to = props.value
    prev.current = to

    if (from === to) {
      setDisplay(to)
      return
    }

    animateNumber(from, to, (v) => setDisplay(v))
  }, [props.value])

  return (
    <span className={cn('tabular-nums tracking-tight', props.className)}>
      {formatter(Math.round(display))}
    </span>
  )
}

