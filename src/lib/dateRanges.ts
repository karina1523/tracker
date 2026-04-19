export type TimeRange = 'daily' | 'weekly' | '3months' | 'yearly'

export function isSameLocalDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function matchesRange(isoDate: string, range: TimeRange, now = new Date()) {
  const d = new Date(isoDate)
  if (Number.isNaN(d.getTime())) return false

  switch (range) {
    case 'daily':
      return isSameLocalDay(d, now)
    case 'weekly': {
      const cutoff = new Date(now)
      cutoff.setDate(cutoff.getDate() - 7)
      return d > cutoff
    }
    case '3months': {
      const cutoff = new Date(now)
      cutoff.setDate(cutoff.getDate() - 90)
      return d > cutoff
    }
    case 'yearly':
      return d.getFullYear() === now.getFullYear()
  }
}

