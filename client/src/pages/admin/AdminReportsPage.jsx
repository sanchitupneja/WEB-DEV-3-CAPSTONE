import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Eye,
  FileText,
  Flag,
  MessageSquare,
  Search,
  ShieldCheck,
  UserRound,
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
import { reports as demoReports } from '../../mocks/admin'
import { formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 5
const statusTabs = ['All', 'Open', 'In Review', 'Resolved']
const severityOptions = ['All', 'High', 'Medium', 'Low']

const severityStyles = {
  High: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20',
  Medium: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20',
  Low: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10',
}

const severityRank = { High: 0, Medium: 1, Low: 2 }

const statusTones = {
  All: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Open: 'bg-rose-600 text-white',
  'In Review': 'bg-amber-500 text-white',
  Resolved: 'bg-emerald-600 text-white',
}

export default function AdminReportsPage() {
  const loading = useDemoLoading(380)
  const [cases, setCases] = useState(() => demoReports.map((report) => ({ ...report })))
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [reviewTarget, setReviewTarget] = useState(null)
  const [noteDraft, setNoteDraft] = useState('')
  const [resolveTarget, setResolveTarget] = useState(null)

  useEffect(() => {
    setPage(1)
  }, [statusFilter, severityFilter, query, sort])

  const counts = useMemo(
    () => ({
      All: cases.length,
      Open: cases.filter((item) => item.status === 'Open').length,
      'In Review': cases.filter((item) => item.status === 'In Review').length,
      Resolved: cases.filter((item) => item.status === 'Resolved').length,
    }),
    [cases],
  )

  const highPriority = cases.filter((item) => item.severity === 'High' && item.status !== 'Resolved').length

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = cases.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false
      if (severityFilter !== 'All' && item.severity !== severityFilter) return false
      if (!term) return true
      return [item.listing, item.company, item.reason, item.reporter, item.details]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'severity') return severityRank[a.severity] - severityRank[b.severity]
      if (sort === 'status') return a.status.localeCompare(b.status)
      return new Date(b.date) - new Date(a.date)
    })
  }, [cases, query, severityFilter, sort, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function applyChange(id, changes) {
    setCases((current) => current.map((item) => (item.id === id ? { ...item, ...changes } : item)))
    setReviewTarget((current) => (current?.id === id ? { ...current, ...changes } : current))
  }

  function openReview(report) {
    setReviewTarget(report)
    setNoteDraft(report.notes || '')
  }

  function saveNote() {
    if (!reviewTarget) return
    applyChange(reviewTarget.id, { notes: noteDraft.trim() })
    toast.success('Moderator note saved to this demo case')
  }

  function advanceCase(report) {
    if (report.status === 'Open') {
      applyChange(report.id, { status: 'In Review', notes: noteDraft.trim() || report.notes })
      toast.success('Case moved to In Review')
      return
    }
    if (report.status === 'In Review') {
      setResolveTarget(report)
      return
    }
    applyChange(report.id, { status: 'Open' })
    toast('Case reopened for review')
  }

  function confirmResolve() {
    if (!resolveTarget) return
    applyChange(resolveTarget.id, {
      status: 'Resolved',
      notes: noteDraft.trim() || resolveTarget.notes || 'Resolved by platform administrator in this demo.',
    })
    toast.success('Report resolved in this demo')
    setResolveTarget(null)
    setReviewTarget(null)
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
        <div className="mt-6 space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-32 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  const hasFilters = query || statusFilter !== 'All' || severityFilter !== 'All'

  return (
    <div>
      <PageHeader
        eyebrow="Moderation"
        title="Reported listings"
        description="Investigate community reports, document moderator decisions and protect candidates from misleading opportunities."
        actions={
          <Link to="/admin/jobs" className="btn-secondary btn-sm">
            <Flag className="h-3.5 w-3.5" /> Job management
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total cases"
          value={cases.length}
          icon={Flag}
          tone="brand"
          change="Demo moderation set"
          changeTone="neutral"
        />
        <StatCard
          label="Open"
          value={counts.Open}
          icon={AlertTriangle}
          tone="rose"
          change="Awaiting first review"
          changeTone="negative"
        />
        <StatCard
          label="In review"
          value={counts['In Review']}
          icon={Clock3}
          tone="amber"
          change="Investigation underway"
          changeTone="neutral"
        />
        <StatCard
          label="High priority"
          value={highPriority}
          icon={ShieldCheck}
          tone="violet"
          change="Unresolved high severity"
          changeTone="negative"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter reports by status">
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

      <div className="mt-4 flex flex-col gap-3 lg:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by listing, company, reporter or reason…"
            className="input pl-10"
            aria-label="Search reports"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <select
            value={severityFilter}
            onChange={(event) => setSeverityFilter(event.target.value)}
            className="select sm:w-40"
            aria-label="Filter by severity"
          >
            {severityOptions.map((severity) => (
              <option key={severity} value={severity}>
                {severity === 'All' ? 'All severities' : `${severity} severity`}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="select sm:w-44"
            aria-label="Sort reports"
          >
            <option value="recent">Newest first</option>
            <option value="severity">Highest severity</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={CheckCircle2}
          title={hasFilters ? 'No reports match these filters' : 'Moderation queue is clear'}
          description={
            hasFilters
              ? 'Try a different status, severity or search term to find the case you need.'
              : 'New community reports will appear here once the moderation API is connected.'
          }
          action={
            hasFilters ? (
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  setStatusFilter('All')
                  setSeverityFilter('All')
                  setQuery('')
                }}
              >
                Clear filters
              </button>
            ) : null
          }
        />
      ) : (
        <div className="mt-5 space-y-3">
          {paged.map((report) => (
            <article key={report.id} className="card overflow-hidden">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
                <span
                  className={cn(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                    report.severity === 'High'
                      ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300'
                      : report.severity === 'Medium'
                        ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                  )}
                >
                  <Flag className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">{report.reason}</h2>
                    <StatusBadge status={report.status} />
                    <span className={cn('badge', severityStyles[report.severity])}>{report.severity} severity</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {report.listing} · {report.company}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {report.details}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <UserRound className="h-3 w-3" /> {report.reporter}
                    </span>
                    <span>{formatDate(report.date)}</span>
                    <span className="flex items-center gap-1">
                      <FileText className="h-3 w-3" /> {report.evidence}
                    </span>
                    {report.notes && (
                      <span className="flex items-center gap-1 text-brand-600 dark:text-brand-300">
                        <MessageSquare className="h-3 w-3" /> Note added
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch">
                  <button type="button" className="btn-primary btn-sm" onClick={() => openReview(report)}>
                    <Eye className="h-3.5 w-3.5" /> {report.status === 'Resolved' ? 'View case' : 'Review case'}
                  </button>
                  <Link to="/admin/jobs" className="btn-secondary btn-sm">
                    View listing
                  </Link>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-2 text-[10px] text-slate-400 dark:border-white/10 dark:bg-white/[0.02]">
                <span>Case {report.id.toUpperCase()} · Reporter {report.reporterEmail}</span>
                <span>Linked job ID: {report.jobId}</span>
              </div>
            </article>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-slate-400">
              Showing {paged.length} of {filtered.length} matching cases
            </p>
            <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      )}

      <DemoNotice className="mt-6">
        Report decisions are local to this session. Production should preserve reporter privacy, store evidence
        securely and log moderator identity, reason and timestamps for every action.
      </DemoNotice>

      <Modal
        open={Boolean(reviewTarget)}
        onClose={() => setReviewTarget(null)}
        title="Moderation case"
        description={reviewTarget ? `${reviewTarget.reason} — ${reviewTarget.company}` : ''}
        size="lg"
        footer={
          reviewTarget ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={saveNote}
                disabled={noteDraft === (reviewTarget.notes || '')}
              >
                <MessageSquare className="h-3.5 w-3.5" /> Save note
              </button>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setReviewTarget(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className={cn('btn-sm', reviewTarget.status === 'Resolved' ? 'btn-secondary' : 'btn-primary')}
                  onClick={() => advanceCase(reviewTarget)}
                >
                  {reviewTarget.status === 'Resolved' ? (
                    <>
                      <ArrowRight className="h-3.5 w-3.5" /> Reopen case
                    </>
                  ) : reviewTarget.status === 'In Review' ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Resolve report
                    </>
                  ) : (
                    <>
                      <ClipboardCheck className="h-3.5 w-3.5" /> Start review
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        {reviewTarget && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={reviewTarget.status} />
              <span className={cn('badge', severityStyles[reviewTarget.severity])}>
                {reviewTarget.severity} severity
              </span>
              <span className="badge bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300">
                {reviewTarget.id.toUpperCase()}
              </span>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{reviewTarget.reason}</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {reviewTarget.listing} · {reviewTarget.company} · Reported {formatDate(reviewTarget.date)}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{reviewTarget.details}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 px-4 py-3 dark:border-white/10">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Reporter</p>
                <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{reviewTarget.reporter}</p>
                <p className="mt-0.5 truncate text-[10px] text-slate-400">{reviewTarget.reporterEmail}</p>
              </div>
              <div className="rounded-xl border border-slate-200 px-4 py-3 dark:border-white/10">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Evidence</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  <FileText className="h-3.5 w-3.5 text-slate-400" /> {reviewTarget.evidence}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">Attachments are placeholders in this demo</p>
              </div>
            </div>

            <div>
              <label htmlFor="moderator-note" className="label">
                Moderator note
              </label>
              <textarea
                id="moderator-note"
                value={noteDraft}
                onChange={(event) => setNoteDraft(event.target.value)}
                rows={4}
                className="textarea"
                placeholder="Summarise the investigation and the decision rationale…"
              />
              <p className="help-text">
                Notes stay in this session. Use them to practice a clear, auditable moderation workflow.
              </p>
            </div>

            {reviewTarget.status === 'Resolved' && (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-50/70 px-4 py-3 text-[11px] leading-5 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                This case is marked resolved. Reopening it will put it back in the open queue for another review.
              </div>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(resolveTarget)}
        onClose={() => setResolveTarget(null)}
        onConfirm={confirmResolve}
        title="Resolve this report?"
        description={
          resolveTarget
            ? `${resolveTarget.reason} against ${resolveTarget.company} will be marked resolved. Add a moderator note first if you need to document the decision. This only updates the demonstration state.`
            : ''
        }
        confirmLabel="Resolve report"
        variant="primary"
      />
    </div>
  )
}
