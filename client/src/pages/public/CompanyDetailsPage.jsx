import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Globe2,
  MapPin,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import CompanyLogo from '../../components/common/CompanyLogo'
import JobCard from '../../components/cards/JobCard'
import EmptyState from '../../components/common/EmptyState'
import DemoNotice from '../../components/common/DemoNotice'
import { companies, getCompany } from '../../mocks/companies'
import { jobs } from '../../mocks/jobs'
import { number } from '../../utils/format'

export default function CompanyDetailsPage() {
  const { companyId } = useParams()
  const company = getCompany(companyId)

  if (!company) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={Building2}
          title="Company not found"
          description="This employer profile may have moved. Browse all sample companies instead."
          action={
            <Link to="/companies" className="btn-primary btn-sm">
              <ArrowLeft className="h-3.5 w-3.5" /> All companies
            </Link>
          }
        />
      </div>
    )
  }

  const companyJobs = jobs.filter((job) => job.companyId === company.id)
  const related = companies.filter((item) => item.id !== company.id).slice(0, 3)

  return (
    <div className="container-page py-8 lg:py-12">
      <Link
        to="/companies"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All companies
      </Link>

      <section className="card mt-5 overflow-hidden p-0">
        <div className="h-24 bg-gradient-to-r from-brand-600 via-brand-500 to-blue-500 sm:h-32" />
        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-8 flex flex-col gap-4 sm:-mt-9 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <CompanyLogo company={company} size="xl" className="rounded-3xl ring-4 ring-white dark:ring-night-800" />
              <div className="pb-1">
                <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {company.name}
                </h1>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{company.industry}</span>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {company.location}</span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                <Star className="h-3.5 w-3.5 fill-current" /> {company.rating}
                <span className="font-normal text-amber-600/70 dark:text-amber-300/60">({company.reviews} reviews)</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified demo profile
              </span>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">{company.tagline}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4 dark:border-white/10">
            {[
              { label: 'Company size', value: company.size, icon: Users },
              { label: 'Founded', value: company.founded, icon: CalendarDays },
              { label: 'Open roles', value: `${companyJobs.length} sample roles`, icon: Building2 },
              { label: 'Website', value: company.website, icon: Globe2 },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label}>
                  <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    <Icon className="h-3 w-3" /> {item.label}
                  </dt>
                  <dd className="mt-1 truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{item.value}</dd>
                </div>
              )
            })}
          </dl>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-7">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">About the company</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{company.about}</p>
            <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/60 p-4 dark:border-brand-400/20 dark:bg-brand-500/10">
              <p className="text-[10px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">Mission</p>
              <p className="mt-1.5 text-sm leading-6 text-brand-900/80 dark:text-brand-100/80">{company.mission}</p>
            </div>

            <h3 className="mt-7 text-xs font-bold uppercase tracking-wider text-slate-400">How we work</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {company.values.map((value) => (
                <span key={value} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {value}
                </span>
              ))}
            </div>

            <h3 className="mt-7 text-xs font-bold uppercase tracking-wider text-slate-400">Benefits</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {company.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-brand-500" /> {benefit}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Open opportunities</h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {companyJobs.length} sample {companyJobs.length === 1 ? 'role' : 'roles'} at {company.name}
                </p>
              </div>
              <Link to={`/jobs?company=${encodeURIComponent(company.name)}`} className="btn-secondary btn-sm">
                View in search <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {companyJobs.length ? (
              <div className="grid gap-4">
                {companyJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="card p-4">
                <EmptyState
                  icon={Building2}
                  title="No open roles right now"
                  description="This demo company has no sample listings yet. Check back after the backend is connected."
                  compact
                />
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-[96px] lg:self-start">
          <div className="card p-5">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">Company snapshot</h2>
            <div className="mt-3 space-y-3 text-xs">
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Sample roles</span>
                <span className="font-semibold text-slate-900 dark:text-white">{companyJobs.length}</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Open roles listed</span>
                <span className="font-semibold text-slate-900 dark:text-white">{number(company.openRoles)}</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Reviews</span>
                <span className="font-semibold text-slate-900 dark:text-white">{company.reviews}</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Rating</span>
                <span className="font-semibold text-slate-900 dark:text-white">{company.rating} / 5</span>
              </p>
            </div>
            <Link to="/auth/register" className="btn-primary btn-sm mt-4 w-full">
              Follow this employer <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-2 text-center text-[9px] text-slate-400">Follow functionality is a backend integration point.</p>
          </div>

          <div className="card p-5">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">Similar companies</h2>
            <div className="mt-3 space-y-2">
              {related.map((item) => (
                <Link key={item.id} to={`/companies/${item.id}`} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50 dark:hover:bg-white/5">
                  <CompanyLogo company={item} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{item.name}</span>
                    <span className="block truncate text-[10px] text-slate-400">{item.industry}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
                </Link>
              ))}
            </div>
          </div>

          <DemoNotice compact />
        </aside>
      </div>
    </div>
  )
}
