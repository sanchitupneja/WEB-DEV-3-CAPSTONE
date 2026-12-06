import { cn } from '../../utils/cn'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

const tones = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300',
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
  cyan: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300',
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone = 'brand',
  change,
  changeTone = 'positive',
  helper,
  className,
}) {
  return (
    <div className={cn('card p-5', className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 font-display text-[26px] font-bold leading-none tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
        {Icon && (
          <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl', tones[tone])}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center gap-2">
        {change && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-xs font-semibold',
              changeTone === 'positive'
                ? 'text-emerald-600 dark:text-emerald-400'
                : changeTone === 'negative'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-500 dark:text-slate-400',
            )}
          >
            {changeTone === 'positive' ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : changeTone === 'negative' ? (
              <ArrowDownRight className="h-3.5 w-3.5" />
            ) : null}
            {change}
          </span>
        )}
        {helper && <span className="text-[11px] text-slate-400 dark:text-slate-500">{helper}</span>}
      </div>
    </div>
  )
}
