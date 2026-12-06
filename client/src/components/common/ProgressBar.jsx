import { cn } from '../../utils/cn'

const tones = {
  brand: 'bg-brand-600',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  blue: 'bg-blue-600',
}

export default function ProgressBar({
  value,
  label,
  tone = 'brand',
  showValue = false,
  size = 'md',
  className,
}) {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0))

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>{label}</span>
          {showValue && <span className="font-semibold text-slate-700 dark:text-slate-200">{safeValue}%</span>}
        </div>
      )}
      <div
        className={cn(
          'w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10',
          size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2',
        )}
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div
          className={cn('h-full rounded-full transition-all duration-500', tones[tone])}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  )
}
