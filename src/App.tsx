import { useEffect, useMemo, useRef, useState } from 'react'
import { Wallet } from 'lucide-react'
import { GlassCard } from './components/GlassCard'
import { MeshBackground } from './components/MeshBackground'
import { OdometerNumber } from './components/OdometerNumber'
import { SegmentedControl } from './components/SegmentedControl'
import { SpendingBreakdownRings } from './components/SpendingBreakdownRings'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { useLocalStorage } from './hooks/useLocalStorage'
import { pulse, mountStagger } from './lib/animations'
import { matchesRange, type TimeRange } from './lib/dateRanges'
import type { Transaction } from './types'

const RANGE_OPTIONS: { value: TimeRange; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: '3months', label: '3 Months' },
  { value: 'yearly', label: 'Yearly' },
]

function sumByType(txs: Transaction[], type: Transaction['type']) {
  return txs.reduce((a, t) => a + (t.type === type ? t.amount : 0), 0)
}

export default function App() {
  const [range, setRange] = useState<TimeRange>('weekly')
  const [txs, setTxs] = useLocalStorage<Transaction[]>('salary-expense-tracker:v1', [])
  const [lastExpenseId, setLastExpenseId] = useState<string | null>(null)

  const containerRef = useRef<HTMLDivElement | null>(null)
  const balanceCardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return
    mountStagger(containerRef.current)
  }, [])

  const filtered = useMemo(() => {
    const now = new Date()
    return [...txs]
      .filter((t) => matchesRange(t.date, range, now))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [range, txs])

  const income = useMemo(() => sumByType(filtered, 'income'), [filtered])
  const spent = useMemo(() => sumByType(filtered, 'outcome'), [filtered])
  const net = income - spent

  const breakdown = useMemo(() => {
    const map = new Map<string, number>()
    filtered.forEach((t) => {
      if (t.type !== 'outcome') return
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
    })
    return [...map.entries()].map(([category, amount]) => ({ category, amount }))
  }, [filtered])

  useEffect(() => {
    if (!lastExpenseId) return
    const el = balanceCardRef.current
    if (!el) return
    pulse(el)
  }, [lastExpenseId])

  return (
    <div className="relative min-h-[100svh]">
      <MeshBackground />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <Wallet className="h-5 w-5 text-indigo-200" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Salary & Expense Tracker</div>
              <div className="text-xs text-slate-300">Local-first, glass UI, fluid motion</div>
            </div>
          </div>

          <SegmentedControl value={range} onChange={setRange} options={RANGE_OPTIONS} />
        </div>

        <div ref={containerRef} className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <GlassCard data-animate="card" className="p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-medium text-slate-300">Total Income</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    <OdometerNumber value={income} className="tabular-nums" />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-medium text-slate-300">Total Spent</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    <OdometerNumber value={spent} className="tabular-nums" />
                  </div>
                </div>
                <div
                  ref={balanceCardRef}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="text-xs font-medium text-slate-300">Net Savings</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    <OdometerNumber value={net} className="tabular-nums" />
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5">
            <GlassCard data-animate="card" className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-white">Add Transaction</div>
                  <div className="text-xs text-slate-300">Minimal input, category presets</div>
                </div>
              </div>
              <div className="mt-4">
                <TransactionForm
                  onAdd={(tx) => {
                    setTxs((prev) => [tx, ...prev])
                    if (tx.type === 'outcome') setLastExpenseId(tx.id)
                  }}
                />
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7">
            <GlassCard data-animate="card" className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">Transactions</div>
                  <div className="text-xs text-slate-300">
                    Hover shifts by 8px • Local persistence
                  </div>
                </div>
                <div className="text-xs text-slate-300">
                  <span className="tabular-nums font-medium text-white">{filtered.length}</span>{' '}
                  items
                </div>
              </div>

              <div className="mt-4 max-h-[50svh] overflow-auto pr-1">
                <TransactionList
                  items={filtered}
                  onRemove={(id) => setTxs((prev) => prev.filter((t) => t.id !== id))}
                />
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-12">
            <GlassCard data-animate="card" className="p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center">
                <div>
                  <div className="text-sm font-semibold text-white">Spending Breakdown</div>
                  <div className="text-xs text-slate-300">
                    SVG rings animate on range changes
                  </div>
                </div>
                <SpendingBreakdownRings
                  title="Spent"
                  slices={breakdown}
                  className="justify-self-start md:justify-self-end"
                />
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}

