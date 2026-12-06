import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, BriefcaseBusiness, Check, Clock3, MapPin, Sparkles } from 'lucide-react'
import CompanyLogo from '../common/CompanyLogo'
import MatchScore from '../common/MatchScore'
import ApplicationModal from '../forms/ApplicationModal'
import { useSavedJobs } from '../../context/SavedJobsContext'
import { useApplications } from '../../context/ApplicationsContext'
import { cn } from '../../utils/cn'
import { deadlineLabel, formatDate } from '../../utils/format'

export default function JobCard({ job, detailBase = '/jobs', featured = false }) {
  const { isSaved, toggleSaved } = useSavedJobs()
  const { hasApplied } = useApplications()
  const [applyOpen, setApplyOpen] = useState(false)
  const saved = isSaved(job.id)
  const applied = hasApplied(job.id)
  const closing = deadlineLabel(job.deadline)
  const isClosed = closing === 'Closed'

  return (
    <>
      <article className="card card-hover group flex h-full flex-col p-5">
        <div className="flex items-start gap-3.5">
          <CompanyLogo company={job.company} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                {job.type}
              </span>
              <span className="badge bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                {job.workMode}
              </span>
              {(featured || job.featured) && (
                <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                  <Sparkles className="h-2.5 w-2.5" /> Featured
                </span>
              )}
            </div>
            <Link
              to={`${detailBase}/${job.id}`}
              className="block font-display text-[17px] font-bold leading-snug tracking-tight text-slate-900 transition group-hover:text-brand-600 focus-ring rounded dark:text-white dark:group-hover:text-brand-300"
            >
              {job.title}
            </Link>
            <p className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">
              {job.company.name} <span className="mx-1 text-slate-300 dark:text-slate-600">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {job.location}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleSaved(job.id)}
            className={cn(
              'grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition',
              saved
                ? 'border-brand-200 bg-brand-50 text-brand-600 dark:border-brand-400/30 dark:bg-brand-500/10 dark:text-brand-300'
                : 'border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:hover:border-white/20 dark:hover:text-white',
            )}
            aria-label={saved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
            aria-pressed={saved}
          >
            <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
            <BriefcaseBusiness className="h-3.5 w-3.5 text-slate-400" />
            {job.salaryLabel}
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1.5',
              isClosed ? 'font-medium text-rose-500' : 'text-slate-500 dark:text-slate-400',
            )}
          >
            <Clock3 className="h-3.5 w-3.5 text-slate-400" />
            {closing}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{job.summary}</p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500 dark:bg-white/5 dark:text-slate-400">
              +{job.skills.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto pt-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-white/10">
            <span className="text-[11px] text-slate-400">Apply by {formatDate(job.deadline)}</span>
            <div className="flex items-center gap-2">
              <MatchScore value={job.match} size={34} showLabel={false} />
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">match</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to={`${detailBase}/${job.id}`}
              className="btn-secondary btn-sm flex-1"
            >
              View details
            </Link>
            <button
              type="button"
              className={cn('btn-sm flex-1', applied ? 'btn-secondary' : 'btn-primary')}
              onClick={() => setApplyOpen(true)}
              disabled={isClosed}
            >
              {applied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Applied
                </>
              ) : isClosed ? (
                'Closed'
              ) : (
                'Apply now'
              )}
            </button>
          </div>
        </div>
      </article>
      <ApplicationModal job={job} open={applyOpen} onClose={() => setApplyOpen(false)} />
    </>
  )
}
