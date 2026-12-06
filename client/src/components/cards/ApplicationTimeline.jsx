import { Check, Circle, Dot } from 'lucide-react'
import { cn } from '../../utils/cn'
import { formatDate } from '../../utils/format'

export default function ApplicationTimeline({ timeline, className }) {
  return (
    <ol className={cn('relative space-y-0', className)}>
      {timeline.map((step, index) => {
        const isLast = index === timeline.length - 1
        return (
          <li key={step.status} className="relative flex gap-3.5 pb-6 last:pb-0">
            {!isLast && (
              <span
                className={cn(
                  'absolute left-[15px] top-7 h-[calc(100%-20px)] w-px',
                  step.completed ? 'bg-brand-200 dark:bg-brand-500/30' : 'bg-slate-200 dark:bg-white/10',
                )}
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                'relative z-10 mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2',
                step.completed
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-slate-200 bg-white text-slate-300 dark:border-white/10 dark:bg-night-800 dark:text-slate-600',
                step.current && 'ring-4 ring-brand-100 dark:ring-brand-500/15',
              )}
            >
              {step.completed ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-2.5 w-2.5" />}
            </span>
            <div className="min-w-0 pt-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={cn(
                    'text-sm font-semibold',
                    step.completed ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500',
                  )}
                >
                  {step.status}
                </p>
                {step.current && (
                  <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                    <Dot className="h-3 w-3" /> Current
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{step.note}</p>
              {step.date && <p className="mt-1 text-[10px] text-slate-400">{formatDate(step.date)}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
