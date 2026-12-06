import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import CompanyLogo from '../common/CompanyLogo'
import { COMPANY_COLORS } from '../../utils/constants'

export default function CompanyCard({ company }) {
  const palette = COMPANY_COLORS[company.color] || COMPANY_COLORS.indigo

  return (
    <Link
      to={`/jobs?company=${encodeURIComponent(company.name)}`}
      className="card card-hover group flex flex-col p-5 focus-ring"
    >
      <div className="flex items-start justify-between">
        <CompanyLogo company={company} size="lg" />
        <span className="grid h-8 w-8 place-items-center rounded-lg text-slate-300 transition group-hover:bg-slate-50 group-hover:text-brand-600 dark:text-slate-600 dark:group-hover:bg-white/5 dark:group-hover:text-brand-300">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">{company.name}</h3>
      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{company.tagline}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 text-[11px]">
        <span className={`badge ${palette.soft}`}>{company.industry}</span>
        <span className="inline-flex items-center gap-1 text-slate-400">
          <MapPin className="h-3 w-3" />
          {company.location.split(',')[0]}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] dark:border-white/10">
        <span className="font-semibold text-slate-600 dark:text-slate-300">{company.openRoles} open roles</span>
        <span className="text-slate-400">View opportunities</span>
      </div>
    </Link>
  )
}
