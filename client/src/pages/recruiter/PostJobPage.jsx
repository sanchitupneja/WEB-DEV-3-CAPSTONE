import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FileText,
  GraduationCap,
  IndianRupee,
  Lightbulb,
  MapPin,
  Plus,
  Rocket,
  Save,
  Sparkles,
  Users,
  Wand2,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatusBadge from '../../components/common/StatusBadge'
import DemoNotice from '../../components/common/DemoNotice'
import FormField from '../../components/forms/FormField'
import { currentRecruiter } from '../../mocks/recruiter'
import { EXPERIENCE_LEVELS, JOB_TYPES, WORK_MODES } from '../../utils/constants'
import { formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const steps = [
  {
    id: 'basics',
    label: 'Role basics',
    description: 'What the opportunity is and where it sits',
    icon: Briefcase,
    fields: ['title', 'department', 'type', 'workMode', 'location', 'openings', 'experience'],
  },
  {
    id: 'details',
    label: 'Description',
    description: 'Compensation, responsibilities and requirements',
    icon: FileText,
    fields: ['compensationType', 'salaryLabel', 'summary', 'description', 'responsibilities', 'requirements'],
  },
  {
    id: 'eligibility',
    label: 'Eligibility',
    description: 'Skills, education and how to apply',
    icon: GraduationCap,
    fields: ['skills', 'deadline', 'contactEmail'],
  },
  {
    id: 'review',
    label: 'Review & publish',
    description: 'Confirm the process and go live',
    icon: Rocket,
    fields: [],
  },
]

const defaultStages = ['Application review', 'Recruiter screen', 'Technical / portfolio round']

const initialValues = {
  title: '',
  department: 'Product Design',
  type: 'Internship',
  workMode: 'Hybrid',
  location: 'Bengaluru, India',
  openings: '1',
  experience: 'Fresher',
  compensationType: 'Stipend',
  salaryLabel: '',
  summary: '',
  description: '',
  responsibilities: '',
  requirements: '',
  skills: '',
  education: '',
  perks: '',
  deadline: '2027-01-15',
  contactEmail: 'talent@novalabs.example',
}

const stageOptions = [
  'Application review',
  'Recruiter screen',
  'Technical / portfolio round',
  'Take-home exercise',
  'Team conversation',
  'Offer discussion',
]

export default function PostJobPage() {
  const [step, setStep] = useState(0)
  const [processStages, setProcessStages] = useState(defaultStages)
  const [success, setSuccess] = useState(null)
  const [publishing, setPublishing] = useState(false)

  const form = useForm({ defaultValues: initialValues })
  const values = form.watch()

  async function goNext() {
    const valid = await form.trigger(steps[step].fields)
    if (!valid) {
      toast.error('Check the highlighted fields before continuing')
      return
    }
    setStep((current) => Math.min(current + 1, steps.length - 1))
  }

  function goBack() {
    setStep((current) => Math.max(current - 1, 0))
  }

  async function finish(status) {
    if (status === 'Active' && processStages.length === 0) {
      toast.error('Select at least one step in the hiring process')
      return
    }

    if (status === 'Active') {
      const valid = await form.trigger()
      if (!valid) {
        setStep(0)
        toast.error('Some details are missing. Review each step before publishing.')
        return
      }
    }

    setPublishing(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setPublishing(false)
    setSuccess({ status, values: form.getValues(), stages: processStages })
  }

  function resetForm() {
    form.reset(initialValues)
    setProcessStages(defaultStages)
    setStep(0)
    setSuccess(null)
  }

  function toggleStage(stage) {
    setProcessStages((current) =>
      current.includes(stage) ? current.filter((item) => item !== stage) : [...current, stage],
    )
  }

  if (success) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="Post a job"
          title={success.status === 'Active' ? 'Your role is live' : 'Draft saved'}
          description={
            success.status === 'Active'
              ? 'The listing is now visible in this demonstration workspace. A connected backend would publish it immediately.'
              : 'The role has been kept as a draft in this demo. You can finish it from Manage jobs at any time.'
          }
        />

        <section className="card overflow-hidden">
          <div className="relative h-28 bg-gradient-to-r from-brand-700 via-brand-600 to-blue-600">
            <div className="dot-grid h-full w-full opacity-25" aria-hidden="true" />
            <span className="absolute right-4 top-4">
              <StatusBadge status={success.status} className="bg-white/15 text-white backdrop-blur-sm" />
            </span>
          </div>
          <div className="p-5 sm:p-7">
            <div className="-mt-12 flex items-end gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-white text-brand-600 shadow-md dark:border-night-800 dark:bg-night-800 dark:text-brand-300">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <div className="pb-1">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {success.values.title || 'Untitled role'}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {currentRecruiter.company.name} · {success.values.location}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Opportunity type', value: success.values.type },
                { label: 'Work mode', value: success.values.workMode },
                { label: 'Openings', value: success.values.openings },
                { label: 'Applications close', value: formatDate(success.values.deadline) },
                { label: 'Compensation', value: success.values.salaryLabel || 'Not specified' },
                { label: 'Experience', value: success.values.experience },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>

            {success.stages.length > 0 && (
              <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/50 p-4 dark:border-brand-400/20 dark:bg-brand-500/5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  Hiring process
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {success.stages.map((stage, index) => (
                    <span
                      key={stage}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm dark:bg-night-800 dark:text-slate-300"
                    >
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-600 text-[8px] font-bold text-white">
                        {index + 1}
                      </span>
                      {stage}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link to="/recruiter/jobs" className="btn-primary btn-sm">
                <Briefcase className="h-3.5 w-3.5" /> Go to manage jobs
              </Link>
              <button type="button" className="btn-secondary btn-sm" onClick={resetForm}>
                <Plus className="h-3.5 w-3.5" /> Post another role
              </button>
              <Link to="/recruiter/applicants" className="btn-ghost btn-sm">
                View applicants
              </Link>
            </div>
          </div>
        </section>

        <DemoNotice className="mt-5">
          This posting exists only in this browser session. The backend should validate, store and expose the role
          through the public jobs API.
        </DemoNotice>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Hiring"
        title="Post a new role"
        description="A clear listing attracts stronger candidates. Walk through the essentials, review the summary and publish."
        actions={
          <>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => finish('Draft')}
              disabled={publishing}
            >
              <Save className="h-3.5 w-3.5" /> Save draft
            </button>
            <Link to="/recruiter/jobs" className="btn-ghost btn-sm">
              <ArrowLeft className="h-3.5 w-3.5" /> Manage jobs
            </Link>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-4">
          <nav className="card p-3" aria-label="Post job steps">
            <ol className="space-y-1">
              {steps.map((item, index) => {
                const active = step === index
                const complete = step > index
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (index < step) setStep(index)
                      }}
                      disabled={index > step}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition',
                        active && 'bg-brand-50 dark:bg-brand-500/10',
                        index < step && 'hover:bg-slate-50 dark:hover:bg-white/5',
                        index > step && 'cursor-not-allowed opacity-60',
                      )}
                      aria-current={active ? 'step' : undefined}
                    >
                      <span
                        className={cn(
                          'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] font-bold',
                          active
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : complete
                              ? 'border-emerald-500 bg-emerald-500 text-white'
                              : 'border-slate-200 bg-white text-slate-400 dark:border-white/10 dark:bg-night-800',
                        )}
                      >
                        {complete ? <Check className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            'flex items-center gap-1.5 text-xs font-semibold',
                            active ? 'text-brand-700 dark:text-brand-300' : 'text-slate-800 dark:text-slate-200',
                          )}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" /> {item.label}
                        </span>
                        <span className="mt-0.5 block text-[10px] leading-4 text-slate-400">{item.description}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-3 border-t border-slate-100 px-3 pt-3 dark:border-white/10">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400">
                <span>Progress</span>
                <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-brand-600 transition-all duration-300"
                  style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          </nav>

          <div className="card p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              <Building2 className="h-3.5 w-3.5" /> Posting as
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
              {currentRecruiter.company.name}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{currentRecruiter.role}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" /> Verified employer
            </p>
          </div>

          <div className="card p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <Lightbulb className="h-3.5 w-3.5" /> Strong listings
            </p>
            <ul className="mt-2.5 space-y-2 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
              <li className="flex gap-2">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-brand-400" /> Name the concrete problem the role
                solves.
              </li>
              <li className="flex gap-2">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-brand-400" /> Show a realistic compensation range.
              </li>
              <li className="flex gap-2">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-brand-400" /> Keep the process to three or four
                steps.
              </li>
            </ul>
          </div>
        </aside>

        <section className="card overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
                  Step {step + 1} of {steps.length}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {steps[step].label}
                </h2>
              </div>
              <span className="badge bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300">
                <Wand2 className="h-3 w-3" /> Demo form
              </span>
            </div>
          </div>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="space-y-5 px-5 py-5 sm:px-6"
            noValidate
          >
            {step === 0 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    className="sm:col-span-2"
                    label="Role title"
                    htmlFor="job-title"
                    required
                    error={form.formState.errors.title?.message}
                    hint="Be specific — “Product Design Intern” is clearer than “Designer”."
                  >
                    <input
                      id="job-title"
                      className="input"
                      placeholder="e.g. Product Design Intern"
                      {...form.register('title', {
                        required: 'Add a role title.',
                        minLength: { value: 4, message: 'Use at least 4 characters.' },
                      })}
                    />
                  </FormField>
                  <FormField
                    label="Department"
                    htmlFor="job-department"
                    required
                    error={form.formState.errors.department?.message}
                  >
                    <input
                      id="job-department"
                      className="input"
                      placeholder="e.g. Product Design"
                      {...form.register('department', { required: 'Add a department.' })}
                    />
                  </FormField>
                  <FormField label="Opportunity type" htmlFor="job-type" required>
                    <select id="job-type" className="select" {...form.register('type')}>
                      {JOB_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </FormField>
                  <FormField label="Work mode" htmlFor="job-mode" required>
                    <select id="job-mode" className="select" {...form.register('workMode')}>
                      {WORK_MODES.map((mode) => (
                        <option key={mode} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </FormField>
                  <FormField
                    label="Location"
                    htmlFor="job-location"
                    required
                    error={form.formState.errors.location?.message}
                  >
                    <input
                      id="job-location"
                      className="input"
                      placeholder="e.g. Bengaluru, India"
                      {...form.register('location', { required: 'Add a location.' })}
                    />
                  </FormField>
                  <FormField
                    label="Number of openings"
                    htmlFor="job-openings"
                    required
                    error={form.formState.errors.openings?.message}
                  >
                    <input
                      id="job-openings"
                      type="number"
                      min="1"
                      className="input"
                      {...form.register('openings', {
                        required: 'Add the number of openings.',
                        min: { value: 1, message: 'Use at least one opening.' },
                      })}
                    />
                  </FormField>
                  <FormField label="Experience level" htmlFor="job-experience" required>
                    <select id="job-experience" className="select" {...form.register('experience')}>
                      {EXPERIENCE_LEVELS.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5 text-[11px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                    <MapPin className="h-3.5 w-3.5" /> Location note
                  </span>{' '}
                  Students filter by city and work mode. Choose “Remote, India” only if the role can genuinely be done
                  remotely.
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Compensation type" htmlFor="job-comp-type" required>
                    <select id="job-comp-type" className="select" {...form.register('compensationType')}>
                      <option value="Stipend">Monthly stipend</option>
                      <option value="Salary">Annual salary</option>
                    </select>
                  </FormField>
                  <FormField
                    label="Compensation range"
                    htmlFor="job-salary"
                    required
                    error={form.formState.errors.salaryLabel?.message}
                    hint="Example: ₹25,000 – ₹30,000 / month or ₹15–22 LPA."
                  >
                    <div className="relative">
                      <IndianRupee className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="job-salary"
                        className="input pl-10"
                        placeholder="e.g. ₹25,000 – ₹30,000 / month"
                        {...form.register('salaryLabel', { required: 'Add a compensation range.' })}
                      />
                    </div>
                  </FormField>
                </div>
                <FormField
                  label="One-line summary"
                  htmlFor="job-summary"
                  required
                  error={form.formState.errors.summary?.message}
                  hint="This appears on the job card. Keep it under 120 characters."
                >
                  <input
                    id="job-summary"
                    className="input"
                    placeholder="e.g. Shape calm, evidence-led care products with a small design team."
                    {...form.register('summary', {
                      required: 'Add a short summary.',
                      maxLength: { value: 120, message: 'Keep the summary under 120 characters.' },
                    })}
                  />
                </FormField>
                <FormField
                  label="Role description"
                  htmlFor="job-description"
                  required
                  error={form.formState.errors.description?.message}
                  hint="Write in short paragraphs. Explain the team, the work and why it matters."
                >
                  <textarea
                    id="job-description"
                    rows={5}
                    className="textarea"
                    placeholder="Describe the team, the product and what a typical month looks like…"
                    {...form.register('description', {
                      required: 'Add a role description.',
                      minLength: { value: 120, message: 'Use at least 120 characters.' },
                    })}
                  />
                </FormField>
                <FormField
                  label="Responsibilities"
                  htmlFor="job-responsibilities"
                  required
                  error={form.formState.errors.responsibilities?.message}
                  hint="One responsibility per line. These become bullet points."
                >
                  <textarea
                    id="job-responsibilities"
                    rows={4}
                    className="textarea"
                    placeholder={'Own end-to-end flows for a core product area\nRun weekly research check-ins\nPartner with engineering on shipped quality'}
                    {...form.register('responsibilities', {
                      required: 'Add at least a few responsibilities.',
                      minLength: { value: 30, message: 'Add a little more detail.' },
                    })}
                  />
                </FormField>
                <FormField
                  label="Requirements"
                  htmlFor="job-requirements"
                  required
                  error={form.formState.errors.requirements?.message}
                  hint="One requirement per line. Focus on outcomes rather than a long tool list."
                >
                  <textarea
                    id="job-requirements"
                    rows={4}
                    className="textarea"
                    placeholder={'A portfolio showing end-to-end product work\nComfort with ambiguity and direct feedback\nAvailable for a six-month internship'}
                    {...form.register('requirements', {
                      required: 'Add at least a few requirements.',
                      minLength: { value: 30, message: 'Add a little more detail.' },
                    })}
                  />
                </FormField>
              </>
            )}

            {step === 2 && (
              <>
                <FormField
                  label="Skills"
                  htmlFor="job-skills"
                  required
                  error={form.formState.errors.skills?.message}
                  hint="Separate each skill with a comma. Students use these to filter roles."
                >
                  <input
                    id="job-skills"
                    className="input"
                    placeholder="Figma, UI Design, User Research, Prototyping"
                    {...form.register('skills', { required: 'Add at least one skill.' })}
                  />
                </FormField>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    label="Application deadline"
                    htmlFor="job-deadline"
                    required
                    error={form.formState.errors.deadline?.message}
                  >
                    <div className="relative">
                      <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="job-deadline"
                        type="date"
                        className="input pl-10"
                        {...form.register('deadline', {
                          required: 'Choose a deadline.',
                          validate: (value) =>
                            new Date(`${value}T23:59:59`) > new Date() ||
                            'Choose a deadline in the future.',
                        })}
                      />
                    </div>
                  </FormField>
                  <FormField
                    label="Contact email"
                    htmlFor="job-contact"
                    required
                    error={form.formState.errors.contactEmail?.message}
                    hint="Where candidate questions should go."
                  >
                    <input
                      id="job-contact"
                      type="email"
                      className="input"
                      {...form.register('contactEmail', {
                        required: 'Add a contact email.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email address.',
                        },
                      })}
                    />
                  </FormField>
                </div>
                <FormField
                  label="Education"
                  htmlFor="job-education"
                  optional
                  hint="Example: Final-year B.Des / B.Tech students, or any equivalent portfolio."
                >
                  <input
                    id="job-education"
                    className="input"
                    placeholder="e.g. Final-year students in design or computer science"
                    {...form.register('education')}
                  />
                </FormField>
                <FormField
                  label="Perks and benefits"
                  htmlFor="job-perks"
                  optional
                  hint="Separate each perk with a comma."
                >
                  <input
                    id="job-perks"
                    className="input"
                    placeholder="Mentorship, flexible hours, learning budget"
                    {...form.register('perks')}
                  />
                </FormField>
                <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4 dark:border-brand-400/20 dark:bg-brand-500/5">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                    <Users className="h-3.5 w-3.5" /> Inclusive hiring reminder
                  </p>
                  <p className="mt-1.5 text-[11px] leading-5 text-slate-600 dark:text-slate-300">
                    Avoid unnecessary degree or years-of-experience requirements. Early-career candidates often bring
                    strong portfolios without matching a rigid checklist.
                  </p>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">Review the listing</h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Check the summary below before publishing to the demo workspace.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {values.title || 'Untitled role'}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {values.department} · {values.type} · {values.workMode}
                      </p>
                    </div>
                    <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                      Ready to publish
                    </span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: 'Location', value: values.location },
                      { label: 'Compensation', value: values.salaryLabel || 'Not set' },
                      { label: 'Openings', value: values.openings },
                      { label: 'Closes', value: formatDate(values.deadline) },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">{item.label}</p>
                        <p className="mt-1 truncate text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                  {values.summary && (
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{values.summary}</p>
                  )}
                  {values.skills && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {values.skills
                        .split(',')
                        .map((skill) => skill.trim())
                        .filter(Boolean)
                        .map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                    <ClipboardCheck className="h-4 w-4 text-brand-600 dark:text-brand-300" /> Hiring process
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Select the steps candidates will move through. At least one is required to publish.
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {stageOptions.map((stage) => {
                      const checked = processStages.includes(stage)
                      return (
                        <button
                          key={stage}
                          type="button"
                          onClick={() => toggleStage(stage)}
                          aria-pressed={checked}
                          className={cn(
                            'flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition',
                            checked
                              ? 'border-brand-300 bg-brand-50/60 text-brand-800 dark:border-brand-400/40 dark:bg-brand-500/10 dark:text-brand-200'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/20',
                          )}
                        >
                          {checked ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                          )}
                          {stage}
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-2 text-[10px] text-slate-400">{processStages.length} step(s) selected in this demo</p>
                </div>

                <div className="rounded-xl border border-dashed border-slate-300 p-4 text-center dark:border-white/15">
                  <Rocket className="mx-auto h-6 w-6 text-brand-600 dark:text-brand-300" />
                  <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Ready to publish?
                  </p>
                  <p className="mx-auto mt-1 max-w-md text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                    Publishing is simulated. Nothing leaves your browser until the backend API is connected.
                  </p>
                </div>
              </>
            )}
          </form>

          <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 bg-slate-50/60 px-5 py-4 dark:border-white/10 dark:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={goBack}
              disabled={step === 0}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              {step === steps.length - 1 ? (
                <>
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={() => finish('Draft')}
                    disabled={publishing}
                  >
                    <Save className="h-3.5 w-3.5" /> Save as draft
                  </button>
                  <button
                    type="button"
                    className="btn-primary btn-sm"
                    onClick={() => finish('Active')}
                    disabled={publishing}
                  >
                    {publishing ? 'Publishing…' : 'Publish role'} <Rocket className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <button type="button" className="btn-primary btn-sm" onClick={goNext}>
                  Continue <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>
      </div>

      <DemoNotice className="mt-6">
        Job posting, validation and publishing are frontend demonstrations. The backend should own role creation,
        ownership, moderation status and public visibility.
      </DemoNotice>
    </div>
  )
}
