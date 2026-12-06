// Shared status badge for applications, jobs, accounts and moderation records.
import { cn } from '../../utils/cn'
import { STATUS_DOTS, STATUS_STYLES } from '../../utils/constants'

export default function StatusBadge({ status, dot = true, className }) {
  return (
    <span className={cn('badge', STATUS_STYLES[status] || STATUS_STYLES.Draft, className)}>
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOTS[status] || 'bg-slate-400')} />}
      {status}
    </span>
  )
}
