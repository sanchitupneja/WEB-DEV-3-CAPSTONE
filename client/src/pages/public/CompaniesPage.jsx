import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Building2, MapPin, Search, Sparkles, Star, Users } from 'lucide-react'
import CompanyLogo from '../../components/common/CompanyLogo'
import DemoNotice from '../../components/common/DemoNotice'
import EmptyState from '../../components/common/EmptyState'
import { companies } from '../../mocks/companies'
import { jobs } from '../../mocks/jobs'
import { cn } from '../../utils/cn'

const industries = ['All industries', ...Array.from(new Set(companies.map((company) => company.industry)))]

export default function CompaniesPage() {
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('All industries')
  const [sort, setSort] = useState('roles')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    let results = companies.filter((company) => {
      if (industry !== 'All industries' && company.industry !== industry) return false
      if (!term) return true
      return [company.name, company.industry, company.location, company.tagline]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
    results = [...results].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'name') return a.name.localeCompare(b.name)
      return b.openRoles - a.openRoles
    })
    return results
  }, [query, industry, sort])

  return (
    <div className="container-page py-10 lg:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow mb-2">Hiring partners</p>
        <h1 className="text-balance font-display text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-[40px] sm:leading-[1.12] dark:text-white">
          Meet the teams building what comes next
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base dark:text-slate-400">
          Explore fictional employers in this capstone demonstration. Each company profile includes its
          mission, working style and current sample opportunities.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5" /> {companies.length} sample companies
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> {jobs.length} sample roles
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" /> All data is illustrative
          </span>
        </div>
      </div>

      <div className="card mt-8 p-4">
        <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search companies, industries or cities…"
              className="input py-2.5 pl-10"
              aria-label="Search companies"
            />
          </div>
          <select value={industry} onChange={(event) => setIndustry(event.target.value)} className="select md:w-56" aria-label="Filter by industry">
            {industries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="select md:w-44" aria-label="Sort companies">
            <option value="roles">Most open roles</option>
            <option value="rating">Highest rated</option>
            <option value="name">Company A–Z</option>
          </select>
        </div>
      </div>

      <p className="mb-4 mt-6 text-xs text-slate-500 dark:text-slate-400">
        Showing <strong className="font-semibold text-slate-800 dark:text-slate-200">{filtered.length}</strong> companies
      </p>

      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((company) => {
            const companyJobs = jobs.filter((job) => job.companyId === company.id)
            return (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="card card-hover group flex flex-col p-5 focus-ring"
              >
                <div className="flex items-start justify-between gap-3">
                  <CompanyLogo company={company} size="lg" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                    <Star className="h-3 w-3 fill-current" /> {company.rating}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
                  {company.name}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{company.tagline}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px]">
                  <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {company.industry}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <MapPin className="h-3 w-3" /> {company.location.split(',')[0]}
                  </span>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 text-[11px] dark:border-white/10">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {companyJobs.length} sample {companyJobs.length === 1 ? 'role' : 'roles'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-300">
                    View company <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="card p-4">
          <EmptyState
            icon={Building2}
            title="No companies match that search"
            description="Try another company name, a different industry or clear the search to see every sample employer."
            action={
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => {
                  setQuery('')
                  setIndustry('All industries')
                }}
              >
                Clear search
              </button>
            }
          />
        </div>
      )}

      <div className={cn('mt-8')}>
        <DemoNotice />
      </div>
    </div>
  )
}
