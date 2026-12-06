import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, BriefcaseBusiness, Clock3, MapPin, Search, Trash2, X } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import Pagination from '../../components/common/Pagination'
import JobCard from '../../components/cards/JobCard'
import { JobCardSkeleton, Skeleton } from '../../components/common/Skeleton'
import { useSavedJobs } from '../../context/SavedJobsContext'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { jobs } from '../../mocks/jobs'
import { JOB_TYPES } from '../../utils/constants'
import { getDaysLeft } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 6

export default function SavedJobsPage() {
  const loading = useDemoLoading(380)
  const { savedIds, clearSaved } = useSavedJobs()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('saved')
  const [page, setPage] = useState(1)
  const [clearOpen, setClearOpen] = useState(false)

  const savedJobs = useMemo(
    () => savedIds.map((id) => jobs.find((job) => job.id === id)).filter(Boolean),
    [savedIds],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = savedJobs.filter((job) => {
      if (type !== 'All' && job.type !== type) return false
      if (!term) return true
      return [job.title, job.company.name, job.location, ...job.skills]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'closing') {
        return (getDaysLeft(a.deadline) ?? 9999) - (getDaysLeft(b.deadline) ?? 9999)
      }
      if (sort === 'match') return b.match - a.match
      if (sort === 'salary') return b.salaryMax - a.salaryMax
      return 0
    })
  }, [query, savedJobs, sort, type])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const internships = savedJobs.filter((job) => job.type === 'Internship').length
  const remote = savedJobs.filter((job) => job.workMode === 'Remote').length
  const closingSoon = savedJobs.filter((job) => {
    const days = getDaysLeft(job.deadline)
    return days !== null && days >= 0 && days <= 14
  }).length

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-20 rounded-2xl" />
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <JobCardSkeleton key={index} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Shortlist"
        title="Saved jobs"
        description="Keep promising roles in one place, compare them and apply when you are ready."
        actions={
          <>
            {savedJobs.length > 0 && (
              <button type="button" className="btn-secondary btn-sm" onClick={() => setClearOpen(true)}>
                <Trash2 className="h-3.5 w-3.5" /> Clear all
              </button>
            )}
            <Link to="/student/jobs" className="btn-primary btn-sm">
              Find more roles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Saved roles', value: savedJobs.length, icon: Bookmark, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-300' },
          { label: 'Internships', value: internships, icon: BriefcaseBusiness, tone: 'text-violet-600 bg-violet-50 dark:bg-violet-500/10 dark:text-violet-300' },
          { label: 'Remote', value: remote, icon: MapPin, tone: 'text-sky-600 bg-sky-50 dark:bg-sky-500/10 dark:text-sky-300' },
          { label: 'Closing in 14 days', value: closingSoon, icon: Clock3, tone: 'text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-300' },
        ].map((item) => (
          <div key={item.label} className="card flex items-center gap-3.5 p-4">
            <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', item.tone)}>
              <item.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xl font-bold leading-none text-slate-900 dark:text-white">{item.value}</p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilter(setQuery, event.target.value)}
            placeholder="Search saved roles, companies or skills…"
            className="input pl-10"
            aria-label="Search saved jobs"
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
          value={type}
          onChange={(event) => updateFilter(setType, event.target.value)}
          className="select sm:w-40"
          aria-label="Filter by opportunity type"
        >
          <option value="All">All types</option>
          {JOB_TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => updateFilter(setSort, event.target.value)}
          className="select sm:w-44"
          aria-label="Sort saved jobs"
        >
          <option value="saved">Recently saved</option>
          <option value="closing">Closing soon</option>
          <option value="match">Best match</option>
          <option value="salary">Highest pay</option>
        </select>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          className="mt-6"
          icon={Bookmark}
          title={savedJobs.length === 0 ? 'No saved jobs yet' : 'No saved roles match these filters'}
          description={
            savedJobs.length === 0
              ? 'Tap the bookmark icon on any role to keep it here while you decide. Saved roles stay in this browser session for the demo.'
              : 'Try a different type, clear the search, or browse fresh opportunities.'
          }
          action={
            <Link to="/student/jobs" className="btn-primary btn-sm">
              <BriefcaseBusiness className="h-3.5 w-3.5" /> Explore opportunities
            </Link>
          }
        />
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {paged.map((job) => (
            <JobCard key={job.id} job={job} detailBase="/student/jobs" />
          ))}
        </div>
      )}

      <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} className="mt-7" />

      <DemoNotice className="mt-6">
        Saved jobs are session-only in this frontend preview. The backend will need a saved-jobs collection per
        student account.
      </DemoNotice>

      <ConfirmDialog
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        onConfirm={() => {
          clearSaved()
          setClearOpen(false)
        }}
        title="Clear all saved jobs?"
        description="Every role will be removed from your demo shortlist. You can save them again at any time."
        confirmLabel="Clear saved jobs"
      />
    </div>
  )
}
