import { useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import {
  AlertCircle,
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Flag,
  GraduationCap,
  MapPin,
  Send,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react'
import CompanyLogo from '../../components/common/CompanyLogo'
import MatchScore from '../../components/common/MatchScore'
import DemoNotice from '../../components/common/DemoNotice'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import ApplicationModal from '../../components/forms/ApplicationModal'
import { useApplications } from '../../context/ApplicationsContext'
import { useSavedJobs } from '../../context/SavedJobsContext'
import { getJob, jobs } from '../../mocks/jobs'
import { currentRecruiter } from '../../mocks/recruiter'
import { deadlineLabel, formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const SECTION_ICONS = {
  responsibilities: CheckCircle2,
  eligibility: GraduationCap,
  perks: Sparkles,
}

function DetailSection({ id, title, items, icon: Icon }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-slate-100 pt-7 first:border-0 first:pt-0 dark:border-white/10">
      <h2 id={`${id}-title`} className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
        <Icon className="h-4 w-4 text-brand-600 dark:text-brand-300" />
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300 dark:bg-brand-400/70" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function JobDetailsPage() {
  const { jobId } = useParams()
  const location = useLocation()
  const job = getJob(jobId)
  const isStudent = location.pathname.startsWith('/student')
  const detailBase = isStudent ? '/student/jobs' : '/jobs'
  const backTo = isStudent ? '/student/jobs' : '/jobs'
  const { isSaved, toggleSaved } = useSavedJobs()
  const { hasApplied, getApplicationByJob } = useApplications()
  const [applyOpen, setApplyOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const reportForm = useForm({ defaultValues: { reason: '', details: '' } })

  const similarJobs = useMemo(() => {
    if (!job) return []
    return jobs
      .filter((item) => item.id !== job.id && (item.companyId === job.companyId || item.skills.some((skill) => job.skills.includes(skill))))
      .slice(0, 3)
  }, [job])

  if (!job) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={BriefcaseBusiness}
          title="This opportunity could not be found"
          description="The listing may have been removed or the link may be incomplete. Browse the live demonstration roles instead."
          action={
            <Link to={backTo} className="btn-primary btn-sm">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to opportunities
            </Link>
          }
        />
      </div>
    )
  }

  const saved = isSaved(job.id)
  const applied = hasApplied(job.id)
  const application = getApplicationByJob(job.id)
  const closing = deadlineLabel(job.deadline)
  const closed = closing === 'Closed'
  const company = job.company

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard')
    } catch {
      toast('Copy the address from your browser to share this role.')
    }
  }

  function submitReport(values) {
    toast.success(
      `Report submitted for review (${values.reason}). This is a frontend demonstration — no report was sent.`,
    )
    reportForm.reset()
    setReportOpen(false)
  }

  return (
    <div className="bg-slate-50 pb-16 dark:bg-night-900">
      <div className="border-b border-slate-200 bg-white dark:border-white/10 dark:bg-night-800">
        <div className="container-page py-5">
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to opportunities
          </Link>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              <CompanyLogo company={company} size="xl" />
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-1.5">
                  <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                    {job.type}
                  </span>
                  <span className="badge bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {job.workMode}
                  </span>
                  {job.featured && (
                    <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                      <Sparkles className="h-2.5 w-2.5" /> Featured
                    </span>
                  )}
                  {job.match >= 85 && (
                    <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                      <BadgeCheck className="h-2.5 w-2.5" /> Strong match
                    </span>
                  )}
                </div>
                <h1 className="text-balance font-display text-2xl font-bold tracking-[-0.035em] text-slate-900 sm:text-[34px] sm:leading-[1.15] dark:text-white">
                  {job.title}
                </h1>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                  <Link
                    to={`/companies/${company.id}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-brand-600 dark:text-slate-200 dark:hover:text-brand-300"
                  >
                    <Building2 className="h-3.5 w-3.5" /> {company.name}
                  </Link>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span>Posted {formatDate(job.postedAt)}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <button type="button" onClick={copyLink} className="btn-secondary btn-sm">
                <Share2 className="h-3.5 w-3.5" /> Share
              </button>
              <button
                type="button"
                onClick={() => toggleSaved(job.id)}
                className={cn('btn-secondary btn-sm', saved && 'border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-400/30 dark:bg-brand-500/10 dark:text-brand-300')}
                aria-pressed={saved}
              >
                <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
                {saved ? 'Saved' : 'Save role'}
              </button>
              <button
                type="button"
                className={cn('btn-sm', applied ? 'btn-secondary' : 'btn-primary')}
                onClick={() => setApplyOpen(true)}
                disabled={closed}
              >
                {applied ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Applied
                  </>
                ) : closed ? (
                  'Applications closed'
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" /> Apply now
                  </>
                )}
              </button>
            </div>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 lg:grid-cols-6 dark:border-white/10">
            {[
              { label: 'Compensation', value: job.salaryLabel, icon: BriefcaseBusiness },
              { label: 'Experience', value: job.experience, icon: GraduationCap },
              { label: 'Work mode', value: job.workMode, icon: Building2 },
              { label: 'Openings', value: `${job.openings} ${job.openings === 1 ? 'role' : 'roles'}`, icon: Users },
              { label: 'Applicants', value: number(job.applicants), icon: Users },
              { label: 'Apply by', value: formatDate(job.deadline), icon: CalendarDays },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="min-w-0">
                  <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    <Icon className="h-3 w-3" /> {item.label}
                  </dt>
                  <dd className="mt-1 truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{item.value}</dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>

      <div className="container-page mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-7">
            <div className="space-y-7">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">About the role</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{job.summary}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{job.description}</p>
              </div>

              <DetailSection id="responsibilities" title="What you will do" items={job.responsibilities} icon={SECTION_ICONS.responsibilities} />
              <DetailSection id="eligibility" title="What we are looking for" items={job.eligibility} icon={SECTION_ICONS.eligibility} />

              <section className="border-t border-slate-100 pt-7 dark:border-white/10">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Skills for this role</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <DetailSection id="perks" title="What you will get" items={job.perks} icon={SECTION_ICONS.perks} />
            </div>
          </section>

          <section className="card p-5 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <CompanyLogo company={company} size="lg" />
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">About {company.name}</h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {company.industry} · {company.size} · Founded {company.founded}
                  </p>
                </div>
              </div>
              <Link to={`/companies/${company.id}`} className="btn-secondary btn-sm shrink-0">
                Company profile <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{company.about}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-white/[0.03]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Our mission</p>
                <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-300">{company.mission}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-white/[0.03]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">How we work</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {company.values.map((value) => (
                    <span key={value} className="rounded-md bg-white px-2 py-1 text-[10px] font-medium text-slate-600 shadow-sm dark:bg-white/10 dark:text-slate-300">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {similarJobs.length > 0 && (
            <section className="card p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Similar opportunities</h2>
                <Link to={backTo} className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
                  View all
                </Link>
              </div>
              <div className="mt-4 divide-y divide-slate-100 dark:divide-white/10">
                {similarJobs.map((item) => (
                  <Link
                    key={item.id}
                    to={`${detailBase}/${item.id}`}
                    className="group flex items-center gap-3.5 py-4 first:pt-0 last:pb-0"
                  >
                    <CompanyLogo company={item.company} size="md" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {item.company.name} · {item.location} · {item.salaryLabel}
                      </p>
                    </div>
                    <span className="hidden shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500 sm:block dark:bg-white/10 dark:text-slate-300">
                      {deadlineLabel(item.deadline)}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-[96px] lg:self-start">
          <div className="card p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Your fit</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Illustrative skill match</p>
              </div>
              <MatchScore value={job.match} size={68} showLabel={false} />
            </div>

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs dark:border-white/10">
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Deadline</span>
                <span className={cn('font-semibold', closed ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200')}>
                  {formatDate(job.deadline)}
                </span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Time left</span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
                  <Clock3 className="h-3 w-3" /> {closing}
                </span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Applicants</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{number(job.applicants)}</span>
              </p>
            </div>

            {applied ? (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 dark:border-emerald-500/20 dark:bg-emerald-500/5">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Application submitted
                </p>
                <p className="mt-1 text-[11px] leading-5 text-emerald-700/80 dark:text-emerald-300/70">
                  {application ? `Current stage: ${application.status}.` : 'This role is in your demo application tracker.'}
                </p>
                {isStudent && (
                  <Link to="/student/applications" className="mt-2 inline-flex text-[11px] font-semibold text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-300">
                    View application
                  </Link>
                )}
              </div>
            ) : (
              <button type="button" className="btn-primary mt-5 w-full" onClick={() => setApplyOpen(true)} disabled={closed}>
                {closed ? 'Applications closed' : 'Apply for this role'}
                {!closed && <Send className="h-4 w-4" />}
              </button>
            )}

            <button type="button" className="btn-secondary btn-sm mt-2 w-full" onClick={() => toggleSaved(job.id)}>
              <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
              {saved ? 'Remove from saved jobs' : 'Save for later'}
            </button>

            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 text-[10px] font-medium text-slate-400 transition hover:text-rose-500"
            >
              <Flag className="h-3 w-3" /> Report this listing
            </button>
          </div>

          <div className="card p-5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Hiring contact</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                RM
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{currentRecruiter.name}</p>
                <p className="truncate text-[10px] text-slate-400">{currentRecruiter.role} · {company.name}</p>
              </div>
            </div>
            <p className="mt-3 flex items-start gap-2 rounded-lg bg-slate-50 p-2.5 text-[10px] leading-4 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
              Recruiter contact details are fictional in this demonstration.
            </p>
          </div>

          <DemoNotice compact />
        </aside>
      </div>

      <div className="container-page mt-10">
        <div className="card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center dark:bg-white/[0.02]">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Want more tailored suggestions?</p>
              <p className="mt-0.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
                Keep your profile skills current so this preview can show more relevant sample roles.
              </p>
            </div>
          </div>
          <Link to="/student/profile" className="btn-secondary btn-sm shrink-0">
            Update profile <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <ApplicationModal job={job} open={applyOpen} onClose={() => setApplyOpen(false)} />

      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Report this listing"
        description="Tell us what seems wrong. Reports in this preview are not sent to a moderation service."
        size="md"
        footer={
          <div className="flex justify-end gap-2.5">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setReportOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="report-listing-form" className="btn-danger btn-sm">
              <Flag className="h-3.5 w-3.5" /> Submit report
            </button>
          </div>
        }
      >
        <form id="report-listing-form" className="space-y-4" onSubmit={reportForm.handleSubmit(submitReport)}>
          <div>
            <label htmlFor="report-reason" className="label">Reason</label>
            <select
              id="report-reason"
              className="select"
              {...reportForm.register('reason', { required: 'Choose a reason for the report.' })}
            >
              <option value="">Select a reason</option>
              <option value="Misleading compensation">Misleading compensation</option>
              <option value="Payment requested">Payment requested from applicants</option>
              <option value="Missing company information">Missing or unclear company information</option>
              <option value="Discriminatory language">Discriminatory or unsafe language</option>
              <option value="Duplicate listing">Duplicate listing</option>
              <option value="Other">Other concern</option>
            </select>
            {reportForm.formState.errors.reason && <p className="error-text">{reportForm.formState.errors.reason.message}</p>}
          </div>
          <div>
            <label htmlFor="report-details" className="label">What happened?</label>
            <textarea
              id="report-details"
              rows={5}
              className="textarea"
              placeholder="Share the details that would help a moderator review this listing…"
              {...reportForm.register('details', {
                required: 'Add a short explanation so the report is useful.',
                minLength: { value: 20, message: 'Please add at least 20 characters of context.' },
              })}
            />
            {reportForm.formState.errors.details && <p className="error-text">{reportForm.formState.errors.details.message}</p>}
          </div>
          <DemoNotice compact />
        </form>
      </Modal>
    </div>
  )
}
