import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartCard from './ChartCard'
import ChartTooltip from './ChartTooltip'
import { useTheme } from '../../context/ThemeContext'

export default function BarChartCard({
  title,
  description,
  data,
  xKey = 'name',
  bars = [{ key: 'applicants', label: 'Applicants', color: '#4F46E5' }],
  height = 280,
  action,
  className,
  showLegend = true,
}) {
  const { isDark } = useTheme()
  const tickColor = isDark ? '#94a3b8' : '#64748b'
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.12)' : '#e2e8f0'

  return (
    <ChartCard title={title} description={description} action={action} className={className}>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 4 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis
            dataKey={xKey}
            tick={{ fill: tickColor, fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            dy={8}
            interval={0}
            tickFormatter={(value) => (value.length > 12 ? `${value.slice(0, 11)}…` : value)}
          />
          <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} width={46} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc' }} />
          {showLegend && (
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, color: tickColor, paddingBottom: 14 }}
            />
          )}
          {bars.map((bar) => (
            <Bar
              key={bar.key}
              dataKey={bar.key}
              name={bar.label}
              fill={bar.color}
              radius={[5, 5, 0, 0]}
              maxBarSize={32}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
