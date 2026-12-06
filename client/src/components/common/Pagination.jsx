import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../../utils/cn'

function buildPages(current, total) {
  if (total <= 6) return Array.from({ length: total }, (_, index) => index + 1)
  if (current <= 3) return [1, 2, 3, 4, 'end-gap', total]
  if (current >= total - 2) return [1, 'start-gap', total - 3, total - 2, total - 1, total]
  return [1, 'start-gap', current - 1, current, current + 1, 'end-gap', total]
}

export default function Pagination({ page, totalPages, onPageChange, className }) {
  if (totalPages <= 1) return null
  const pages = buildPages(page, totalPages)

  return (
    <nav className={cn('flex flex-wrap items-center justify-center gap-1.5', className)} aria-label="Pagination">
      <button
        type="button"
        className="icon-btn h-9 w-9 disabled:pointer-events-none disabled:opacity-40"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((item) =>
        typeof item === 'string' ? (
          <span key={item} className="px-1 text-sm text-slate-400" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === page ? 'page' : undefined}
            className={cn(
              'h-9 min-w-9 rounded-lg px-2.5 text-sm font-semibold transition',
              item === page
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white',
            )}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        className="icon-btn h-9 w-9 disabled:pointer-events-none disabled:opacity-40"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}
