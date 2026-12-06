import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  Briefcase,
  Building2,
  CalendarDays,
  Eye,
  Flag,
  MapPin,
  Pause,
  Play,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import Pagination from '../../components/common/Pagination'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { adminJobs, reports } from '../../mocks/admin'
import { JOB_TYPES } from '../../utils/constants'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 7
const statusTabs = ['All', 'Active', 'Paused', 'Closed']

const statusTones = {
  All: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Active: 'bg-emerald-600 text-white',
  Paused: 'bg-amber-500 text-white',
  Closed: 'bg-slate-500 text-white',
}

export default function AdminJobsPage() {
  const loading = useDemoLoading(380)
  const [searchParams, setSearchParams] = useSearchParams()
  const [jobs, setJobs] = useState(() => adminJobs.map((job) => ({ ...job })))
  const [query, setQuery] = useState(() => searchParams.get('q') || '')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [detailJob, setDetailJob] = useState(null)
  const [removeTarget, setRemoveTarget] = useState(null)

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
    setPage(1)
  }, [searchParams])

  const counts = useMemo(
    () => ({
      All: jobs.length,
      Active: jobs.filter((job) => job.status === 'Active').length,
      Paused: jobs.filter((job) => job.status === 'Paused').length,
      Closed: jobs.filter((job) => job.status === 'Closed').length,
    }),
    [jobs],
  )

  const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0)
  const flagged = jobs.filter((job) => job.reports > 0).length

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = jobs.filter((job) => {
      if (statusFilter !== 'All' && job.status !== statusFilter) return false
      if (typeFilter !== 'All' && job.type !== typeFilter) return false
      if (!term) return true
      return [job.title, job.company, job.location, job.type].join(' ').toLowerCase().includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'applicants') return b.applicants - a.applicants
      if (sort === 'reports') return b.reports - a.reports
      if (sort === 'deadline') return new Date(a.deadline) - new Date(b.deadline)
      if (sort === 'title') return a.title.localeCompare(b.title)
      return new Date(b.postedAt) - new Date(a.postedAt)
    })
  }, [jobs, query, sort, statusFilter, typeFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function updateQuery(value) {
    setQuery(value)
    setPage(1)
    if (searchParams.get('q')) {
      const next = new URLSearchParams(searchParams)
      if (value) next.set('q', value)
      else next.delete('q')
      setSearchParams(next, { replace: true })
    }
  }

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function applyChange(id, changes) {
    setJobs((current) => current.map((job) => (job.id === id ? { ...job, ...changes } : job)))
    setDetailJob((current) => (current?.id === id ? { ...current, ...changes } : current))
  }

  function toggleStatus(job) {
    if (job.status === 'Active') {
      applyChange(job.id, { status: 'Paused' })
      toast.success(`${job.title} paused in this demo`)
      return
    }
    applyChange(job.id, { status: 'Active' })
    toast.success(`${job.title} is active again`)
  }

  function confirmRemove() {
    if (!removeTarget) return
    setJobs((current) => current.filter((job) => job.id !== removeTarget.id))
    toast.success('Listing removed from this demo')
    setRemoveTarget(null)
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

  const hasFilters = query || statusFilter !== 'All' || typeFilter !== 'All'
  const detailReports = detailJob ? reports.filter((report) => report.jobId === detailJob.id) : []

  return (
    <div>
      <PageHeader
        eyebrow="Moderation"
        title="Job management"
        description="Monitor every listing on the platform, pause suspicious roles and keep the public job board accurate."
        actions={
          <Link to="/admin/reports" className="btn-secondary btn-sm">
            <Flag className="h-3.5 w-3.5" /> Reported listings
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total listings"
          value={jobs.length}
          icon={Briefcase}
          tone="brand"
          change={`${counts.Active} active`}
          changeTone="neutral"
          helper="moderation sample"
        />
        <StatCard
          label="Applicants"
          value={number(totalApplicants)}
          icon={Users}
          tone="blue"
          change="Across all listings"
          changeTone="neutral"
        />
        <StatCard
          label="Needs attention"
          value={counts.Paused + counts.Closed}
          icon={Pause}
          tone="amber"
          change={`${counts.Paused} paused · ${counts.Closed} closed`}
          changeTone="neutral"
        />
        <StatCard
          label="Flagged listings"
          value={flagged}
          icon={Flag}
          tone="rose"
          change={`${reports.filter((report) => report.status !== 'Resolved').length} open reports`}
          changeTone="negative"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter listings by status">
        {statusTabs.map((tab) => {
          const active = statusFilter === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => updateFilter(setStatusFilter, tab)}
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

      <div className="mt-4 flex flex-col gap-3 lg:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search listings by title, company or location…"
            className="input pl-10"
            aria-label="Search listings"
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
            value={typeFilter}
            onChange={(event) => updateFilter(setTypeFilter, event.target.value)}
            className="select sm:w-40"
            aria-label="Filter by opportunity type"
          >
            <option value="All">All types</option>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => updateFilter(setSort, event.target.value)}
            className="select sm:w-44"
            aria-label="Sort listings"
          >
            <option value="recent">Most recent</option>
            <option value="applicants">Most applicants</option>
            <option value="reports">Most reports</option>
            <option value="deadline">Closing soon</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={Briefcase}
          title={hasFilters ? 'No listings match these filters' : 'No listings found'}
          description={
            hasFilters
              ? 'Try a different status, type or search term to locate the listing.'
              : 'Moderated listings will appear here once the backend job catalogue is connected.'
          }
          action={
            hasFilters ? (
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  updateQuery('')
                  setStatusFilter('All')
                  setTypeFilter('All')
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
            <table className="table-base min-w-[1000px]">
              <thead>
                <tr>
                  <th>Listing</th>
                  <th>Type</th>
                  <th>Applicants</th>
                  <th>Reports</th>
                  <th>Posted</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900 dark:text-white">{job.title}</p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                          <Building2 className="h-2.5 w-2.5" /> {job.company}
                          <span aria-hidden="true">·</span>
                          <MapPin className="h-2.5 w-2.5" /> {job.location}
                        </p>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {job.type}
                      </span>
                    </td>
                    <td className="text-xs font-semibold text-slate-700 dark:text-slate-200">{job.applicants}</td>
                    <td>
                      {job.reports > 0 ? (
                        <span className="badge bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">
                          <Flag className="h-3 w-3" /> {job.reports}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">None</span>
                      )}
                    </td>
                    <td className="text-xs text-slate-500 dark:text-slate-400">{formatDate(job.postedAt)}</td>
                    <td>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{formatDate(job.deadline)}</p>
                    </td>
                    <td>
                      <StatusBadge status={job.status} />
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => setDetailJob(job)}
                          title="Review listing"
                          aria-label={`Review ${job.title}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => toggleStatus(job)}
                          title={job.status === 'Active' ? 'Pause listing' : 'Activate listing'}
                          aria-label={job.status === 'Active' ? `Pause ${job.title}` : `Activate ${job.title}`}
                        >
                          {job.status === 'Active' ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                          onClick={() => setRemoveTarget(job)}
                          title="Remove listing"
                          aria-label={`Remove ${job.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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
              Showing {paged.length} of {filtered.length} matching listings
            </p>
            <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      )}

      <DemoNotice className="mt-6">
        Moderation actions are local to this browser session. A backend must enforce listing ownership, publish
        rules and an auditable removal reason.
      </DemoNotice>

      <Modal
        open={Boolean(detailJob)}
        onClose={() => setDetailJob(null)}
        title="Listing review"
        description={detailJob ? `${detailJob.title} at ${detailJob.company}` : ''}
        size="lg"
        footer={
          detailJob ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                onClick={() => {
                  setRemoveTarget(detailJob)
                  setDetailJob(null)
                }}
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove listing
              </button>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setDetailJob(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className={cn('btn-sm', detailJob.status === 'Active' ? 'btn-secondary' : 'btn-primary')}
                  onClick={() => toggleStatus(detailJob)}
                >
                  {detailJob.status === 'Active' ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> Pause listing
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Activate listing
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        {detailJob && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{detailJob.title}</h3>
                  <StatusBadge status={detailJob.status} />
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {detailJob.company} · {detailJob.type} · {detailJob.location}
                </p>
              </div>
              <span className="badge bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                {detailJob.id}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Applicants', value: detailJob.applicants, icon: Users },
                { label: 'Reports', value: detailJob.reports, icon: Flag },
                { label: 'Posted', value: formatDate(detailJob.postedAt), icon: CalendarDays },
                { label: 'Deadline', value: formatDate(detailJob.deadline), icon: CalendarDays },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 px-3.5 py-3 dark:border-white/10">
                  <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    <item.icon className="h-3 w-3" /> {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Linked reports</h4>
                <Link
                  to="/admin/reports"
                  className="text-[10px] font-semibold text-brand-600 hover:underline dark:text-brand-300"
                >
                  Open moderation queue
                </Link>
              </div>
              {detailReports.length === 0 ? (
                <p className="mt-2 rounded-xl bg-emerald-50/70 px-4 py-3 text-xs text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                  No reports are linked to this listing in the demo dataset.
                </p>
              ) : (
                <div className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-white/10 dark:border-white/10">
                  {detailReports.map((report) => (
                    <div key={report.id} className="flex items-start justify-between gap-3 px-3.5 py-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{report.reason}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">
                          {report.reporter} · {formatDate(report.date)}
                        </p>
                      </div>
                      <StatusBadge status={report.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl bg-slate-50 px-4 py-3 text-[11px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
              Review the public listing, company verification state and any reports before removing a role. In
              production this decision should require a written reason and notify the employer.
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        onConfirm={confirmRemove}
        title="Remove this listing?"
        description={
          removeTarget
            ? `${removeTarget.title} from ${removeTarget.company} will be removed from this demonstration moderation view. Public mock job data is not changed.`
            : ''
        }
        confirmLabel="Remove listing"
      />
    </div>
  )
}
