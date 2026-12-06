import { cn } from '../../utils/cn'

export default function MatchScore({ value = 0, size = 64, showLabel = true, className }) {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0))
  const stroke = size >= 80 ? 6 : 5
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (safeValue / 100) * circumference
  const color = safeValue >= 85 ? '#10B981' : safeValue >= 70 ? '#4F46E5' : '#F59E0B'

  return (
    <div className={cn('inline-flex flex-col items-center', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            className="stroke-slate-100 dark:stroke-white/10"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center font-display font-bold text-slate-900 dark:text-white"
          style={{ fontSize: size * 0.235 }}
        >
          {safeValue}%
        </span>
      </div>
      {showLabel && (
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Skill match
        </span>
      )}
      <span className="sr-only">Illustrative skill match: {safeValue}%</span>
    </div>
  )
}
