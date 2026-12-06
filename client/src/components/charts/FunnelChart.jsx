import { cn } from '../../utils/cn'
import { number } from '../../utils/format'

const tones = [
  'bg-brand-600',
  'bg-blue-600',
  'bg-violet-600',
  'bg-cyan-600',
  'bg-emerald-500',
]

// A lightweight CSS funnel pairs well with the other charts without adding
// another chart dependency.
export default function FunnelChart({ data, className }) {
  const max = Math.max(...data.map((item) => item.value)) || 1

  return (
    <div className={cn('space-y-4', className)}>
      {data.map((item, index) => {
        const width = Math.max(18, (item.value / max) * 100)
        return (
          <div key={item.stage}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-300">{item.stage}</span>
              <span className="font-semibold text-slate-900 dark:text-white">{number(item.value)}</span>
            </div>
            <div className="h-7 overflow-hidden rounded-lg bg-slate-100 dark:bg-white/5">
              <div
                className={cn(
                  'flex h-full items-center rounded-lg px-2.5 text-[10px] font-semibold text-white transition-all duration-500',
                  tones[index % tones.length],
                )}
                style={{ width: `${width}%` }}
              >
                {index === 0 ? '100%' : `${Math.round((item.value / max) * 100)}%`}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
