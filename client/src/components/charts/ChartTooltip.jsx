export default function ChartTooltip({ active, payload, label, suffix = '' }) {
  if (!active || !payload?.length) return null

  return (
    <div className="min-w-[150px] rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs shadow-xl dark:border-white/10 dark:bg-night-900">
      {label && <p className="mb-2 font-semibold text-slate-900 dark:text-white">{label}</p>}
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.dataKey || entry.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color || entry.payload?.color }}
              />
              {entry.name}
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {entry.value}
              {suffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
