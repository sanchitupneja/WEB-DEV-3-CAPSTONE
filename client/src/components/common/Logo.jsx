import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

export default function Logo({ to = '/', inverse = false, compact = false, className }) {
  return (
    <Link
      to={to}
      className={cn('inline-flex items-center gap-2.5 focus-ring rounded-lg', className)}
      aria-label="CareerBridge home"
    >
      <span
        className={cn(
          'grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-600 shadow-sm ring-1 ring-brand-500/40',
          inverse && 'bg-white/10 ring-white/20',
        )}
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M7 23V14.5C7 9.8 10.6 7 16 7s9 2.8 9 7.5V23"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12 23v-6.8c0-2.5 1.6-4.2 4-4.2s4 1.7 4 4.2V23"
            stroke="#C7D2FE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="7.6" r="1.6" fill="white" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-[19px] font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white',
              inverse && 'text-white',
            )}
          >
            Career<span className="text-brand-600 dark:text-brand-300">Bridge</span>
          </span>
          <span
            className={cn(
              'mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400',
              inverse && 'text-white/50',
            )}
          >
            Talent meets opportunity
          </span>
        </span>
      )}
    </Link>
  )
}
