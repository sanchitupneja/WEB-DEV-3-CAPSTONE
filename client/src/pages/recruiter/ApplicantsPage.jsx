import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Download,
  ExternalLink,
  FileText,
  Code2,
  Globe2,
  LayoutGrid,
  Link2,
  Mail,
  MapPin,
  Phone,
  Search,
  Star,
  Table2,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/common/EmptyState'
import StatusBadge from '../../components/common/StatusBadge'
import Avatar from '../../components/common/Avatar'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import Pagination from '../../components/common/Pagination'
import FormField from '../../components/forms/FormField'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { candidates } from '../../mocks/recruiter'
import { APPLICATION_STATUSES } from '../../utils/constants'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 8

const filterTones = {
  All: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Applied: 'bg-sky-600 text-white',
  'Under Review': 'bg-amber-500 text-white',
  Shortlisted: 'bg-violet-600 text-white',
  Interview: 'bg-brand-600 text-white',
  Selected: 'bg-emerald-600 text-white',
  Rejected: 'bg-rose-600 text-white',
}

const boardOrder = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Selected', 'Rejected']

function Stars({ rating = 0 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 demo rating`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            'h-3 w-3',
            index < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600',
          )}
        />
      ))}
    </span>
  )
}

function MatchBar({ value }) {
  const tone = value >= 90 ? 'bg-emerald-500' : value >= 80 ? 'bg-brand-500' : 'bg-amber-500'
  return (
    <div className="min-w-[92px]">
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-slate-700 dark:text-slate-200">{value}%</span>
        <span className="text-slate-400">match</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
        <div className={cn('h-full rounded-full', tone)} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

export default function ApplicantsPage({
  variant = 'all',
  initialStatus = 'All',
  title,
  eyebrow,
  description,
}) {
  const loading = useDemoLoading(420)
  const [people, setPeople] = useState(() => candidates.map((candidate) => ({ ...candidate })))
  const [status, setStatus] = useState(initialStatus)
  const [query, setQuery] = useState('')
  const [jobFilter, setJobFilter] = useState('All')
  const [sort, setSort] = useState('recent')
  const [view, setView] = useState('table')
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState(null)
  const [detailStatus, setDetailStatus] = useState('Applied')
  const [noteDraft, setNoteDraft] = useState('')
  const [rejectTarget, setRejectTarget] = useState(null)

  const jobOptions = useMemo(
    () => Array.from(new Set(people.map((person) => person.jobTitle))).sort(),
    [people],
  )

  const counts = useMemo(() => {
    const result = { All: people.length }
    APPLICATION_STATUSES.forEach((item) => {
      result[item] = people.filter((person) => person.status === item).length
    })
    return result
  }, [people])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = people.filter((person) => {
      if (status !== 'All' && person.status !== status) return false
      if (jobFilter !== 'All' && person.jobTitle !== jobFilter) return false
      if (!term) return true
      return [person.name, person.email, person.location, person.jobTitle, person.university, ...person.skills]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'match') return b.match - a.match
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'rating') return b.rating - a.rating
      return new Date(b.appliedAt) - new Date(a.appliedAt)
    })
  }, [jobFilter, people, query, sort, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const avgMatch = people.length
    ? Math.round(people.reduce((sum, person) => sum + person.match, 0) / people.length)
    : 0

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function openDetail(person) {
    setDetail(person)
    setDetailStatus(person.status)
    setNoteDraft(person.note)
  }

  function applyStatus(personId, nextStatus) {
    setPeople((current) =>
      current.map((person) => (person.id === personId ? { ...person, status: nextStatus } : person)),
    )
    setDetail((current) => (current && current.id === personId ? { ...current, status: nextStatus } : current))
    setDetailStatus(nextStatus)
  }

  function saveDetail() {
    if (!detail) return
    applyStatus(detail.id, detailStatus)
    setPeople((current) =>
      current.map((person) => (person.id === detail.id ? { ...person, note: noteDraft.trim() } : person)),
    )
    setDetail((current) => (current ? { ...current, note: noteDraft.trim() } : current))
    toast.success('Candidate updated in this demo')
  }

  function quickStatus(person, nextStatus) {
    applyStatus(person.id, nextStatus)
    toast.success(`${person.name} moved to ${nextStatus}`)
  }

  function confirmReject() {
    if (!rejectTarget) return
    applyStatus(rejectTarget.id, 'Rejected')
    toast.success(`${rejectTarget.name} marked as rejected in this demo`)
    setRejectTarget(null)
    setDetail(null)
  }

  function downloadResume(person) {
    toast.success(`${person.resume} would download from backend storage`)
  }

  function exportCsv() {
    if (filtered.length === 0) {
      toast.error('There are no candidates to export')
      return
    }
    const rows = [
      ['Name', 'Email', 'Phone', 'Role', 'Stage', 'Match', 'Rating', 'Applied on', 'University'],
      ...filtered.map((person) => [
        person.name,
        person.email,
        person.phone,
        person.jobTitle,
        person.status,
        `${person.match}%`,
        String(person.rating),
        person.appliedAt,
        person.university,
      ]),
    ]
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'careerbridge-demo-candidates.csv'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Candidate list exported as CSV')
  }

  const shortlisted = variant === 'shortlisted'

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="mt-6 h-80 rounded-2xl" />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={eyebrow || (shortlisted ? 'Talent pipeline' : 'Candidate pipeline')}
        title={title || (shortlisted ? 'Shortlisted candidates' : 'All applicants')}
        description={
          description ||
          (shortlisted
            ? 'Candidates you have moved forward for a closer look. Review their profile, notes and next hiring step.'
            : 'Every application across your demo roles. Filter by stage, role or match score, then move candidates through your pipeline.')
        }
        actions={
          <>
            <button type="button" className="btn-secondary btn-sm" onClick={exportCsv}>
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <Link to="/recruiter/interviews" className="btn-primary btn-sm">
              <CalendarDays className="h-3.5 w-3.5" /> Interviews
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total candidates', value: people.length, icon: Users, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-300' },
          { label: 'Shortlisted', value: counts.Shortlisted, icon: Star, tone: 'text-violet-600 bg-violet-50 dark:bg-violet-500/10 dark:text-violet-300' },
          { label: 'In interviews', value: counts.Interview, icon: CalendarDays, tone: 'text-blue-600 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-300' },
          { label: 'Average match', value: `${avgMatch}%`, icon: UserRound, tone: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-300' },
        ].map((item) => (
          <div key={item.label} className="card flex items-center gap-3.5 p-4">
            <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', item.tone)}>
              <item.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xl font-bold leading-none text-slate-900 dark:text-white">
                {typeof item.value === 'number' ? number(item.value) : item.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter candidates by stage">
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
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setView('table')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition',
              view === 'table'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-night-900'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
            )}
            aria-pressed={view === 'table'}
          >
            <Table2 className="h-3.5 w-3.5" /> Table
          </button>
          <button
            type="button"
            onClick={() => setView('board')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition',
              view === 'board'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-night-900'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
            )}
            aria-pressed={view === 'board'}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Board
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilter(setQuery, event.target.value)}
            placeholder="Search by name, skill, university or role…"
            className="input pl-10"
            aria-label="Search candidates"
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
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <select
            value={jobFilter}
            onChange={(event) => updateFilter(setJobFilter, event.target.value)}
            className="select sm:w-52"
            aria-label="Filter by role"
          >
            <option value="All">All roles</option>
            {jobOptions.map((job) => (
              <option key={job} value={job}>
                {job}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => updateFilter(setSort, event.target.value)}
            className="select sm:w-44"
            aria-label="Sort candidates"
          >
            <option value="recent">Most recent</option>
            <option value="match">Best match</option>
            <option value="rating">Highest rating</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={Users}
          title="No candidates match these filters"
          description="Try another stage, role or search term. Candidates appear here as soon as applications arrive in the demo workspace."
          action={
            <button type="button" className="btn-secondary btn-sm" onClick={() => {
              setStatus('All')
              setJobFilter('All')
              setQuery('')
            }}>
              Clear filters
            </button>
          }
        />
      ) : view === 'table' ? (
        <>
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card dark:border-white/10 dark:bg-night-800">
            <div className="overflow-x-auto">
              <table className="table-base min-w-[880px]">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Applied for</th>
                    <th>Match</th>
                    <th>Applied</th>
                    <th>Stage</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.map((person) => (
                    <tr key={person.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar name={person.name} color={person.avatarColor} size="sm" />
                          <div className="min-w-0">
                            <Link
                              to={`/recruiter/applicants/${person.id}`}
                              className="block truncate text-sm font-semibold text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
                            >
                              {person.name}
                            </Link>
                            <p className="mt-0.5 truncate text-[10px] text-slate-400">{person.email}</p>
                            <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-slate-400">
                              <MapPin className="h-2.5 w-2.5" /> {person.location}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <p className="max-w-[170px] truncate text-xs font-medium text-slate-700 dark:text-slate-200">
                          {person.jobTitle}
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-400">
                          {person.jobType} · {person.workMode}
                        </p>
                      </td>
                      <td>
                        <MatchBar value={person.match} />
                      </td>
                      <td className="text-xs text-slate-500 dark:text-slate-400">{formatDate(person.appliedAt)}</td>
                      <td>
                        <StatusBadge status={person.status} />
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1.5">
                          {person.status !== 'Shortlisted' && person.status !== 'Rejected' && (
                            <button
                              type="button"
                              className="icon-btn h-8 w-8 text-violet-600 hover:text-violet-700 dark:text-violet-300"
                              onClick={() => quickStatus(person, 'Shortlisted')}
                              title="Shortlist candidate"
                              aria-label={`Shortlist ${person.name}`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => openDetail(person)}
                          >
                            View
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
                Showing {paged.length} of {filtered.length} candidates
              </p>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
          {boardOrder.map((stage) => {
            const column = filtered.filter((person) => person.status === stage)
            return (
              <div key={stage} className="w-[270px] shrink-0">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-night-800">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <StatusBadge status={stage} dot={false} className="px-2 py-0.5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                    {column.length}
                  </span>
                </div>
                <div className="mt-2 space-y-2">
                  {column.map((person) => (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => openDetail(person)}
                      className="card w-full p-3 text-left transition hover:-translate-y-0.5 hover:border-brand-200 dark:hover:border-brand-400/40"
                    >
                      <div className="flex items-start gap-2.5">
                        <Avatar name={person.name} color={person.avatarColor} size="xs" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">{person.name}</p>
                          <p className="mt-0.5 truncate text-[10px] text-slate-400">{person.jobTitle}</p>
                        </div>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                          {person.match}%
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 dark:border-white/10">
                        <Stars rating={person.rating} />
                        <span className="text-[9px] text-slate-400">{formatDate(person.appliedAt, { year: undefined })}</span>
                      </div>
                    </button>
                  ))}
                  {column.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-200 px-3 py-6 text-center text-[10px] text-slate-400 dark:border-white/10">
                      No candidates in this stage
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <DemoNotice className="mt-6">
        Candidate profiles, notes and stage changes are demonstration data held in this browser session. The backend
        should store application state and send status notifications.
      </DemoNotice>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.name || 'Candidate'}
        description={detail ? `${detail.jobTitle} · Applied ${formatDate(detail.appliedAt)}` : ''}
        size="xl"
        footer={
          detail ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                onClick={() => {
                  setRejectTarget(detail)
                  setDetail(null)
                }}
              >
                Reject candidate
              </button>
              <div className="flex flex-wrap justify-end gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setDetail(null)}>
                  Close
                </button>
                <Link to={`/recruiter/applicants/${detail.id}`} className="btn-secondary btn-sm">
                  Full profile <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button type="button" className="btn-primary btn-sm" onClick={saveDetail}>
                  Save changes
                </button>
              </div>
            </div>
          ) : null
        }
      >
        {detail && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <Avatar name={detail.name} color={detail.avatarColor} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">{detail.name}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {detail.degree} · {detail.university}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <a
                    href={`mailto:${detail.email}`}
                    className="inline-flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-300"
                  >
                    <Mail className="h-3 w-3" /> {detail.email}
                  </a>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3 w-3" /> {detail.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {detail.location}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <StatusBadge status={detail.status} />
                <div className="mt-2 flex items-center justify-end gap-1.5">
                  <Stars rating={detail.rating} />
                  <span className="text-[10px] text-slate-400">{detail.rating ? `${detail.rating}/5` : 'Unrated'}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Skill match</p>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {detail.match}%
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                        <div className="h-full rounded-full bg-brand-600" style={{ width: `${detail.match}%` }} />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Experience</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">{detail.experience}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Skills</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {detail.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <FileText className="h-4 w-4 text-brand-600 dark:text-brand-300" /> Cover letter
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">{detail.coverLetter}</p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Links</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      { label: 'Portfolio', value: detail.portfolio, icon: Globe2 },
                      { label: 'GitHub', value: detail.github, icon: Code2 },
                      { label: 'LinkedIn', value: detail.linkedin, icon: Link2 },
                    ]
                      .filter((item) => item.value)
                      .map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => toast(`${item.value} · external links are placeholders in this demo`)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-700 dark:border-white/10 dark:text-slate-300 dark:hover:border-brand-400/30 dark:hover:text-brand-300"
                        >
                          <item.icon className="h-3 w-3" /> {item.label}
                          <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                        </button>
                      ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4 dark:border-brand-400/20 dark:bg-brand-500/5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                    Move this candidate
                  </h3>
                  <FormField label="Pipeline stage" htmlFor="candidate-stage" className="mt-3">
                    <select
                      id="candidate-stage"
                      className="select"
                      value={detailStatus}
                      onChange={(event) => setDetailStatus(event.target.value)}
                    >
                      {APPLICATION_STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </FormField>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-primary btn-sm flex-1"
                      onClick={() => {
                        applyStatus(detail.id, 'Shortlisted')
                        toast.success(`${detail.name} shortlisted`)
                      }}
                      disabled={detail.status === 'Shortlisted'}
                    >
                      <Star className="h-3.5 w-3.5" /> Shortlist
                    </button>
                    <Link
                      to="/recruiter/interviews"
                      className="btn-secondary btn-sm flex-1"
                      onClick={() => applyStatus(detail.id, 'Interview')}
                    >
                      <CalendarDays className="h-3.5 w-3.5" /> Interview
                    </Link>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Hiring note</h3>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400">Private</span>
                  </div>
                  <textarea
                    value={noteDraft}
                    onChange={(event) => setNoteDraft(event.target.value)}
                    rows={5}
                    className="textarea mt-2"
                    placeholder="Add a short note about this candidate…"
                    aria-label="Hiring note"
                  />
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Resume</h3>
                  <div className="mt-2 flex items-center gap-2.5 rounded-lg bg-slate-50 p-2.5 dark:bg-white/[0.03]">
                    <FileText className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
                    <p className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-600 dark:text-slate-300">
                      {detail.resume}
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadResume(detail)}
                      className="icon-btn h-7 w-7"
                      aria-label="Download resume"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Application</p>
                  <div className="mt-2 space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <p className="flex justify-between gap-3">
                      <span>Role</span>
                      <span className="truncate font-semibold text-slate-700 dark:text-slate-200">{detail.jobTitle}</span>
                    </p>
                    <p className="flex justify-between gap-3">
                      <span>Type</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{detail.jobType}</span>
                    </p>
                    <p className="flex justify-between gap-3">
                      <span>Applied</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{formatDate(detail.appliedAt)}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        onConfirm={confirmReject}
        title="Reject this candidate?"
        description={
          rejectTarget
            ? `${rejectTarget.name} will be marked as rejected for ${rejectTarget.jobTitle} in this demo. You can move them back to another stage later.`
            : ''
        }
        confirmLabel="Reject candidate"
      />
    </div>
  )
}
