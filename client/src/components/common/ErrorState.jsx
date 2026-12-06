import { AlertTriangle, RotateCw } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this section. Check your connection and try again.',
  onRetry,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-rose-100 bg-rose-50/50 px-6 py-14 text-center dark:border-rose-500/20 dark:bg-rose-500/5',
        className,
      )}
      role="alert"
    >
      <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
      {onRetry && (
        <button type="button" className="btn-secondary btn-sm mt-5" onClick={onRetry}>
          <RotateCw className="h-3.5 w-3.5" />
          Try again
        </button>
      )}
    </div>
  )
}
