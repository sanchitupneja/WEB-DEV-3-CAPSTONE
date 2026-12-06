import { FlaskConical } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function DemoNotice({ children, className, compact = false }) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 text-xs leading-5 text-slate-500 dark:text-slate-400',
        !compact &&
          'rounded-xl border border-amber-200/70 bg-amber-50/70 px-3.5 py-3 dark:border-amber-400/20 dark:bg-amber-400/5',
        className,
      )}
    >
      <FlaskConical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
      <span>
        {children || (
          <>
            <strong className="font-semibold text-slate-700 dark:text-slate-200">Frontend demonstration.</strong>{' '}
            Sample data is used until the MERN backend is connected.
          </>
        )}
      </span>
    </div>
  )
}
