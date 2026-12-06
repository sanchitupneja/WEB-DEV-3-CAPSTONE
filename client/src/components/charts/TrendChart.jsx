import { useId } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import ChartTooltip from './ChartTooltip'

export default function TrendChart({
  data,
  xKey = 'month',
  series = [{ key: 'applications', label: 'Applications', color: '#4F46E5' }],
  height = 280,
  showLegend = false,
  yFormatter,
  suffix = '',
}) {
  const { isDark } = useTheme()
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const tickColor = isDark ? '#94a3b8' : '#64748b'
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.12)' : '#e2e8f0'

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          {series.map((item, index) => (
            <linearGradient key={item.key} id={`${uid}-${index}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={item.color} stopOpacity={0.2} />
              <stop offset="100%" stopColor={item.color} stopOpacity={0.01} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
        <XAxis
          dataKey={xKey}
          tick={{ fill: tickColor, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          dy={8}
        />
        <YAxis
          tick={{ fill: tickColor, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={52}
          tickFormatter={yFormatter}
        />
        <Tooltip content={<ChartTooltip suffix={suffix} />} cursor={{ stroke: gridColor }} />
        {showLegend && (
          <Legend
            verticalAlign="top"
            align="right"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, color: tickColor, paddingBottom: 16 }}
          />
        )}
        {series.map((item, index) => (
          <Area
            key={item.key}
            type="monotone"
            dataKey={item.key}
            name={item.label}
            stroke={item.color}
            strokeWidth={2.4}
            fill={`url(#${uid}-${index})`}
            activeDot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: item.color }}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  )
}
