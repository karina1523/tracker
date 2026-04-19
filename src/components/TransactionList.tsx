import { ArrowDownRight, ArrowUpRight, Trash2 } from 'lucide-react'
import { cn } from '../lib/cn'
import type { Transaction } from '../types'

function formatShortDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString(undefined, { month: 'short', day: '2-digit' })
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function TransactionList(props: {
  items: Transaction[]
  onRemove: (id: string) => void
  className?: string
}) {
  return (
    <div className={cn('space-y-2', props.className)}>
      {props.items.length ? (
        props.items.map((tx) => {
          const isIncome = tx.type === 'income'
          return (
            <div
              key={tx.id}
              className={cn(
                'group flex items-center justify-between gap-3 rounded-2xl',
                'border border-white/10 bg-white/5 px-3 py-3 backdrop-blur-xl',
                'transition will-change-transform hover:translate-x-2',
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-xl ring-1 ring-inset',
                    isIncome
                      ? 'bg-emerald-500/10 text-emerald-300 ring-emerald-400/20'
                      : 'bg-fuchsia-500/10 text-fuchsia-300 ring-fuchsia-400/20',
                  )}
                >
                  {isIncome ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">{tx.label}</div>
                  <div className="truncate text-xs text-slate-300">
                    {tx.category} • {formatShortDate(tx.date)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    'tabular-nums text-sm font-semibold',
                    isIncome ? 'text-emerald-200' : 'text-fuchsia-200',
                  )}
                >
                  {isIncome ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </div>
                <button
                  type="button"
                  onClick={() => props.onRemove(tx.id)}
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-xl text-slate-300 transition',
                    'hover:bg-white/5 hover:text-white',
                    'opacity-0 group-hover:opacity-100 focus-visible:opacity-100',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60',
                  )}
                  aria-label="Remove transaction"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          )
        })
      ) : (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          No transactions in this range yet.
        </div>
      )}
    </div>
  )
}

