import { cn } from '../../utils/cn'
import { COMPANY_COLORS } from '../../utils/constants'
import { getInitials } from '../../utils/format'

const sizes = {
  xs: 'h-7 w-7 text-[9px]',
  sm: 'h-9 w-9 text-[11px]',
  md: 'h-11 w-11 text-xs',
  lg: 'h-14 w-14 text-sm',
  xl: 'h-20 w-20 text-lg',
}

export default function Avatar({ name, color = 'indigo', size = 'md', src, className, online }) {
  const palette = COMPANY_COLORS[color] || COMPANY_COLORS.indigo

  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      {src ? (
        <img
          src={src}
          alt=""
          className={cn('rounded-full object-cover ring-2 ring-white dark:ring-night-800', sizes[size])}
        />
      ) : (
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-full font-bold text-white ring-2 ring-white dark:ring-night-800',
            palette.solid,
            sizes[size],
          )}
          aria-hidden="true"
        >
          {getInitials(name)}
        </span>
      )}
      {online && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-night-800" />
      )}
    </span>
  )
}
