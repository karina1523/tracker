import { cn } from '../lib/cn'

export function GlassCard(
  props: React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>,
) {
  const { className, children, ...rest } = props
  return (
    <div
      {...rest}
      className={cn(
        'rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl',
        className,
      )}
    >
      {children}
    </div>
  )
}

