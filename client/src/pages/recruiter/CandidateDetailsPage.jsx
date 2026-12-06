import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  Code2,
  Globe2,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  UserCheck,
  UserRound,
  UserX,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Avatar from '../../components/common/Avatar'
import StatusBadge from '../../components/common/StatusBadge'
import EmptyState from '../../components/common/EmptyState'
import DemoNotice from '../../components/common/DemoNotice'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import FormField from '../../components/forms/FormField'
import ApplicationTimeline from '../../components/cards/ApplicationTimeline'
import { candidates, interviews } from '../../mocks/recruiter'
import { buildTimeline } from '../../mocks/applications'
import { APPLICATION_STATUSES } from '../../utils/constants'
import { formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const stageOrder = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Selected']

function Stars({ rating = 0, onSelect }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${rating} out of 5 rating`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const value = index + 1
        return onSelect ? (
          <button
            key={value}
            type="button"
            onClick={() => onSelect(value)}
            className="transition hover:scale-110"
            aria-label={`Set rating to ${value}`}
          >
            <Star
              className={cn(
                'h-4 w-4',
                value <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600',
              )}
            />
          </button>
        ) : (
          <Star
            key={value}
            className={cn(
              'h-4 w-4',
              value <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600',
            )}
          />
        )
      })}
    </span>
  )
}

export default function CandidateDetailsPage() {
  const { candidateId } = useParams()
  const seed = useMemo(() => candidates.find((item) => item.id === candidateId), [candidateId])
  const [candidate, setCandidate] = useState(seed)
  const [noteDraft, setNoteDraft] = useState(seed?.note || '')
  const [statusDraft, setStatusDraft] = useState(seed?.status || 'Applied')
  const [rejectOpen, setRejectOpen] = useState(false)

  if (!seed || !candidate) {
    return (
      <div>
        <PageHeader
          eyebrow="Candidates"
          title="Candidate not found"
          description="This candidate record does not exist in the demonstration workspace."
          backTo="/recruiter/applicants"
          backLabel="All applicants"
        />
        <EmptyState
          icon={UserRound}
          title="We could not find that candidate"
          description="The link may be incomplete, or the candidate may have been removed from this demo pipeline."
          action={
            <Link to="/recruiter/applicants" className="btn-primary btn-sm">
              Back to applicants <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
      </div>
    )
  }

  const interview = interviews.find((item) => item.candidateId === candidate.id)
  const timeline = buildTimeline(candidate.status, candidate.appliedAt)
  const currentIndex = stageOrder.indexOf(candidate.status)
  const isClosed = candidate.status === 'Rejected' || candidate.status === 'Selected'
  const nextStage =
    candidate.status === 'Rejected'
      ? 'Under Review'
      : currentIndex >= 0 && currentIndex < stageOrder.length - 1
        ? stageOrder[currentIndex + 1]
        : null

  function updateCandidate(changes) {
    setCandidate((current) => ({ ...current, ...changes }))
  }

  function saveStatus() {
    updateCandidate({ status: statusDraft })
    toast.success(`Stage updated to ${statusDraft}`)
    if (statusDraft === 'Interview') {
      toast('Schedule the interview time from the Interviews page', { icon: '📅' })
    }
  }

  function advanceStage() {
    if (!nextStage) {
      toast('This candidate is already at the final stage')
      return
    }
    updateCandidate({ status: nextStage })
    setStatusDraft(nextStage)
    toast.success(`Moved to ${nextStage}`)
  }

  function saveNote() {
    updateCandidate({ note: noteDraft.trim() })
    toast.success('Recruiter note saved in this demo')
  }

  function setRating(value) {
    updateCandidate({ rating: value })
    toast.success(`Rated ${value} out of 5`)
  }

  function confirmReject() {
    updateCandidate({ status: 'Rejected' })
    setStatusDraft('Rejected')
    setRejectOpen(false)
    toast.success('Candidate marked as rejected in this demo')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Candidate profile"
        title={candidate.name}
        description={`${candidate.jobTitle} · Applied ${formatDate(candidate.appliedAt)} · ${candidate.location}`}
        backTo="/recruiter/applicants"
        backLabel="All applicants"
        actions={
          <>
            <a href={`mailto:${candidate.email}`} className="btn-secondary btn-sm">
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
            <Link to="/recruiter/interviews" className="btn-primary btn-sm">
              <CalendarDays className="h-3.5 w-3.5" /> Schedule interview
            </Link>
          </>
        }
      />

      <section className="card overflow-hidden">
        <div className="relative h-28 bg-gradient-to-r from-brand-700 via-brand-600 to-blue-600 sm:h-32">
          <div className="dot-grid h-full w-full opacity-25" aria-hidden="true" />
          <span className="absolute right-4 top-4">
            <StatusBadge status={candidate.status} className="bg-white/15 text-white backdrop-blur-sm" />
          </span>
        </div>
        <div className="px-5 pb-5 sm:px-7 sm:pb-6">
          <div className="-mt-9 flex flex-col gap-4 sm:-mt-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <span className="rounded-full border-4 border-white shadow-md dark:border-night-800">
                <Avatar name={candidate.name} color={candidate.avatarColor} size="xl" />
              </span>
              <div className="pb-1">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {candidate.name}
                </h2>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                  {candidate.degree} · {candidate.university}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pb-1 text-[11px] text-slate-500 dark:text-slate-400">
              <a href={`mailto:${candidate.email}`} className="inline-flex items-center gap-1.5 hover:text-brand-600 dark:hover:text-brand-300">
                <Mail className="h-3.5 w-3.5" /> {candidate.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> {candidate.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {candidate.location}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 dark:border-white/10 sm:max-w-2xl sm:grid-cols-4">
            {[
              { label: 'Skill match', value: `${candidate.match}%` },
              { label: 'Rating', value: candidate.rating ? `${candidate.rating} / 5` : 'Unrated' },
              { label: 'Applied for', value: candidate.jobType },
              { label: 'Work mode', value: candidate.workMode },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-lg font-bold leading-none text-slate-900 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-[10px] font-medium text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <section className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Application summary</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">The role and context behind this application</p>
              </div>
              <Link
                to={candidate.publicJobId ? `/jobs/${candidate.publicJobId}` : '/recruiter/jobs'}
                className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300"
              >
                View role
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Role', value: candidate.jobTitle, icon: BriefcaseBusiness },
                { label: 'Applied on', value: formatDate(candidate.appliedAt), icon: CalendarDays },
                { label: 'Education', value: `${candidate.degree}, ${candidate.graduationYear}`, icon: GraduationCap },
                { label: 'Current stage', value: candidate.status, icon: Clock3 },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    <item.icon className="h-3 w-3" /> {item.label}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-white/[0.03]">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Experience</p>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 dark:text-slate-300">{candidate.experience}</p>
            </div>
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <FileText className="h-4 w-4 text-brand-600 dark:text-brand-300" /> Cover letter
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{candidate.coverLetter}</p>
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Skills</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {candidate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Links</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { label: 'Portfolio', value: candidate.portfolio, icon: Globe2 },
                  { label: 'GitHub', value: candidate.github, icon: Code2 },
                  { label: 'LinkedIn', value: candidate.linkedin, icon: Link2 },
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
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Application timeline</h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Generated from the candidate’s current demo stage</p>
            <ApplicationTimeline timeline={timeline} className="mt-5" />
          </section>
        </div>

        <div className="space-y-4">
          <section className="card p-5">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                <Sparkles className="h-4 w-4" />
              </span>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Next step</h2>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
              {isClosed
                ? 'This candidate is in a closed stage. You can still reopen the record if needed.'
                : `Move ${candidate.name.split(' ')[0]} forward to the next hiring stage, or choose a specific stage below.`}
            </p>
            <FormField label="Pipeline stage" htmlFor="candidate-detail-status" className="mt-3">
              <select
                id="candidate-detail-status"
                className="select"
                value={statusDraft}
                onChange={(event) => setStatusDraft(event.target.value)}
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </FormField>
            <div className="mt-3 grid gap-2">
              <button type="button" className="btn-primary btn-sm" onClick={saveStatus}>
                <CheckCircle2 className="h-3.5 w-3.5" /> Update stage
              </button>
              {nextStage ? (
                <button type="button" className="btn-secondary btn-sm" onClick={advanceStage}>
                  <UserCheck className="h-3.5 w-3.5" /> Advance to {nextStage}
                </button>
              ) : null}
              <button
                type="button"
                className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                onClick={() => setRejectOpen(true)}
                disabled={candidate.status === 'Rejected'}
              >
                <UserX className="h-3.5 w-3.5" /> Reject candidate
              </button>
            </div>
          </section>

          {interview && (
            <section className="card p-5">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-brand-600 dark:text-brand-300" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Interview</h2>
              </div>
              <div className="mt-3 space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
                <p className="flex justify-between gap-3">
                  <span>Date</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{formatDate(interview.date)}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span>Time</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{interview.time}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span>Duration</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{interview.duration}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span>Mode</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{interview.mode}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span>Status</span>
                  <StatusBadge status={interview.status === 'Upcoming' ? 'Interview' : 'Selected'} />
                </p>
              </div>
              <Link to="/recruiter/interviews" className="btn-secondary btn-sm mt-3 w-full">
                Manage schedule
              </Link>
            </section>
          )}

          <section className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Recruiter rating</h2>
              <span className="text-[10px] text-slate-400">{candidate.rating ? `${candidate.rating} / 5` : 'Not rated'}</span>
            </div>
            <div className="mt-2">
              <Stars rating={candidate.rating} onSelect={setRating} />
            </div>
            <p className="mt-2 text-[10px] leading-4 text-slate-400">
              Ratings are private notes for your hiring team and are not visible to candidates.
            </p>
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Hiring note</h2>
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
            <button type="button" className="btn-primary btn-sm mt-2 w-full" onClick={saveNote}>
              Save note
            </button>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Resume</h2>
            <div className="mt-2 flex items-center gap-2.5 rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
              <FileText className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
              <p className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-600 dark:text-slate-300">
                {candidate.resume}
              </p>
              <button
                type="button"
                onClick={() => toast.success(`${candidate.resume} would download from backend storage`)}
                className="icon-btn h-7 w-7"
                aria-label="Download resume"
              >
                <Download className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-[10px] leading-4 text-slate-400">
              Resume files are placeholder names in this frontend demonstration.
            </p>
          </section>
        </div>
      </div>

      <DemoNotice className="mt-6">
        Candidate data, notes, ratings and stage changes are fictional and local to this browser session. Connect the
        backend to persist them and notify candidates.
      </DemoNotice>

      <ConfirmDialog
        open={rejectOpen}
        onClose={() => setRejectOpen(false)}
        onConfirm={confirmReject}
        title="Reject this candidate?"
        description={`${candidate.name} will be marked as rejected for ${candidate.jobTitle} in this demo. You can move them back to another stage later.`}
        confirmLabel="Reject candidate"
      />
    </div>
  )
}
