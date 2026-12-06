import { cn } from '../../utils/cn'
import { COMPANY_COLORS } from '../../utils/constants'

const sizes = {
  sm: 'h-9 w-9 rounded-lg text-[11px]',
  md: 'h-11 w-11 rounded-xl text-xs',
  lg: 'h-14 w-14 rounded-2xl text-sm',
  xl: 'h-16 w-16 rounded-2xl text-base',
}

export default function CompanyLogo({ company, size = 'md', className }) {
  const palette = COMPANY_COLORS[company?.color] || COMPANY_COLORS.indigo
  const initials =
    company?.initials ||
    company?.name
      ?.split(' ')
      .slice(0, 2)
      .map((word) => word[0])
      .join('') ||
    'CB'

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center font-bold tracking-tight text-white shadow-sm',
        palette.solid,
        sizes[size],
        className,
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}
