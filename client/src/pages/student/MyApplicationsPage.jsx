import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  Clock3,
  Download,
  Eye,
  FileText,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/common/EmptyState'
import StatusBadge from '../../components/common/StatusBadge'
import CompanyLogo from '../../components/common/CompanyLogo'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import Pagination from '../../components/common/Pagination'
import ApplicationTimeline from '../../components/cards/ApplicationTimeline'
import { Skeleton } from '../../components/common/Skeleton'
import { useApplications } from '../../context/ApplicationsContext'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { APPLICATION_STATUSES } from '../../utils/constants'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 6

const filterTones = {
  All: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Applied: 'bg-sky-600 text-white',
  'Under Review': 'bg-amber-500 text-white',
  Shortlisted: 'bg-violet-600 text-white',
  Interview: 'bg-brand-600 text-white',
  Selected: 'bg-emerald-600 text-white',
  Rejected: 'bg-rose-600 text-white',
}

export default function MyApplicationsPage() {
  const loading = useDemoLoading(420)
  const { applications } = useApplications()
  const [status, setStatus] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState(null)
  const [withdrawTarget, setWithdrawTarget] = useState(null)
  const [withdrawn, setWithdrawn] = useState([])

  const activeApplications = applications.filter((application) => !withdrawn.includes(application.id))

  const counts = useMemo(() => {
    const result = { All: activeApplications.length }
    APPLICATION_STATUSES.forEach((item) => {
      result[item] = activeApplications.filter((application) => application.status === item).length
    })
    return result
  }, [activeApplications])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = activeApplications.filter((application) => {
      if (status !== 'All' && application.status !== status) return false
      if (!term) return true
      return [application.jobTitle, application.company.name, application.location, application.type]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'match') return b.match - a.match
      if (sort === 'company') return a.company.name.localeCompare(b.company.name)
      return new Date(b.appliedAt) - new Date(a.appliedAt)
    })
  }, [activeApplications, query, sort, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function handleExport() {
    if (activeApplications.length === 0) {
      toast.error('There are no applications to export')
      return
    }
    const rows = [
      ['Role', 'Company', 'Location', 'Type', 'Status', 'Match', 'Applied on'],
      ...activeApplications.map((application) => [
        application.jobTitle,
        application.company.name,
        application.location,
        application.type,
        application.status,
        `${application.match}%`,
        application.appliedAt,
      ]),
    ]
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'careerbridge-demo-applications.csv'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Demo tracker exported as CSV')
  }

  function confirmWithdraw() {
    if (!withdrawTarget) return
    setWithdrawn((current) => [...current, withdrawTarget.id])
    toast.success('Withdrawal recorded in this demo session')
    setWithdrawTarget(null)
    setDetail(null)
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-28 rounded-xl" />
          ))}
        </div>
        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-52 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Application tracker"
        title="My applications"
        description="Every role you have applied for in this demo, with its latest status and full stage timeline."
        actions={
          <>
            <button type="button" className="btn-secondary btn-sm" onClick={handleExport}>
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <Link to="/student/jobs" className="btn-primary btn-sm">
              Explore jobs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total applications', value: activeApplications.length, icon: ClipboardList, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-300' },
          { label: 'In progress', value: counts.Applied + counts['Under Review'] + counts.Shortlisted + counts.Interview, icon: Clock3, tone: 'text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-300' },
          { label: 'Interviews', value: counts.Interview, icon: CalendarDays, tone: 'text-violet-600 bg-violet-50 dark:bg-violet-500/10 dark:text-violet-300' },
          { label: 'Offers', value: counts.Selected, icon: Sparkles, tone: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-300' },
        ].map((item) => (
          <div key={item.label} className="card flex items-center gap-3.5 p-4">
            <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', item.tone)}>
              <item.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xl font-bold leading-none text-slate-900 dark:text-white">
                {number(item.value)}
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter applications by status">
        {['All', ...APPLICATION_STATUSES].map((item) => {
          const active = status === item
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => updateFilter(setStatus, item)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition',
                active
                  ? filterTones[item]
                  : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:text-white',
              )}
            >
              {item}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                  active ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                )}
              >
                {counts[item] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilter(setQuery, event.target.value)}
            placeholder="Search by role, company or location…"
            className="input pl-10"
            aria-label="Search applications"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateFilter(setQuery, '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <select
          value={sort}
          onChange={(event) => updateFilter(setSort, event.target.value)}
          className="select sm:w-44"
          aria-label="Sort applications"
        >
          <option value="recent">Most recent</option>
          <option value="match">Best match</option>
          <option value="company">Company A–Z</option>
        </select>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          className="mt-6"
          icon={ClipboardList}
          title={query || status !== 'All' ? 'No applications match these filters' : 'No applications yet'}
          description={
            query || status !== 'All'
              ? 'Try a different status or clear the search to see the rest of your demo tracker.'
              : 'When you apply for a role in the student workspace, it will appear here with its full timeline.'
          }
          action={
            <Link to="/student/jobs" className="btn-primary btn-sm">
              <BriefcaseBusiness className="h-3.5 w-3.5" /> Browse opportunities
            </Link>
          }
        />
      ) : (
        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {paged.map((application) => (
            <article key={application.id} className="card card-hover flex flex-col p-5">
              <div className="flex items-start gap-3.5">
                <CompanyLogo company={application.company} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-base font-bold text-slate-900 dark:text-white">
                        {application.jobTitle}
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {application.company.name}
                      </p>
                    </div>
                    <StatusBadge status={application.status} />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {application.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BriefcaseBusiness className="h-3 w-3" /> {application.type}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3 w-3" /> Applied {formatDate(application.appliedAt)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3.5 line-clamp-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
                {application.note}
              </p>

              {application.interview && (
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50/60 px-3.5 py-2.5 text-[11px] dark:border-brand-400/20 dark:bg-brand-500/5">
                  <CalendarDays className="h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-300" />
                  <span className="text-slate-600 dark:text-slate-300">
                    Interview · {formatDate(application.interview.date)} at {application.interview.time} ·{' '}
                    {application.interview.mode}
                  </span>
                </div>
              )}

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Sparkles className="h-3 w-3 text-brand-400" /> {application.match}% demo match
                </span>
                <div className="flex gap-2">
                  <Link to={`/student/jobs/${application.jobId}`} className="btn-secondary btn-sm">
                    View job
                  </Link>
                  <button type="button" className="btn-primary btn-sm" onClick={() => setDetail(application)}>
                    <Eye className="h-3.5 w-3.5" /> Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Pagination
        page={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
        className="mt-7"
      />

      <DemoNotice className="mt-6">
        Application statuses are sample data. The export is generated in your browser and nothing is sent to a
        server.
      </DemoNotice>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.jobTitle || 'Application'}
        description={detail ? `${detail.company.name} · Applied ${formatDate(detail.appliedAt)}` : ''}
        size="lg"
        footer={
          detail ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                onClick={() => setWithdrawTarget(detail)}
                disabled={['Selected', 'Rejected'].includes(detail.status)}
              >
                Withdraw application
              </button>
              <div className="flex gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setDetail(null)}>
                  Close
                </button>
                <Link to={`/student/jobs/${detail.jobId}`} className="btn-primary btn-sm">
                  View role <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : null
        }
      >
        {detail && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <CompanyLogo company={detail.company} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">{detail.jobTitle}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {detail.company.name} · {detail.location} · {detail.workMode}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {detail.salaryLabel}
                </p>
              </div>
              <StatusBadge status={detail.status} />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Applied on', value: formatDate(detail.appliedAt) },
                { label: 'Opportunity', value: detail.type },
                { label: 'Skill match', value: `${detail.match}%` },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-brand-600 dark:text-brand-300" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Latest update</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{detail.note}</p>
            </div>

            {detail.interview && (
              <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4 dark:border-brand-400/20 dark:bg-brand-500/5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <CalendarDays className="h-4 w-4 text-brand-600 dark:text-brand-300" /> Interview details
                </h3>
                <div className="mt-3 grid gap-2 text-xs text-slate-600 sm:grid-cols-2 dark:text-slate-300">
                  <p>Date: {formatDate(detail.interview.date)}</p>
                  <p>Time: {detail.interview.time}</p>
                  <p>Mode: {detail.interview.mode}</p>
                  <p>Interviewer: {detail.interview.interviewer}</p>
                </div>
              </div>
            )}

            <div>
              <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">Application timeline</h3>
              <ApplicationTimeline timeline={detail.timeline} />
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(withdrawTarget)}
        onClose={() => setWithdrawTarget(null)}
        onConfirm={confirmWithdraw}
        title="Withdraw this application?"
        description={
          withdrawTarget
            ? `Your application for ${withdrawTarget.jobTitle} at ${withdrawTarget.company.name} will be removed from this demo tracker.`
            : ''
        }
        confirmLabel="Withdraw"
      />
    </div>
  )
}
