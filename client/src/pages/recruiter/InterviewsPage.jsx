import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  BellRing,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Copy,
  MapPin,
  Pencil,
  Search,
  UserRound,
  Video,
  X,
  XCircle,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import Avatar from '../../components/common/Avatar'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import FormField from '../../components/forms/FormField'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { candidates, currentRecruiter, interviews as interviewData } from '../../mocks/recruiter'
import { formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const timeOptions = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
]

const durationOptions = ['30 min', '45 min', '60 min', '90 min']
const modeOptions = ['Video call', 'Phone screen', 'On-site']

const defaultValues = {
  candidateId: '',
  date: '2026-12-16',
  time: '11:00 AM',
  duration: '45 min',
  mode: 'Video call',
  interviewer: 'Riya Menon',
  meetingLabel: '',
}

const statusTabs = ['All', 'Upcoming', 'Completed']

function dateParts(value) {
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return { day: '—', month: '—', weekday: '—' }
  return {
    day: new Intl.DateTimeFormat('en-IN', { day: '2-digit' }).format(date),
    month: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(date),
    weekday: new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(date),
  }
}

export default function InterviewsPage() {
  const loading = useDemoLoading(380)
  const [items, setItems] = useState(() => interviewData.map((item) => ({ ...item })))
  const [statusFilter, setStatusFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [modeFilter, setModeFilter] = useState('All')
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [rescheduleTarget, setRescheduleTarget] = useState(null)
  const [completeTarget, setCompleteTarget] = useState(null)
  const [cancelTarget, setCancelTarget] = useState(null)

  const scheduleForm = useForm({ defaultValues })
  const rescheduleForm = useForm({ defaultValues })

  const counts = useMemo(
    () => ({
      All: items.length,
      Upcoming: items.filter((item) => item.status === 'Upcoming').length,
      Completed: items.filter((item) => item.status === 'Completed').length,
    }),
    [items],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = items.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false
      if (modeFilter !== 'All' && item.mode !== modeFilter) return false
      if (!term) return true
      return [item.candidateName, item.jobTitle, item.interviewer, item.mode]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      const aDate = new Date(`${a.date}T00:00:00`)
      const bDate = new Date(`${b.date}T00:00:00`)
      if (statusFilter === 'Completed') return bDate - aDate
      return aDate - bDate
    })
  }, [items, modeFilter, query, statusFilter])

  const grouped = useMemo(() => {
    const map = new Map()
    filtered.forEach((item) => {
      if (!map.has(item.date)) map.set(item.date, [])
      map.get(item.date).push(item)
    })
    return Array.from(map.entries())
  }, [filtered])

  const next = useMemo(
    () =>
      [...items]
        .filter((item) => item.status === 'Upcoming')
        .sort((a, b) => new Date(`${a.date}T00:00:00`) - new Date(`${b.date}T00:00:00`))[0],
    [items],
  )

  function updateFilter(setter, value) {
    setter(value)
  }

  function openSchedule() {
    scheduleForm.reset({ ...defaultValues })
    setScheduleOpen(true)
  }

  function openReschedule(interview) {
    rescheduleForm.reset({
      candidateId: interview.candidateId,
      date: interview.date,
      time: interview.time,
      duration: interview.duration,
      mode: interview.mode,
      interviewer: interview.interviewer,
      meetingLabel: interview.meetingLabel,
    })
    setRescheduleTarget(interview)
  }

  function addInterview(values) {
    const candidate = candidates.find((item) => item.id === values.candidateId)
    if (!candidate) {
      toast.error('Choose a candidate for this interview')
      return
    }
    const interview = {
      id: `int-demo-${Date.now()}`,
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateColor: candidate.avatarColor,
      jobTitle: candidate.jobTitle,
      date: values.date,
      time: values.time,
      duration: values.duration,
      mode: values.mode,
      interviewer: values.interviewer.trim(),
      status: 'Upcoming',
      meetingLabel:
        values.meetingLabel.trim() ||
        (values.mode === 'On-site' ? 'NovaLabs Studio, Indiranagar' : 'careerbridge.example/meet/novalabs-demo'),
    }
    setItems((current) => [interview, ...current])
    setStatusFilter('Upcoming')
    setScheduleOpen(false)
    toast.success(`Interview scheduled with ${candidate.name}`)
  }

  function saveReschedule(values) {
    if (!rescheduleTarget) return
    setItems((current) =>
      current.map((item) =>
        item.id === rescheduleTarget.id
          ? {
              ...item,
              date: values.date,
              time: values.time,
              duration: values.duration,
              mode: values.mode,
              interviewer: values.interviewer.trim(),
              meetingLabel: values.meetingLabel.trim() || item.meetingLabel,
            }
          : item,
      ),
    )
    toast.success('Interview rescheduled in this demo')
    setRescheduleTarget(null)
  }

  function confirmComplete() {
    if (!completeTarget) return
    setItems((current) =>
      current.map((item) => (item.id === completeTarget.id ? { ...item, status: 'Completed' } : item)),
    )
    toast.success('Interview marked as completed')
    setCompleteTarget(null)
  }

  function confirmCancel() {
    if (!cancelTarget) return
    setItems((current) => current.filter((item) => item.id !== cancelTarget.id))
    toast('Interview removed from the demo schedule')
    setCancelTarget(null)
  }

  async function copyMeeting(interview) {
    try {
      await navigator.clipboard.writeText(interview.meetingLabel)
      toast.success('Meeting detail copied')
    } catch {
      toast(interview.meetingLabel)
    }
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

  return (
    <div>
      <PageHeader
        eyebrow="Candidate conversations"
        title="Interviews"
        description="Schedule and prepare for candidate conversations. Everything here is a demonstration of the recruiter scheduling workflow."
        actions={
          <>
            <Link to="/recruiter/applicants" className="btn-secondary btn-sm">
              <UserRound className="h-3.5 w-3.5" /> Applicants
            </Link>
            <button type="button" className="btn-primary btn-sm" onClick={openSchedule}>
              <CalendarPlus className="h-3.5 w-3.5" /> Schedule interview
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Upcoming"
          value={counts.Upcoming}
          icon={CalendarDays}
          tone="brand"
          change={next ? `Next ${formatDate(next.date)}` : 'Nothing scheduled'}
          changeTone="neutral"
          helper={next ? next.time : 'demo schedule'}
        />
        <StatCard
          label="Completed"
          value={counts.Completed}
          icon={CheckCircle2}
          tone="emerald"
          change="This month"
          changeTone="neutral"
          helper="sample data"
        />
        <StatCard
          label="Video interviews"
          value={items.filter((item) => item.mode === 'Video call').length}
          icon={Video}
          tone="blue"
          change="Copy meeting link"
          changeTone="neutral"
          helper="from any card"
        />
        <StatCard
          label="Candidates in process"
          value={new Set(items.map((item) => item.candidateId)).size}
          icon={UserRound}
          tone="violet"
          change="Across all roles"
          changeTone="neutral"
          helper="demo pipeline"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter interviews">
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
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-night-900'
                    : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:text-white',
                )}
              >
                {tab}
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                    active ? 'bg-white/20 dark:bg-night-900/10' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                  )}
                >
                  {counts[tab]}
                </span>
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => updateFilter(setQuery, event.target.value)}
              placeholder="Search candidate, role or interviewer…"
              className="input w-64 pl-10"
              aria-label="Search interviews"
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
            value={modeFilter}
            onChange={(event) => updateFilter(setModeFilter, event.target.value)}
            className="select w-40"
            aria-label="Filter by interview mode"
          >
            <option value="All">All modes</option>
            {modeOptions.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={CalendarDays}
          title="No interviews match these filters"
          description="Try a different status, mode or search term. You can also schedule a new conversation for a candidate."
          action={
            <button type="button" className="btn-primary btn-sm" onClick={openSchedule}>
              <CalendarPlus className="h-3.5 w-3.5" /> Schedule interview
            </button>
          }
        />
      ) : (
        <div className="mt-5 grid gap-4 xl:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            {grouped.map(([date, group]) => {
              const parts = dateParts(date)
              return (
                <section key={date}>
                  <div className="mb-2.5 flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-center dark:border-white/10 dark:bg-night-800">
                      <span className="block font-display text-base font-bold leading-none text-slate-900 dark:text-white">
                        {parts.day}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                        {parts.month}
                      </span>
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">{formatDate(date)}</h2>
                      <p className="text-[10px] text-slate-400">
                        {parts.weekday} · {group.length} interview{group.length === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {group.map((interview) => (
                      <article
                        key={interview.id}
                        className="card p-4 transition hover:border-brand-200 dark:hover:border-brand-400/30 sm:p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 items-start gap-3">
                            <Avatar name={interview.candidateName} color={interview.candidateColor} size="md" />
                            <div className="min-w-0">
                              <Link
                                to={`/recruiter/applicants/${interview.candidateId}`}
                                className="text-sm font-semibold text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
                              >
                                {interview.candidateName}
                              </Link>
                              <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                                {interview.jobTitle}
                              </p>
                              <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-500 dark:bg-white/5 dark:text-slate-400">
                                <Clock3 className="h-3 w-3" /> {interview.time} · {interview.duration}
                                <span aria-hidden="true">·</span>
                                {interview.mode === 'Video call' ? (
                                  <Video className="h-3 w-3" />
                                ) : interview.mode === 'On-site' ? (
                                  <MapPin className="h-3 w-3" />
                                ) : (
                                  <BellRing className="h-3 w-3" />
                                )}
                                {interview.mode}
                              </p>
                            </div>
                          </div>
                          <StatusBadge status={interview.status === 'Upcoming' ? 'Interview' : 'Selected'} />
                        </div>

                        <div className="mt-3 grid gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-[11px] text-slate-500 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400 sm:grid-cols-2">
                          <p className="flex items-center gap-1.5">
                            <UserRound className="h-3 w-3 shrink-0" /> {interview.interviewer}
                          </p>
                          <p className="flex min-w-0 items-center gap-1.5">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span className="truncate">{interview.meetingLabel}</span>
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => openReschedule(interview)}
                          >
                            <Pencil className="h-3 w-3" /> Reschedule
                          </button>
                          {interview.meetingLabel && (
                            <button
                              type="button"
                              className="btn-secondary btn-sm"
                              onClick={() => copyMeeting(interview)}
                            >
                              <Copy className="h-3 w-3" /> Copy meeting
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-ghost btn-sm"
                            onClick={() => toast.success(`Reminder sent to ${interview.candidateName} (demo only)`)}
                          >
                            <BellRing className="h-3 w-3" /> Send reminder
                          </button>
                          {interview.status === 'Upcoming' && (
                            <button
                              type="button"
                              className="btn-ghost btn-sm text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10"
                              onClick={() => setCompleteTarget(interview)}
                            >
                              <CheckCircle2 className="h-3 w-3" /> Complete
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-ghost btn-sm ml-auto text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                            onClick={() => setCancelTarget(interview)}
                          >
                            <XCircle className="h-3 w-3" /> Cancel
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>

          <aside className="space-y-4">
            {next && (
              <section className="card overflow-hidden">
                <div className="bg-gradient-to-br from-brand-700 via-brand-600 to-blue-600 p-5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">Next interview</p>
                  <p className="mt-2 font-display text-lg font-bold">{next.candidateName}</p>
                  <p className="mt-0.5 text-xs text-white/70">{next.jobTitle}</p>
                  <p className="mt-4 flex items-center gap-2 text-xs font-semibold">
                    <CalendarDays className="h-3.5 w-3.5" /> {formatDate(next.date)}
                    <Clock3 className="ml-2 h-3.5 w-3.5" /> {next.time}
                  </p>
                </div>
                <div className="p-4">
                  <Link to={`/recruiter/applicants/${next.candidateId}`} className="btn-secondary btn-sm w-full">
                    Review candidate
                  </Link>
                  <button
                    type="button"
                    className="btn-primary btn-sm mt-2 w-full"
                    onClick={() => openReschedule(next)}
                  >
                    Reschedule
                  </button>
                </div>
              </section>
            )}

            <section className="card p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
                <ClipboardList className="h-4 w-4 text-brand-600 dark:text-brand-300" /> Preparation checklist
              </h2>
              <ul className="mt-3 space-y-2.5 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                {[
                  'Read the candidate’s cover letter and portfolio notes.',
                  'Agree on the interview focus with the hiring panel.',
                  'Test the meeting link and share an agenda.',
                  'Leave ten minutes afterwards for written feedback.',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" /> {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card p-5">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Panel</h2>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                Demo interviewers available for scheduling
              </p>
              <div className="mt-3 space-y-2.5">
                {[
                  { name: 'Riya Menon', role: 'Talent Acquisition Lead', color: 'violet' },
                  { name: 'Ankit Rao', role: 'Engineering Manager', color: 'blue' },
                  { name: 'Aditi Bhat', role: 'Product Design Lead', color: 'rose' },
                ].map((member) => (
                  <div key={member.name} className="flex items-center gap-2.5">
                    <Avatar name={member.name} color={member.color} size="xs" />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                        {member.name}
                      </p>
                      <p className="text-[9px] text-slate-400">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 border-t border-slate-100 pt-3 text-[10px] text-slate-400 dark:border-white/10">
                Signed in as {currentRecruiter.name}
              </p>
            </section>
          </aside>
        </div>
      )}

      <DemoNotice className="mt-6">
        Interview scheduling, reminders and meeting links are simulated frontend states. A production backend should
        send calendar invitations and candidate notifications.
      </DemoNotice>

      <Modal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        title="Schedule an interview"
        description="Choose a candidate and a time. The invitation is simulated in this demo."
        size="lg"
        footer={
          <div className="flex justify-end gap-2.5">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setScheduleOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="schedule-interview-form" className="btn-primary btn-sm">
              <CalendarPlus className="h-3.5 w-3.5" /> Schedule interview
            </button>
          </div>
        }
      >
        <form
          id="schedule-interview-form"
          onSubmit={scheduleForm.handleSubmit(addInterview)}
          className="space-y-4"
          noValidate
        >
          <FormField
            label="Candidate"
            htmlFor="interview-candidate"
            required
            error={scheduleForm.formState.errors.candidateId?.message}
          >
            <select
              id="interview-candidate"
              className="select"
              {...scheduleForm.register('candidateId', { required: 'Choose a candidate.' })}
            >
              <option value="">Select a candidate…</option>
              {candidates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.name} — {candidate.jobTitle}
                </option>
              ))}
            </select>
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Date"
              htmlFor="interview-date"
              required
              error={scheduleForm.formState.errors.date?.message}
            >
              <input
                id="interview-date"
                type="date"
                className="input"
                {...scheduleForm.register('date', { required: 'Choose a date.' })}
              />
            </FormField>
            <FormField label="Start time" htmlFor="interview-time" required>
              <select id="interview-time" className="select" {...scheduleForm.register('time')}>
                {timeOptions.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Duration" htmlFor="interview-duration" required>
              <select id="interview-duration" className="select" {...scheduleForm.register('duration')}>
                {durationOptions.map((duration) => (
                  <option key={duration} value={duration}>
                    {duration}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Mode" htmlFor="interview-mode" required>
              <select id="interview-mode" className="select" {...scheduleForm.register('mode')}>
                {modeOptions.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
          <FormField
            label="Interviewer(s)"
            htmlFor="interview-interviewer"
            required
            error={scheduleForm.formState.errors.interviewer?.message}
          >
            <input
              id="interview-interviewer"
              className="input"
              placeholder="e.g. Riya Menon + Ankit Rao"
              {...scheduleForm.register('interviewer', {
                required: 'Add at least one interviewer.',
                minLength: { value: 2, message: 'Add the interviewer name.' },
              })}
            />
          </FormField>
          <FormField
            label="Meeting link or location"
            htmlFor="interview-location"
            optional
            hint="Leave blank to generate a demo meeting label."
          >
            <input
              id="interview-location"
              className="input"
              placeholder="careerbridge.example/meet/novalabs-5"
              {...scheduleForm.register('meetingLabel')}
            />
          </FormField>
          <div className="rounded-xl bg-slate-50 px-3.5 py-3 text-[11px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
            Scheduling only changes this browser session. Backend integration should send the invitation to the
            candidate and update their application stage.
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title="Reschedule interview"
        description={rescheduleTarget ? `${rescheduleTarget.candidateName} · ${rescheduleTarget.jobTitle}` : ''}
        size="lg"
        footer={
          <div className="flex justify-end gap-2.5">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setRescheduleTarget(null)}>
              Cancel
            </button>
            <button type="submit" form="reschedule-interview-form" className="btn-primary btn-sm">
              Save new time
            </button>
          </div>
        }
      >
        <form
          id="reschedule-interview-form"
          onSubmit={rescheduleForm.handleSubmit(saveReschedule)}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Date"
              htmlFor="reschedule-date"
              required
              error={rescheduleForm.formState.errors.date?.message}
            >
              <input
                id="reschedule-date"
                type="date"
                className="input"
                {...rescheduleForm.register('date', { required: 'Choose a date.' })}
              />
            </FormField>
            <FormField label="Start time" htmlFor="reschedule-time" required>
              <select id="reschedule-time" className="select" {...rescheduleForm.register('time')}>
                {timeOptions.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Duration" htmlFor="reschedule-duration" required>
              <select id="reschedule-duration" className="select" {...rescheduleForm.register('duration')}>
                {durationOptions.map((duration) => (
                  <option key={duration} value={duration}>
                    {duration}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Mode" htmlFor="reschedule-mode" required>
              <select id="reschedule-mode" className="select" {...rescheduleForm.register('mode')}>
                {modeOptions.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
          <FormField
            label="Interviewer(s)"
            htmlFor="reschedule-interviewer"
            required
            error={rescheduleForm.formState.errors.interviewer?.message}
          >
            <input
              id="reschedule-interviewer"
              className="input"
              {...rescheduleForm.register('interviewer', { required: 'Add at least one interviewer.' })}
            />
          </FormField>
          <FormField label="Meeting link or location" htmlFor="reschedule-location" optional>
            <input id="reschedule-location" className="input" {...rescheduleForm.register('meetingLabel')} />
          </FormField>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(completeTarget)}
        onClose={() => setCompleteTarget(null)}
        onConfirm={confirmComplete}
        variant="primary"
        title="Mark this interview complete?"
        description={
          completeTarget
            ? `${completeTarget.candidateName}’s interview will move to the completed list in this demo.`
            : ''
        }
        confirmLabel="Mark complete"
      />

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={confirmCancel}
        title="Cancel this interview?"
        description={
          cancelTarget
            ? `${cancelTarget.candidateName}’s interview on ${formatDate(cancelTarget.date)} will be removed from the demo schedule.`
            : ''
        }
        confirmLabel="Cancel interview"
      />
    </div>
  )
}
