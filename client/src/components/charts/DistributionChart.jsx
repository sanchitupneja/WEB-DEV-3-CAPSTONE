import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import ChartCard from './ChartCard'
import ChartTooltip from './ChartTooltip'
import { number } from '../../utils/format'

export default function DistributionChart({
  title,
  description,
  data,
  centerLabel = 'Total',
  centerValue,
  height = 220,
  action,
  className,
}) {
  const total = centerValue ?? data.reduce((sum, item) => sum + item.value, 0)

  return (
    <ChartCard title={title} description={description} action={action} className={className}>
      <div className="relative" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="63%"
              outerRadius="88%"
              paddingAngle={2}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {typeof total === 'number' ? number(total) : total}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {centerLabel}
          </span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
        {data.map((entry) => (
          <div key={entry.name} className="flex min-w-0 items-center justify-between gap-2 text-xs">
            <span className="flex min-w-0 items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="truncate">{entry.name}</span>
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{number(entry.value)}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  )
}
