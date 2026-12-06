import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  Archive,
  Briefcase,
  Clock3,
  Copy,
  Eye,
  MapPin,
  Pause,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  Users,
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
import FormField from '../../components/forms/FormField'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { recruiterJobs } from '../../mocks/recruiter'
import { JOB_TYPES, WORK_MODES } from '../../utils/constants'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 5

const statusTabs = ['All', 'Active', 'Draft', 'Paused', 'Closed']

const statusTones = {
  Active: 'bg-emerald-600 text-white',
  Draft: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Paused: 'bg-amber-500 text-white',
  Closed: 'bg-slate-500 text-white',
}

export default function ManageJobsPage() {
  const loading = useDemoLoading(380)
  const [jobs, setJobs] = useState(() => recruiterJobs.map((job) => ({ ...job })))
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [editTarget, setEditTarget] = useState(null)
  const [closeTarget, setCloseTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const editForm = useForm()
  const counts = useMemo(
    () => ({
      All: jobs.length,
      Active: jobs.filter((job) => job.status === 'Active').length,
      Draft: jobs.filter((job) => job.status === 'Draft').length,
      Paused: jobs.filter((job) => job.status === 'Paused').length,
      Closed: jobs.filter((job) => job.status === 'Closed').length,
    }),
    [jobs],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = jobs.filter((job) => {
      if (statusFilter !== 'All' && job.status !== statusFilter) return false
      if (typeFilter !== 'All' && job.type !== typeFilter) return false
      if (!term) return true
      return [job.title, job.location, job.workMode, job.type].join(' ').toLowerCase().includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'applicants') return b.applicants - a.applicants
      if (sort === 'deadline') return new Date(a.deadline) - new Date(b.deadline)
      if (sort === 'title') return a.title.localeCompare(b.title)
      return new Date(b.postedAt) - new Date(a.postedAt)
    })
  }, [jobs, query, sort, statusFilter, typeFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0)
  const totalViews = jobs.reduce((sum, job) => sum + job.views, 0)

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function applyChange(id, changes) {
    setJobs((current) => current.map((job) => (job.id === id ? { ...job, ...changes } : job)))
  }

  function openEdit(job) {
    editForm.reset({
      title: job.title,
      type: job.type,
      workMode: job.workMode,
      location: job.location,
      openings: String(job.openings),
      deadline: job.deadline,
      salaryLabel: job.salaryLabel,
      status: job.status,
    })
    setEditTarget(job)
  }

  function saveEdit(values) {
    if (!editTarget) return
    applyChange(editTarget.id, {
      title: values.title.trim(),
      type: values.type,
      workMode: values.workMode,
      location: values.location.trim(),
      openings: Number(values.openings),
      deadline: values.deadline,
      salaryLabel: values.salaryLabel.trim(),
      status: values.status,
    })
    setEditTarget(null)
    toast.success('Listing updated in this demo')
  }

  function duplicate(job) {
    const copy = {
      ...job,
      id: `${job.id}-copy-${Date.now()}`,
      publicJobId: null,
      title: `${job.title} (copy)`,
      status: 'Draft',
      applicants: 0,
      shortlisted: 0,
      interviews: 0,
      views: 0,
      postedAt: new Date().toISOString().slice(0, 10),
    }
    setJobs((current) => [copy, ...current])
    setStatusFilter('All')
    setPage(1)
    toast.success('Duplicated as a draft')
  }

  function togglePause(job) {
    if (job.status === 'Active') {
      applyChange(job.id, { status: 'Paused' })
      toast.success(`${job.title} paused`)
      return
    }
    if (job.status === 'Paused' || job.status === 'Draft') {
      applyChange(job.id, { status: 'Active' })
      toast.success(`${job.title} is now active`)
      return
    }
    toast.error('Closed roles cannot be reactivated — duplicate it as a new draft')
  }

  function confirmClose() {
    if (!closeTarget) return
    applyChange(closeTarget.id, { status: 'Closed' })
    toast.success(`${closeTarget.title} closed and removed from public search`)
    setCloseTarget(null)
  }

  function confirmDelete() {
    if (!deleteTarget) return
    setJobs((current) => current.filter((job) => job.id !== deleteTarget.id))
    toast.success('Listing deleted from this demo')
    setDeleteTarget(null)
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
        eyebrow="Hiring"
        title="Manage jobs"
        description="Track every role from draft to close. Update details, pause applications or duplicate a listing for a new intake."
        actions={
          <>
            <Link to="/recruiter/applicants" className="btn-secondary btn-sm">
              <Users className="h-3.5 w-3.5" /> Review applicants
            </Link>
            <Link to="/recruiter/post-job" className="btn-primary btn-sm">
              <Plus className="h-3.5 w-3.5" /> Post a job
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total roles"
          value={recruiterJobs.length}
          icon={Briefcase}
          tone="brand"
          change={`${counts.Active} active`}
          changeTone="neutral"
        />
        <StatCard
          label="Total applicants"
          value={number(totalApplicants)}
          icon={Users}
          tone="blue"
          change="+18 this week"
          helper="demo pipeline"
        />
        <StatCard
          label="Listing views"
          value={number(totalViews)}
          icon={Eye}
          tone="violet"
          change="+9.4%"
          helper="sample data"
        />
        <StatCard
          label="Drafts & paused"
          value={counts.Draft + counts.Paused}
          icon={Clock3}
          tone="amber"
          change="Needs attention"
          changeTone="neutral"
          helper="not public"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter jobs by status">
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
                  ? statusTones[tab] || 'bg-slate-900 text-white dark:bg-white dark:text-night-900'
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
            onChange={(event) => updateFilter(setQuery, event.target.value)}
            placeholder="Search roles by title, location or work mode…"
            className="input pl-10"
            aria-label="Search jobs"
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
            value={typeFilter}
            onChange={(event) => updateFilter(setTypeFilter, event.target.value)}
            className="select sm:w-40"
            aria-label="Filter by opportunity type"
          >
            <option value="All">All types</option>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => updateFilter(setSort, event.target.value)}
            className="select sm:w-44"
            aria-label="Sort jobs"
          >
            <option value="recent">Most recent</option>
            <option value="applicants">Most applicants</option>
            <option value="deadline">Closing soon</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={Briefcase}
          title={query || statusFilter !== 'All' || typeFilter !== 'All' ? 'No roles match these filters' : 'No roles yet'}
          description={
            query || statusFilter !== 'All' || typeFilter !== 'All'
              ? 'Try a different status, type or search term to find the listing you need.'
              : 'Publish your first role to start collecting applications in this demo workspace.'
          }
          action={
            <Link to="/recruiter/post-job" className="btn-primary btn-sm">
              <Plus className="h-3.5 w-3.5" /> Post a job
            </Link>
          }
        />
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card dark:border-white/10 dark:bg-night-800">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[900px]">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Pipeline</th>
                  <th>Deadline</th>
                  <th>Posted</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                          {job.title}
                          {job.type === 'Internship' && (
                            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                              Intern
                            </span>
                          )}
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-400">
                          <span>{job.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.workMode}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5">
                            <MapPin className="h-2.5 w-2.5" /> {job.location}
                          </span>
                        </p>
                        <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                          {job.salaryLabel} · {job.openings} opening{job.openings === 1 ? '' : 's'}
                        </p>
                      </div>
                    </td>
                    <td>
                      <StatusBadge status={job.status} />
                    </td>
                    <td>
                      <div className="flex items-center gap-4 text-center">
                        <div>
                          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{job.applicants}</p>
                          <p className="text-[9px] uppercase tracking-wide text-slate-400">Applied</p>
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{job.shortlisted}</p>
                          <p className="text-[9px] uppercase tracking-wide text-slate-400">Shortlist</p>
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{job.interviews}</p>
                          <p className="text-[9px] uppercase tracking-wide text-slate-400">Interview</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{formatDate(job.deadline)}</p>
                      <p className="mt-0.5 text-[10px] text-slate-400">{job.views} views</p>
                    </td>
                    <td className="text-xs text-slate-500 dark:text-slate-400">{formatDate(job.postedAt)}</td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to="/recruiter/applicants"
                          className="icon-btn h-8 w-8"
                          title="View applicants"
                          aria-label={`View applicants for ${job.title}`}
                        >
                          <Users className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => openEdit(job)}
                          title="Edit listing"
                          aria-label={`Edit ${job.title}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => duplicate(job)}
                          title="Duplicate as draft"
                          aria-label={`Duplicate ${job.title}`}
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => togglePause(job)}
                          title={job.status === 'Active' ? 'Pause applications' : 'Activate listing'}
                          aria-label={job.status === 'Active' ? `Pause ${job.title}` : `Activate ${job.title}`}
                        >
                          {job.status === 'Active' ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => setCloseTarget(job)}
                          disabled={job.status === 'Closed'}
                          title="Close listing"
                          aria-label={`Close ${job.title}`}
                        >
                          <Archive className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                          onClick={() => setDeleteTarget(job)}
                          title="Delete listing"
                          aria-label={`Delete ${job.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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
              Showing {paged.length} of {filtered.length} matching roles
            </p>
            <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      )}

      <DemoNotice className="mt-6">
        Status changes and edits are local to this browser session. The backend should enforce job ownership,
        application cut-offs and moderation rules.
      </DemoNotice>

      <Modal
        open={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        title="Edit listing"
        description={editTarget ? `Update the details for ${editTarget.title}.` : ''}
        size="lg"
        footer={
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
              onClick={() => {
                setDeleteTarget(editTarget)
                setEditTarget(null)
              }}
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete listing
            </button>
            <div className="flex justify-end gap-2.5">
              <button type="button" className="btn-secondary btn-sm" onClick={() => setEditTarget(null)}>
                Cancel
              </button>
              <button type="submit" form="edit-job-form" className="btn-primary btn-sm">
                Save changes
              </button>
            </div>
          </div>
        }
      >
        <form
          id="edit-job-form"
          onSubmit={editForm.handleSubmit(saveEdit)}
          className="space-y-4"
          noValidate
        >
          <FormField
            label="Role title"
            htmlFor="edit-job-title"
            required
            error={editForm.formState.errors.title?.message}
          >
            <input
              id="edit-job-title"
              className="input"
              {...editForm.register('title', { required: 'Add a role title.' })}
            />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Opportunity type" htmlFor="edit-job-type" required>
              <select id="edit-job-type" className="select" {...editForm.register('type')}>
                {JOB_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Work mode" htmlFor="edit-job-mode" required>
              <select id="edit-job-mode" className="select" {...editForm.register('workMode')}>
                {WORK_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField
              label="Location"
              htmlFor="edit-job-location"
              required
              error={editForm.formState.errors.location?.message}
            >
              <input
                id="edit-job-location"
                className="input"
                {...editForm.register('location', { required: 'Add a location.' })}
              />
            </FormField>
            <FormField
              label="Openings"
              htmlFor="edit-job-openings"
              required
              error={editForm.formState.errors.openings?.message}
            >
              <input
                id="edit-job-openings"
                type="number"
                min="1"
                className="input"
                {...editForm.register('openings', {
                  required: 'Add the number of openings.',
                  min: { value: 1, message: 'Use at least one opening.' },
                })}
              />
            </FormField>
            <FormField
              label="Deadline"
              htmlFor="edit-job-deadline"
              required
              error={editForm.formState.errors.deadline?.message}
            >
              <input
                id="edit-job-deadline"
                type="date"
                className="input"
                {...editForm.register('deadline', { required: 'Choose a deadline.' })}
              />
            </FormField>
            <FormField
              label="Status"
              htmlFor="edit-job-status"
              required
              hint="Closing a role removes it from public search."
            >
              <select id="edit-job-status" className="select" {...editForm.register('status')}>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Draft">Draft</option>
                <option value="Closed">Closed</option>
              </select>
            </FormField>
          </div>
          <FormField
            label="Compensation"
            htmlFor="edit-job-salary"
            required
            error={editForm.formState.errors.salaryLabel?.message}
          >
            <input
              id="edit-job-salary"
              className="input"
              {...editForm.register('salaryLabel', { required: 'Add a compensation range.' })}
            />
          </FormField>
          <div className="rounded-xl bg-slate-50 px-3.5 py-3 text-[11px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
            Editing this demo does not update the public job mock. Wire this form to the job update endpoint to keep
            both views in sync.
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(closeTarget)}
        onClose={() => setCloseTarget(null)}
        onConfirm={confirmClose}
        title="Close this listing?"
        description={
          closeTarget
            ? `${closeTarget.title} will stop accepting applications and disappear from public search. Existing applicants keep their history.`
            : ''
        }
        confirmLabel="Close listing"
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Delete this listing?"
        description={
          deleteTarget
            ? `${deleteTarget.title} will be removed from this demo workspace. Applications already collected are fictional sample records.`
            : ''
        }
        confirmLabel="Delete listing"
      />
    </div>
  )
}
