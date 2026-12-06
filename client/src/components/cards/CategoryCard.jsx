import { Link } from 'react-router-dom'
import {
  BarChart3,
  Code,
  Layers,
  Landmark,
  Megaphone,
  Palette,
  Users,
  Workflow,
} from 'lucide-react'
import { cn } from '../../utils/cn'

const iconMap = {
  Code2: Code,
  Palette,
  ChartNoAxesCombined: BarChart3,
  Layers3: Layers,
  Megaphone,
  Landmark,
  UsersRound: Users,
  Workflow,
}

const tones = {
  indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300',
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300',
  cyan: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-300',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300',
  teal: 'bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-300',
}

export default function CategoryCard({ category }) {
  const Icon = iconMap[category.icon] || Layers
  const searchTerm = category.name.split(' & ')[0]

  return (
    <Link
      to={`/jobs?q=${encodeURIComponent(searchTerm)}`}
      className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift dark:border-white/10 dark:bg-night-800 dark:hover:border-brand-400/30"
    >
      <span className={cn('grid h-11 w-11 place-items-center rounded-xl', tones[category.color])}>
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-sm font-bold text-slate-900 dark:text-white">{category.name}</h3>
      <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">{category.blurb}</p>
      <p className="mt-3 text-[11px] font-semibold text-brand-600 dark:text-brand-300">
        {category.count} open roles
      </p>
    </Link>
  )
}
