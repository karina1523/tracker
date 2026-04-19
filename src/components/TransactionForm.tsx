import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { cn } from '../lib/cn'
import type { Transaction, TxType } from '../types'

const CATEGORY_PRESETS = ['Shopping', 'Bills', 'Food', 'Salary', 'Transport', 'Health']

function isoTodayLocal() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function isoFromDateInput(dateInput: string) {
  const d = new Date(`${dateInput}T12:00:00`)
  return d.toISOString()
}

export function TransactionForm(props: {
  onAdd: (tx: Transaction) => void
  className?: string
}) {
  const [type, setType] = useState<TxType>('outcome')
  const [amount, setAmount] = useState<string>('')
  const [label, setLabel] = useState<string>('')
  const [category, setCategory] = useState<string>('Shopping')
  const [date, setDate] = useState<string>(isoTodayLocal())

  const parsedAmount = useMemo(() => {
    const n = Number(amount)
    return Number.isFinite(n) ? n : NaN
  }, [amount])

  const canSubmit =
    label.trim().length >= 2 &&
    category.trim().length >= 2 &&
    Number.isFinite(parsedAmount) &&
    parsedAmount > 0 &&
    date.length === 10

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!canSubmit) return
        const tx: Transaction = {
          id: crypto.randomUUID(),
          amount: Math.round(parsedAmount),
          label: label.trim(),
          category: category.trim(),
          date: isoFromDateInput(date),
          type,
        }
        props.onAdd(tx)
        setAmount('')
        setLabel('')
      }}
      className={cn('space-y-3', props.className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
          {(['outcome', 'income'] as const).map((t) => {
            const active = t === type
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide transition',
                  active ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white',
                )}
              >
                {t === 'income' ? 'Income' : 'Expense'}
              </button>
            )
          })}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className={cn(
            'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold',
            'bg-indigo-500/20 text-indigo-100 ring-1 ring-inset ring-indigo-400/25 transition',
            'hover:bg-indigo-500/26',
            'disabled:cursor-not-allowed disabled:opacity-50',
          )}
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <div className="text-xs font-medium text-slate-300">Label</div>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Groceries, Rent, Paycheck…"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-400/60"
          />
        </label>

        <label className="space-y-1">
          <div className="text-xs font-medium text-slate-300">Amount</div>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputMode="numeric"
            placeholder="120"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-400/60"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <div className="text-xs font-medium text-slate-300">Category</div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-indigo-400/60"
          >
            {CATEGORY_PRESETS.map((c) => (
              <option key={c} value={c} className="bg-slate-950">
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <div className="text-xs font-medium text-slate-300">Date</div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-indigo-400/60"
          />
        </label>
      </div>
    </form>
  )
}

