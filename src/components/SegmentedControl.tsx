import { cn } from '../lib/cn'

export type SegmentedOption<T extends string> = {
  value: T
  label: string
}

export function SegmentedControl<T extends string>(props: {
  value: T
  onChange: (v: T) => void
  options: SegmentedOption<T>[]
  className?: string
}) {
  return (
    <div
      className={cn(
        'inline-flex rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl',
        props.className,
      )}
    >
      {props.options.map((opt) => {
        const active = opt.value === props.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => props.onChange(opt.value)}
            className={cn(
              'px-3 py-2 text-xs font-medium tracking-wide transition',
              'rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-0',
              active
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-slate-300 hover:text-white',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

