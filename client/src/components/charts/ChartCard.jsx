import { cn } from '../../utils/cn'

export default function ChartCard({ title, description, action, children, className, footer }) {
  return (
    <section className={cn('card p-5 sm:p-6', className)}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">{title}</h2>
          {description && <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{description}</p>}
        </div>
        {action}
      </div>
      {children}
      {footer && <div className="mt-4 border-t border-slate-100 pt-4 dark:border-white/10">{footer}</div>}
    </section>
  )
}
