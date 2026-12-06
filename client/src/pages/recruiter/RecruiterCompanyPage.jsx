import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  Pencil,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Upload,
  Users,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Avatar from '../../components/common/Avatar'
import CompanyLogo from '../../components/common/CompanyLogo'
import StatusBadge from '../../components/common/StatusBadge'
import ProgressBar from '../../components/common/ProgressBar'
import Modal from '../../components/common/Modal'
import DemoNotice from '../../components/common/DemoNotice'
import FormField from '../../components/forms/FormField'
import { currentRecruiter, recruiterJobs, recruiterStats } from '../../mocks/recruiter'
import { number } from '../../utils/format'
import { cn } from '../../utils/cn'

const teamMembers = [
  { id: 'team-1', name: 'Riya Menon', role: 'Talent Acquisition Lead', color: 'violet', email: 'riya.menon@novalabs.example', owner: true },
  { id: 'team-2', name: 'Ankit Rao', role: 'Engineering Manager', color: 'blue', email: 'ankit.rao@novalabs.example' },
  { id: 'team-3', name: 'Aditi Bhat', role: 'Product Design Lead', color: 'rose', email: 'aditi.bhat@novalabs.example' },
]

const verificationItems = [
  { label: 'Company domain verified', done: true },
  { label: 'Registration details on file', done: true },
  { label: 'Recruiter identity confirmed', done: true },
  { label: 'Billing details pending', done: false },
]

export default function RecruiterCompanyPage() {
  const [company, setCompany] = useState({
    ...currentRecruiter.company,
    values: [...currentRecruiter.company.values],
    benefits: [...currentRecruiter.company.benefits],
  })
  const [editOpen, setEditOpen] = useState(false)
  const form = useForm()

  const openRoles = recruiterJobs.filter((job) => job.status === 'Active')
  const totalApplicants = recruiterJobs.reduce((sum, job) => sum + job.applicants, 0)

  function openEdit() {
    form.reset({
      name: company.name,
      tagline: company.tagline,
      industry: company.industry,
      location: company.location,
      size: company.size,
      website: company.website,
      founded: String(company.founded),
      about: company.about,
      mission: company.mission,
      values: company.values.join(', '),
      benefits: company.benefits.join(', '),
    })
    setEditOpen(true)
  }

  function saveCompany(values) {
    const name = values.name.trim()
    setCompany((current) => ({
      ...current,
      name,
      initials: name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase(),
      tagline: values.tagline.trim(),
      industry: values.industry.trim(),
      location: values.location.trim(),
      size: values.size.trim(),
      website: values.website.trim(),
      founded: values.founded,
      about: values.about.trim(),
      mission: values.mission.trim(),
      values: values.values
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      benefits: values.benefits
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }))
    setEditOpen(false)
    toast.success('Company profile updated in this demo')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Employer brand"
        title="Company profile"
        description="This is what students see when they research your team. A complete profile builds trust before the first conversation."
        actions={
          <>
            <Link to="/companies/novalabs" className="btn-secondary btn-sm">
              <ExternalLink className="h-3.5 w-3.5" /> Public view
            </Link>
            <button type="button" className="btn-primary btn-sm" onClick={openEdit}>
              <Pencil className="h-3.5 w-3.5" /> Edit profile
            </button>
          </>
        }
      />

      <section className="card overflow-hidden">
        <div className="relative h-32 bg-gradient-to-r from-brand-700 via-brand-600 to-blue-600 sm:h-40">
          <div className="dot-grid h-full w-full opacity-25" aria-hidden="true" />
          <div className="absolute right-4 top-4 flex items-center gap-2">
            <span className="badge bg-white/15 text-white backdrop-blur-sm">
              <BadgeCheck className="h-3 w-3" /> Verified employer
            </span>
          </div>
        </div>
        <div className="px-5 pb-5 sm:px-7 sm:pb-6">
          <div className="-mt-9 flex flex-col gap-4 sm:-mt-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <span className="rounded-2xl border-4 border-white shadow-md dark:border-night-800">
                <CompanyLogo company={company} size="xl" />
              </span>
              <div className="pb-1">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {company.name}
                </h2>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{company.tagline}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pb-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" /> {company.industry}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {company.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-3.5 w-3.5" /> {company.website}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 dark:border-white/10 sm:max-w-2xl sm:grid-cols-4">
            {[
              { label: 'Open roles', value: openRoles.length },
              { label: 'Applicants', value: number(totalApplicants) },
              { label: 'Team members', value: teamMembers.length },
              { label: 'Employer rating', value: `${company.rating} / 5` },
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
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">About {company.name}</h2>
              <button type="button" className="icon-btn h-8 w-8" onClick={openEdit} aria-label="Edit about section">
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{company.about}</p>
            <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/50 p-4 dark:border-brand-400/20 dark:bg-brand-500/5">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                <Sparkles className="h-3.5 w-3.5" /> Our mission
              </p>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 dark:text-slate-300">{company.mission}</p>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Values</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {company.values.map((value) => (
                    <span
                      key={value}
                      className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Benefits</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {company.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Active roles</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Opportunities currently visible to students</p>
              </div>
              <Link to="/recruiter/jobs" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
                Manage all
              </Link>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              {openRoles.map((job) => (
                <div key={job.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5 sm:px-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{job.title}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {job.type} · {job.workMode} · {job.location}
                    </p>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{job.applicants} applicants</span>
                  <StatusBadge status={job.status} />
                </div>
              ))}
              {openRoles.length === 0 && (
                <p className="px-6 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No active roles right now. Publish one to start hiring.
                </p>
              )}
            </div>
            <div className="border-t border-slate-100 p-4 dark:border-white/10">
              <Link to="/recruiter/post-job" className="btn-secondary btn-sm w-full">
                <Plus className="h-3.5 w-3.5" /> Post a new role
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Hiring team</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">People candidates may meet during the process</p>
              </div>
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => toast('Team invites require backend email delivery')}
              >
                <Plus className="h-3.5 w-3.5" /> Invite
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
                  <Avatar name={member.name} color={member.color} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {member.name}
                      {member.owner && (
                        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">Owner</span>
                      )}
                    </p>
                    <p className="text-[10px] text-slate-400">{member.role}</p>
                  </div>
                  <span className="hidden items-center gap-1 text-[10px] text-slate-400 sm:flex">
                    <Mail className="h-3 w-3" /> {member.email}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Profile completion</h2>
              <span className="font-display text-lg font-bold text-brand-600 dark:text-brand-300">
                {currentRecruiter.profileCompletion}%
              </span>
            </div>
            <ProgressBar value={currentRecruiter.profileCompletion} className="mt-3" />
            <ul className="mt-4 space-y-2 text-[11px]">
              {[
                { label: 'Company description', done: true },
                { label: 'Logo and brand colour', done: true },
                { label: 'Hiring team added', done: true },
                { label: 'Careers page link', done: false },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <span
                    className={cn(
                      'grid h-4 w-4 place-items-center rounded-full',
                      item.done
                        ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-300 dark:bg-white/10 dark:text-slate-500',
                    )}
                  >
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
            <button type="button" className="btn-secondary btn-sm mt-4 w-full" onClick={openEdit}>
              <Pencil className="h-3.5 w-3.5" /> Complete profile
            </button>
          </section>

          <section className="card p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Verification</h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Verified employers appear with a badge on every listing.
            </p>
            <div className="mt-3 space-y-2">
              {verificationItems.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-[11px]">
                  {item.done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-dashed border-amber-400" />
                  )}
                  <span className={item.done ? 'text-slate-500 dark:text-slate-400' : 'text-amber-700 dark:text-amber-300'}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Brand assets</h2>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 p-3 dark:border-white/15">
              <CompanyLogo company={company} size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Company logo</p>
                <p className="text-[10px] text-slate-400">SVG or PNG · 512px recommended</p>
              </div>
              <button
                type="button"
                className="icon-btn h-8 w-8"
                onClick={() => toast('Logo upload requires backend storage')}
                aria-label="Upload logo"
              >
                <Upload className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-3 text-[10px] leading-4 text-slate-400">
              Demo profiles use colour initials instead of uploaded files.
            </p>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Employer snapshot</h2>
            <div className="mt-3 space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> Founded</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{company.founded}</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Team size</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{company.size}</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5" /> Rating</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{company.rating} ({company.reviews} reviews)</span>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> Total roles</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{recruiterStats.totalJobs}</span>
              </p>
            </div>
            <Link to="/recruiter/post-job" className="btn-primary btn-sm mt-4 w-full">
              Post a role <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </div>
      </div>

      <DemoNotice className="mt-6">
        Company edits and uploads are simulated. The backend should store the employer profile and serve it to the
        public company directory.
      </DemoNotice>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit company profile"
        description="Keep the public employer story clear and specific."
        size="lg"
        footer={
          <div className="flex justify-end gap-2.5">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setEditOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="company-form" className="btn-primary btn-sm">
              Save changes
            </button>
          </div>
        }
      >
        <form id="company-form" onSubmit={form.handleSubmit(saveCompany)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Company name" htmlFor="company-name" required error={form.formState.errors.name?.message}>
              <input
                id="company-name"
                className="input"
                {...form.register('name', { required: 'Add the company name.' })}
              />
            </FormField>
            <FormField label="Industry" htmlFor="company-industry" required error={form.formState.errors.industry?.message}>
              <input
                id="company-industry"
                className="input"
                {...form.register('industry', { required: 'Add the industry.' })}
              />
            </FormField>
          </div>
          <FormField label="Tagline" htmlFor="company-tagline" required error={form.formState.errors.tagline?.message}>
            <input
              id="company-tagline"
              className="input"
              {...form.register('tagline', { required: 'Add a short tagline.' })}
            />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Location" htmlFor="company-location" required error={form.formState.errors.location?.message}>
              <input
                id="company-location"
                className="input"
                {...form.register('location', { required: 'Add the primary location.' })}
              />
            </FormField>
            <FormField label="Team size" htmlFor="company-size" required error={form.formState.errors.size?.message}>
              <input
                id="company-size"
                className="input"
                {...form.register('size', { required: 'Add the team size.' })}
              />
            </FormField>
            <FormField label="Website" htmlFor="company-website" optional>
              <input id="company-website" className="input" {...form.register('website')} />
            </FormField>
            <FormField label="Founded" htmlFor="company-founded" optional>
              <input id="company-founded" type="number" className="input" {...form.register('founded')} />
            </FormField>
          </div>
          <FormField label="About" htmlFor="company-about" required error={form.formState.errors.about?.message}>
            <textarea
              id="company-about"
              rows={4}
              className="textarea"
              {...form.register('about', {
                required: 'Describe the company.',
                minLength: { value: 60, message: 'Use at least 60 characters.' },
              })}
            />
          </FormField>
          <FormField label="Mission" htmlFor="company-mission" required error={form.formState.errors.mission?.message}>
            <textarea
              id="company-mission"
              rows={3}
              className="textarea"
              {...form.register('mission', {
                required: 'Add the mission statement.',
                minLength: { value: 30, message: 'Use at least 30 characters.' },
              })}
            />
          </FormField>
          <FormField label="Values" htmlFor="company-values" hint="Separate each value with a comma.">
            <input id="company-values" className="input" {...form.register('values')} />
          </FormField>
          <FormField label="Benefits" htmlFor="company-benefits" hint="Separate each benefit with a comma.">
            <input id="company-benefits" className="input" {...form.register('benefits')} />
          </FormField>
        </form>
      </Modal>
    </div>
  )
}
