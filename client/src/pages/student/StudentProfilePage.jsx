import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  ExternalLink,
  FileText,
  FolderGit2,
  Code2,
  Globe2,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Quote,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Avatar from '../../components/common/Avatar'
import ProgressBar from '../../components/common/ProgressBar'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import FormField from '../../components/forms/FormField'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { currentStudent, studentStats } from '../../mocks/student'
import { number } from '../../utils/format'
import { cn } from '../../utils/cn'

const emptyExperience = { role: '', company: '', period: '', description: '' }
const emptyProject = { name: '', stack: '', description: '' }

export default function StudentProfilePage() {
  const loading = useDemoLoading(380)
  const [profile, setProfile] = useState({
    ...currentStudent,
    links: { ...currentStudent.links },
  })
  const [skills, setSkills] = useState([...currentStudent.skills])
  const [experience, setExperience] = useState([...currentStudent.experience])
  const [projects, setProjects] = useState([...currentStudent.projects])
  const [skillInput, setSkillInput] = useState('')
  const [editOpen, setEditOpen] = useState(false)
  const [expModal, setExpModal] = useState({ open: false, item: null })
  const [projectModal, setProjectModal] = useState({ open: false, item: null })
  const [expDelete, setExpDelete] = useState(null)
  const [projectDelete, setProjectDelete] = useState(null)

  const profileForm = useForm()
  const expForm = useForm()
  const projectForm = useForm()

  function openEdit() {
    profileForm.reset({
      name: profile.name,
      headline: profile.headline,
      location: profile.location,
      phone: profile.phone,
      about: profile.about,
      github: profile.links.github,
      linkedin: profile.links.linkedin,
      portfolio: profile.links.portfolio,
    })
    setEditOpen(true)
  }

  function saveProfile(values) {
    setProfile((current) => ({
      ...current,
      name: values.name.trim(),
      headline: values.headline.trim(),
      location: values.location.trim(),
      phone: values.phone.trim(),
      about: values.about.trim(),
      links: {
        github: values.github?.trim() || '',
        linkedin: values.linkedin?.trim() || '',
        portfolio: values.portfolio?.trim() || '',
      },
    }))
    setEditOpen(false)
    toast.success('Profile updated in this demo')
  }

  function addSkill() {
    const value = skillInput.trim()
    if (!value) return
    if (skills.some((skill) => skill.toLowerCase() === value.toLowerCase())) {
      toast.error('That skill is already on your profile')
      return
    }
    setSkills((current) => [...current, value])
    setSkillInput('')
    toast.success('Skill added')
  }

  function removeSkill(skill) {
    setSkills((current) => current.filter((item) => item !== skill))
  }

  function openExperience(item) {
    expForm.reset(item ? { ...item } : emptyExperience)
    setExpModal({ open: true, item })
  }

  function saveExperience(values) {
    if (expModal.item) {
      setExperience((current) =>
        current.map((item) => (item.id === expModal.item.id ? { ...item, ...values } : item)),
      )
      toast.success('Experience updated')
    } else {
      setExperience((current) => [
        { id: `exp-${Date.now()}`, ...values },
        ...current,
      ])
      toast.success('Experience added')
    }
    setExpModal({ open: false, item: null })
  }

  function openProject(item) {
    projectForm.reset(item ? { ...item } : emptyProject)
    setProjectModal({ open: true, item })
  }

  function saveProject(values) {
    if (projectModal.item) {
      setProjects((current) =>
        current.map((item) => (item.id === projectModal.item.id ? { ...item, ...values } : item)),
      )
      toast.success('Project updated')
    } else {
      setProjects((current) => [
        { id: `project-${Date.now()}`, ...values },
        ...current,
      ])
      toast.success('Project added')
    }
    setProjectModal({ open: false, item: null })
  }

  function confirmDelete() {
    if (expDelete) {
      setExperience((current) => current.filter((item) => item.id !== expDelete.id))
      toast.success('Experience removed')
      setExpDelete(null)
    }
    if (projectDelete) {
      setProjects((current) => current.filter((item) => item.id !== projectDelete.id))
      toast.success('Project removed')
      setProjectDelete(null)
    }
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <Skeleton className="mt-6 h-56 rounded-2xl" />
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-96 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Candidate profile"
        title="Your profile"
        description="The story recruiters see when they open your application. Keep it current and specific."
        actions={
          <>
            <Link to="/student/resume" className="btn-secondary btn-sm">
              <FileText className="h-3.5 w-3.5" /> Resume
            </Link>
            <button type="button" className="btn-primary btn-sm" onClick={openEdit}>
              <Pencil className="h-3.5 w-3.5" /> Edit profile
            </button>
          </>
        }
      />

      <section className="card relative overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-brand-600 via-brand-500 to-blue-500 sm:h-32">
          <div className="dot-grid h-full w-full opacity-30" aria-hidden="true" />
        </div>
        <div className="px-5 pb-5 sm:px-7 sm:pb-6">
          <div className="-mt-10 flex flex-col gap-4 sm:-mt-11 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <span className="rounded-full border-4 border-white bg-white shadow-md dark:border-night-800 dark:bg-night-800">
                <Avatar name={profile.name} color={profile.avatarColor} size="xl" />
              </span>
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                    {profile.name}
                  </h2>
                  <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <Check className="h-3 w-3" /> Open to work
                  </span>
                </div>
                <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {profile.headline}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pb-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> {profile.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> {profile.phone}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 dark:border-white/10 sm:max-w-md">
            {[
              { label: 'Profile views', value: studentStats.profileViews },
              { label: 'Applications', value: studentStats.totalApplications },
              { label: 'Saved roles', value: studentStats.savedJobs },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-lg font-bold leading-none text-slate-900 dark:text-white">
                  {number(stat.value)}
                </p>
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
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">About</h2>
              <button type="button" className="icon-btn h-8 w-8" onClick={openEdit} aria-label="Edit about section">
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.about}</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs dark:border-white/10">
              {profile.links.github && (
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Code2 className="h-3.5 w-3.5" /> {profile.links.github}
                </span>
              )}
              {profile.links.linkedin && (
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Link2 className="h-3.5 w-3.5" /> {profile.links.linkedin}
                </span>
              )}
              {profile.links.portfolio && (
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Globe2 className="h-3.5 w-3.5" /> {profile.links.portfolio}
                </span>
              )}
            </div>
          </section>

          <section className="card">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Experience</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Internships, leadership and volunteer work</p>
              </div>
              <button type="button" className="btn-secondary btn-sm" onClick={() => openExperience(null)}>
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              {experience.length === 0 && (
                <p className="px-5 py-8 text-center text-sm text-slate-500 dark:text-slate-400 sm:px-6">
                  No experience added yet.
                </p>
              )}
              {experience.map((item) => (
                <article key={item.id} className="group flex gap-3.5 px-5 py-4 sm:px-6">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                    <BriefcaseBusiness className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.role}</h3>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="h-3 w-3" /> {item.company}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600">·</span>
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays className="h-3 w-3" /> {item.period}
                          </span>
                        </p>
                      </div>
                      <div className="flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                        <button
                          type="button"
                          className="icon-btn h-7 w-7"
                          onClick={() => openExperience(item)}
                          aria-label={`Edit ${item.role}`}
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-7 w-7 text-rose-500 hover:text-rose-600"
                          onClick={() => setExpDelete(item)}
                          aria-label={`Remove ${item.role}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Projects</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Proof of what you can build</p>
              </div>
              <button type="button" className="btn-secondary btn-sm" onClick={() => openProject(null)}>
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
              {projects.length === 0 && (
                <p className="col-span-full py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No projects added yet.
                </p>
              )}
              {projects.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-xl border border-slate-200 p-4 transition hover:border-brand-200 dark:border-white/10 dark:hover:border-brand-400/30"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
                      <FolderGit2 className="h-4 w-4" />
                    </span>
                    <div className="flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                      <button
                        type="button"
                        className="icon-btn h-7 w-7"
                        onClick={() => openProject(item)}
                        aria-label={`Edit ${item.name}`}
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        className="icon-btn h-7 w-7 text-rose-500 hover:text-rose-600"
                        onClick={() => setProjectDelete(item)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">{item.name}</h3>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-300">
                    {item.stack}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="border-b border-slate-100 px-5 py-4 dark:border-white/10 sm:px-6">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Education</h2>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              {currentStudent.education.map((item) => (
                <div key={item.id} className="flex gap-3.5 px-5 py-4 sm:px-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.institution}</h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.degree}</p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.period} · {item.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Certifications</h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {currentStudent.certifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-white/10"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{item.name}</p>
                    <p className="text-[10px] text-slate-400">{item.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Profile strength</h2>
              <span className="font-display text-lg font-bold text-brand-600 dark:text-brand-300">
                {profile.profileCompletion}%
              </span>
            </div>
            <ProgressBar value={profile.profileCompletion} className="mt-3" />
            <ul className="mt-4 space-y-2 text-[11px]">
              {[
                { label: 'Add a portfolio link', done: Boolean(profile.links.portfolio) },
                { label: 'Include two projects', done: projects.length >= 2 },
                { label: 'List at least six skills', done: skills.length >= 6 },
                { label: 'Add measurable experience', done: experience.length >= 2 },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <span
                    className={cn(
                      'grid h-4 w-4 place-items-center rounded-full',
                      item.done ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-slate-100 text-slate-300 dark:bg-white/10 dark:text-slate-500',
                    )}
                  >
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Skills</h2>
              <span className="text-[10px] text-slate-400">{skills.length} listed</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="group inline-flex items-center gap-1 rounded-lg bg-slate-100 py-1 pl-2.5 pr-1.5 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="rounded p-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-rose-500 dark:hover:bg-white/10"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                value={skillInput}
                onChange={(event) => setSkillInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    addSkill()
                  }
                }}
                placeholder="Add a skill"
                className="input py-2 text-xs"
                aria-label="Add a skill"
              />
              <button type="button" className="btn-secondary btn-sm shrink-0" onClick={addSkill}>
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Links</h2>
            <div className="mt-3 space-y-2">
              {[
                { label: 'GitHub', value: profile.links.github, icon: Code2 },
                { label: 'LinkedIn', value: profile.links.linkedin, icon: Link2 },
                { label: 'Portfolio', value: profile.links.portfolio, icon: Globe2 },
              ].map((link) => (
                <div
                  key={link.label}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2.5 text-xs dark:border-white/10"
                >
                  <link.icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">{link.label}</p>
                    <p className="truncate text-slate-600 dark:text-slate-300">{link.value || 'Not added yet'}</p>
                  </div>
                  {link.value && <ExternalLink className="h-3 w-3 text-slate-300" />}
                </div>
              ))}
            </div>
            <button type="button" className="btn-secondary btn-sm mt-3 w-full" onClick={openEdit}>
              <Pencil className="h-3.5 w-3.5" /> Edit links
            </button>
          </section>

          <section className="card relative overflow-hidden p-5">
            <Quote className="absolute -right-2 -top-2 h-16 w-16 text-brand-100 dark:text-brand-500/10" />
            <Sparkles className="h-5 w-5 text-brand-600 dark:text-brand-300" />
            <h2 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">Profile tip</h2>
            <p className="mt-1.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
              Recruiters spend under a minute on a first pass. Lead with your strongest project and one clear
              outcome.
            </p>
            <Link to="/student/jobs" className="btn-primary btn-sm mt-3 w-full">
              Find matching roles <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </div>
      </div>

      <DemoNotice className="mt-6">
        Profile edits are kept in this browser session only. A backend should persist these fields against the
        authenticated student record.
      </DemoNotice>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit profile"
        description="Update the information recruiters see on your candidate profile."
        size="lg"
        footer={
          <div className="flex justify-end gap-2.5">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setEditOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="profile-form" className="btn-primary btn-sm">
              Save changes
            </button>
          </div>
        }
      >
        <form id="profile-form" onSubmit={profileForm.handleSubmit(saveProfile)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Full name" htmlFor="profile-name" required error={profileForm.formState.errors.name?.message}>
              <input
                id="profile-name"
                className="input"
                {...profileForm.register('name', { required: 'Enter your name.' })}
              />
            </FormField>
            <FormField label="Location" htmlFor="profile-location" required error={profileForm.formState.errors.location?.message}>
              <input
                id="profile-location"
                className="input"
                {...profileForm.register('location', { required: 'Add your city.' })}
              />
            </FormField>
          </div>
          <FormField label="Headline" htmlFor="profile-headline" required error={profileForm.formState.errors.headline?.message}>
            <input
              id="profile-headline"
              className="input"
              placeholder="Final-year CS student · Frontend developer"
              {...profileForm.register('headline', {
                required: 'Add a short headline.',
                minLength: { value: 10, message: 'Make the headline a little more descriptive.' },
              })}
            />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Phone" htmlFor="profile-phone" optional>
              <input id="profile-phone" className="input" {...profileForm.register('phone')} />
            </FormField>
            <FormField label="Portfolio" htmlFor="profile-portfolio" optional>
              <input
                id="profile-portfolio"
                className="input"
                placeholder="yourname.dev"
                {...profileForm.register('portfolio')}
              />
            </FormField>
          </div>
          <FormField label="About you" htmlFor="profile-about" required error={profileForm.formState.errors.about?.message}>
            <textarea
              id="profile-about"
              rows={5}
              className="textarea"
              {...profileForm.register('about', {
                required: 'Write a short introduction.',
                minLength: { value: 60, message: 'Use at least 60 characters so the summary feels useful.' },
              })}
            />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="GitHub" htmlFor="profile-github" optional>
              <input id="profile-github" className="input" {...profileForm.register('github')} />
            </FormField>
            <FormField label="LinkedIn" htmlFor="profile-linkedin" optional>
              <input id="profile-linkedin" className="input" {...profileForm.register('linkedin')} />
            </FormField>
          </div>
        </form>
      </Modal>

      <Modal
        open={expModal.open}
        onClose={() => setExpModal({ open: false, item: null })}
        title={expModal.item ? 'Edit experience' : 'Add experience'}
        description="Use a short outcome-led description, not a list of duties."
        footer={
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setExpModal({ open: false, item: null })}
            >
              Cancel
            </button>
            <button type="submit" form="experience-form" className="btn-primary btn-sm">
              {expModal.item ? 'Save changes' : 'Add experience'}
            </button>
          </div>
        }
      >
        <form id="experience-form" onSubmit={expForm.handleSubmit(saveExperience)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Role" htmlFor="exp-role" required error={expForm.formState.errors.role?.message}>
              <input
                id="exp-role"
                className="input"
                {...expForm.register('role', { required: 'Add the role title.' })}
              />
            </FormField>
            <FormField label="Company or team" htmlFor="exp-company" required error={expForm.formState.errors.company?.message}>
              <input
                id="exp-company"
                className="input"
                {...expForm.register('company', { required: 'Add the company or team.' })}
              />
            </FormField>
          </div>
          <FormField label="Period" htmlFor="exp-period" required error={expForm.formState.errors.period?.message}>
            <input
              id="exp-period"
              className="input"
              placeholder="Jun 2026 – Aug 2026"
              {...expForm.register('period', { required: 'Add the dates you worked there.' })}
            />
          </FormField>
          <FormField label="Description" htmlFor="exp-description" required error={expForm.formState.errors.description?.message}>
            <textarea
              id="exp-description"
              rows={4}
              className="textarea"
              {...expForm.register('description', {
                required: 'Describe what you did and the impact.',
                minLength: { value: 30, message: 'Use at least 30 characters.' },
              })}
            />
          </FormField>
        </form>
      </Modal>

      <Modal
        open={projectModal.open}
        onClose={() => setProjectModal({ open: false, item: null })}
        title={projectModal.item ? 'Edit project' : 'Add project'}
        description="Show the problem, your approach and a concrete result."
        footer={
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setProjectModal({ open: false, item: null })}
            >
              Cancel
            </button>
            <button type="submit" form="project-form" className="btn-primary btn-sm">
              {projectModal.item ? 'Save changes' : 'Add project'}
            </button>
          </div>
        }
      >
        <form id="project-form" onSubmit={projectForm.handleSubmit(saveProject)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Project name" htmlFor="project-name" required error={projectForm.formState.errors.name?.message}>
              <input
                id="project-name"
                className="input"
                {...projectForm.register('name', { required: 'Add a project name.' })}
              />
            </FormField>
            <FormField label="Stack" htmlFor="project-stack" required error={projectForm.formState.errors.stack?.message}>
              <input
                id="project-stack"
                className="input"
                placeholder="React · Node.js · MongoDB"
                {...projectForm.register('stack', { required: 'List the main tools used.' })}
              />
            </FormField>
          </div>
          <FormField label="Description" htmlFor="project-description" required error={projectForm.formState.errors.description?.message}>
            <textarea
              id="project-description"
              rows={4}
              className="textarea"
              {...projectForm.register('description', {
                required: 'Describe the project.',
                minLength: { value: 30, message: 'Use at least 30 characters.' },
              })}
            />
          </FormField>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(expDelete)}
        onClose={() => setExpDelete(null)}
        onConfirm={confirmDelete}
        title="Remove this experience?"
        description={expDelete ? `${expDelete.role} at ${expDelete.company} will be removed from this demo profile.` : ''}
        confirmLabel="Remove"
      />

      <ConfirmDialog
        open={Boolean(projectDelete)}
        onClose={() => setProjectDelete(null)}
        onConfirm={confirmDelete}
        title="Remove this project?"
        description={projectDelete ? `${projectDelete.name} will be removed from this demo profile.` : ''}
        confirmLabel="Remove"
      />
    </div>
  )
}
