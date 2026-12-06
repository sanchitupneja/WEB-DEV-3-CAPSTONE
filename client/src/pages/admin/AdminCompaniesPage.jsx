import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  BadgeCheck,
  Ban,
  Briefcase,
  Building2,
  Check,
  Eye,
  ExternalLink,
  Flag,
  Globe2,
  MapPin,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import CompanyLogo from '../../components/common/CompanyLogo'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { adminCompanies, adminJobs } from '../../mocks/admin'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const statusTabs = ['All', 'Verified', 'Pending', 'Suspended']

const statusTones = {
  All: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Verified: 'bg-emerald-600 text-white',
  Pending: 'bg-amber-500 text-white',
  Suspended: 'bg-rose-600 text-white',
}

const verificationChecks = [
  'Company name and registration match',
  'Official website resolves correctly',
  'Hiring contact identity confirmed',
  'No unresolved high-severity reports',
]

export default function AdminCompaniesPage() {
  const loading = useDemoLoading(380)
  const [searchParams, setSearchParams] = useSearchParams()
  const [companies, setCompanies] = useState(() => adminCompanies.map((company) => ({ ...company })))
  const [query, setQuery] = useState(() => searchParams.get('q') || '')
  const [statusFilter, setStatusFilter] = useState('All')
  const [industryFilter, setIndustryFilter] = useState('All')
  const [sort, setSort] = useState('jobs')
  const [detailCompany, setDetailCompany] = useState(null)
  const [suspendTarget, setSuspendTarget] = useState(null)

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const industries = useMemo(
    () => ['All', ...Array.from(new Set(adminCompanies.map((company) => company.industry))).sort()],
    [],
  )

  const counts = useMemo(
    () => ({
      All: companies.length,
      Verified: companies.filter((company) => company.status === 'Verified').length,
      Pending: companies.filter((company) => company.status === 'Pending').length,
      Suspended: companies.filter((company) => company.status === 'Suspended').length,
    }),
    [companies],
  )

  const totalReports = companies.reduce((sum, company) => sum + company.reports, 0)

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = companies.filter((company) => {
      if (statusFilter !== 'All' && company.status !== statusFilter) return false
      if (industryFilter !== 'All' && company.industry !== industryFilter) return false
      if (!term) return true
      return [company.name, company.industry, company.location, company.website]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'applications') return b.applications - a.applications
      if (sort === 'reports') return b.reports - a.reports
      if (sort === 'recent') return new Date(b.joinedAt) - new Date(a.joinedAt)
      return b.jobs - a.jobs
    })
  }, [companies, industryFilter, query, sort, statusFilter])

  function updateQuery(value) {
    setQuery(value)
    if (searchParams.get('q')) {
      const next = new URLSearchParams(searchParams)
      if (value) next.set('q', value)
      else next.delete('q')
      setSearchParams(next, { replace: true })
    }
  }

  function applyChange(id, changes) {
    setCompanies((current) => current.map((company) => (company.id === id ? { ...company, ...changes } : company)))
    setDetailCompany((current) => (current?.id === id ? { ...current, ...changes } : current))
  }

  function verifyCompany(company) {
    const verifying = !company.verified
    applyChange(company.id, {
      verified: verifying,
      status: verifying ? 'Verified' : 'Pending',
    })
    toast.success(verifying ? `${company.name} marked as verified` : `${company.name} moved back to pending`)
  }

  function confirmSuspend() {
    if (!suspendTarget) return
    const restore = suspendTarget.status === 'Suspended'
    applyChange(suspendTarget.id, {
      status: restore ? 'Pending' : 'Suspended',
      verified: false,
    })
    toast.success(restore ? `${suspendTarget.name} restored to pending review` : `${suspendTarget.name} suspended`)
    setSuspendTarget(null)
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="mt-6 h-72 rounded-2xl" />
      </div>
    )
  }

  const hasFilters = query || statusFilter !== 'All' || industryFilter !== 'All'
  const detailListings = detailCompany
    ? adminJobs.filter((job) => job.company === detailCompany.name)
    : []

  return (
    <div>
      <PageHeader
        eyebrow="People & companies"
        title="Company directory"
        description="Verify employer profiles, monitor listing activity and act on companies with unresolved moderation reports."
        actions={
          <Link to="/admin/reports" className="btn-secondary btn-sm">
            <Flag className="h-3.5 w-3.5" /> Reported listings
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Companies"
          value={companies.length}
          icon={Building2}
          tone="brand"
          change="Demo directory"
          changeTone="neutral"
        />
        <StatCard
          label="Verified"
          value={counts.Verified}
          icon={BadgeCheck}
          tone="emerald"
          change={`${counts.Pending} pending`}
          changeTone="neutral"
          helper="registration checks"
        />
        <StatCard
          label="Open roles"
          value={number(companies.reduce((sum, company) => sum + company.jobs, 0))}
          icon={Briefcase}
          tone="blue"
          change="Sample listings"
          changeTone="neutral"
        />
        <StatCard
          label="Company reports"
          value={totalReports}
          icon={Flag}
          tone="rose"
          change={`${companies.filter((company) => company.reports > 0).length} companies flagged`}
          changeTone="negative"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter companies by status">
        {statusTabs.map((tab) => {
          const active = statusFilter === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatusFilter(tab)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition',
                active
                  ? statusTones[tab]
                  : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:text-white',
              )}
            >
              {tab}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                  active ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                )}
              >
                {counts[tab]}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search companies by name, industry, city or website…"
            className="input pl-10"
            aria-label="Search companies"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <select
            value={industryFilter}
            onChange={(event) => setIndustryFilter(event.target.value)}
            className="select sm:w-52"
            aria-label="Filter by industry"
          >
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry === 'All' ? 'All industries' : industry}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="select sm:w-44"
            aria-label="Sort companies"
          >
            <option value="jobs">Most open roles</option>
            <option value="applications">Most applications</option>
            <option value="reports">Most reports</option>
            <option value="recent">Newest first</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={Building2}
          title={hasFilters ? 'No companies match these filters' : 'No companies found'}
          description={
            hasFilters
              ? 'Try a different status, industry or search term to locate the employer profile.'
              : 'Employer profiles will appear here once the backend company directory is connected.'
          }
          action={
            hasFilters ? (
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  updateQuery('')
                  setStatusFilter('All')
                  setIndustryFilter('All')
                }}
              >
                Clear filters
              </button>
            ) : null
          }
        />
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card dark:border-white/10 dark:bg-night-800">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[1020px]">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Roles</th>
                  <th>Applications</th>
                  <th>Reports</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((company) => (
                  <tr key={company.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <CompanyLogo company={company} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900 dark:text-white">{company.name}</p>
                          <p className="truncate text-[10px] text-slate-400">
                            {company.industry} · {company.size}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <p className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                        <MapPin className="h-3 w-3 text-slate-400" /> {company.location}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                        <Globe2 className="h-2.5 w-2.5" /> {company.website}
                      </p>
                    </td>
                    <td>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{company.jobs}</p>
                      <p className="text-[10px] text-slate-400">{company.members} team members</p>
                    </td>
                    <td className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {number(company.applications)}
                    </td>
                    <td>
                      {company.reports > 0 ? (
                        <span className="badge bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">
                          <Flag className="h-3 w-3" /> {company.reports}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">None</span>
                      )}
                    </td>
                    <td>
                      <StatusBadge status={company.status} />
                    </td>
                    <td className="text-xs text-slate-500 dark:text-slate-400">{formatDate(company.joinedAt)}</td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => setDetailCompany(company)}
                          title="View company"
                          aria-label={`View ${company.name}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => verifyCompany(company)}
                          title={company.verified ? 'Move back to pending' : 'Verify company'}
                          aria-label={company.verified ? `Remove verification for ${company.name}` : `Verify ${company.name}`}
                        >
                          <BadgeCheck className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className={cn(
                            'icon-btn h-8 w-8',
                            company.status === 'Suspended'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-400 hover:text-rose-600 dark:hover:text-rose-400',
                          )}
                          onClick={() => setSuspendTarget(company)}
                          title={company.status === 'Suspended' ? 'Restore company' : 'Suspend company'}
                          aria-label={company.status === 'Suspended' ? `Restore ${company.name}` : `Suspend ${company.name}`}
                        >
                          {company.status === 'Suspended' ? <RotateCcw className="h-3.5 w-3.5" /> : <Ban className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 dark:border-white/10">
            <p className="text-[11px] text-slate-400">
              Showing {filtered.length} of {companies.length} employer profiles
            </p>
            <p className="text-[10px] text-slate-400">Demo data · {number(totalReports)} company-linked reports</p>
          </div>
        </div>
      )}

      <DemoNotice className="mt-6">
        Company verification and suspensions are session-only. The backend should attach documents, reviewer notes
        and an immutable audit trail to every decision.
      </DemoNotice>

      <Modal
        open={Boolean(detailCompany)}
        onClose={() => setDetailCompany(null)}
        title="Company profile"
        description={detailCompany ? `Review ${detailCompany.name} in the admin directory.` : ''}
        size="lg"
        footer={
          detailCompany ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                onClick={() => {
                  setSuspendTarget(detailCompany)
                  setDetailCompany(null)
                }}
              >
                <Ban className="h-3.5 w-3.5" /> Suspend company
              </button>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setDetailCompany(null)}>
                  Close
                </button>
                <button type="button" className="btn-primary btn-sm" onClick={() => verifyCompany(detailCompany)}>
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {detailCompany.verified ? 'Move to pending' : 'Verify company'}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        {detailCompany && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <CompanyLogo company={detailCompany} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{detailCompany.name}</h3>
                  <StatusBadge status={detailCompany.status} />
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {detailCompany.industry} · {detailCompany.size}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {detailCompany.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe2 className="h-3 w-3" /> {detailCompany.website}
                  </span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Open roles', value: detailCompany.jobs },
                { label: 'Team', value: detailCompany.members },
                { label: 'Applications', value: number(detailCompany.applications) },
                { label: 'Reports', value: detailCompany.reports },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl bg-slate-50 px-3 py-2.5 text-center dark:bg-white/[0.03]">
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white">{stat.value}</p>
                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Verification checklist</h4>
              <div className="mt-2 space-y-1.5">
                {verificationChecks.map((check, index) => {
                  const complete = detailCompany.verified || (index < 2 && detailCompany.status !== 'Suspended')
                  return (
                    <div
                      key={check}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 dark:border-white/10"
                    >
                      <span className="text-xs text-slate-600 dark:text-slate-300">{check}</span>
                      {complete ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <Check className="h-3.5 w-3.5" /> Complete
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400">Action needed</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Listings in this demo</h4>
                <Link to="/admin/jobs" className="text-[10px] font-semibold text-brand-600 hover:underline dark:text-brand-300">
                  Open job management
                </Link>
              </div>
              {detailListings.length === 0 ? (
                <p className="mt-2 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
                  No sample listings are linked to this company in the moderation dataset.
                </p>
              ) : (
                <div className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-white/10 dark:border-white/10">
                  {detailListings.map((job) => (
                    <div key={job.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{job.title}</p>
                        <p className="text-[10px] text-slate-400">
                          {job.applicants} applicants · {job.reports} reports
                        </p>
                      </div>
                      <StatusBadge status={job.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-slate-50 px-4 py-3 text-[11px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Website and document links are demonstration placeholders. Connect the company admin endpoints before
              exposing real employer data.
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(suspendTarget)}
        onClose={() => setSuspendTarget(null)}
        onConfirm={confirmSuspend}
        title={suspendTarget?.status === 'Suspended' ? 'Restore this company?' : 'Suspend this company?'}
        description={
          suspendTarget
            ? suspendTarget.status === 'Suspended'
              ? `${suspendTarget.name} will return to pending verification. Its sample listings are unchanged.`
              : `${suspendTarget.name} will be suspended and marked unverified. Listings remain visible in the demo directory for review.`
            : ''
        }
        confirmLabel={suspendTarget?.status === 'Suspended' ? 'Restore company' : 'Suspend company'}
        variant={suspendTarget?.status === 'Suspended' ? 'primary' : 'danger'}
      />
    </div>
  )
}
