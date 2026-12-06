import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  BadgeCheck,
  Ban,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import Avatar from '../../components/common/Avatar'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { adminCompanies, users as demoUsers } from '../../mocks/admin'
import { formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const filters = [
  { value: 'All', label: 'All recruiters' },
  { value: 'Verified', label: 'Verified' },
  { value: 'Pending', label: 'Pending checks' },
  { value: 'Suspended', label: 'Suspended' },
]

const filterTones = {
  All: 'bg-slate-900 text-white dark:bg-white dark:text-night-900',
  Verified: 'bg-emerald-600 text-white',
  Pending: 'bg-amber-500 text-white',
  Suspended: 'bg-rose-600 text-white',
}

const documentChecks = [
  'Company registration certificate',
  'GST or tax registration',
  'Official domain email verified',
  'Hiring contact identity confirmed',
]

export default function AdminRecruitersPage() {
  const loading = useDemoLoading(380)
  const [recruiters, setRecruiters] = useState(() =>
    demoUsers
      .filter((user) => user.role === 'Recruiter')
      .map((user) => ({ ...user })),
  )
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [reviewTarget, setReviewTarget] = useState(null)
  const [suspendTarget, setSuspendTarget] = useState(null)

  const companyByName = useMemo(
    () => Object.fromEntries(adminCompanies.map((company) => [company.name, company])),
    [],
  )

  const counts = useMemo(
    () => ({
      All: recruiters.length,
      Verified: recruiters.filter((user) => user.verified).length,
      Pending: recruiters.filter((user) => !user.verified && user.status !== 'Suspended').length,
      Suspended: recruiters.filter((user) => user.status === 'Suspended').length,
    }),
    [recruiters],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return recruiters.filter((user) => {
      if (filter === 'Verified' && !user.verified) return false
      if (filter === 'Pending' && (user.verified || user.status === 'Suspended')) return false
      if (filter === 'Suspended' && user.status !== 'Suspended') return false
      if (!term) return true
      return [user.name, user.email, user.organization, user.location]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
  }, [filter, query, recruiters])

  const pendingQueue = recruiters
    .filter((user) => !user.verified && user.status !== 'Suspended')
    .slice(0, 3)

  function applyChange(id, changes) {
    setRecruiters((current) => current.map((user) => (user.id === id ? { ...user, ...changes } : user)))
  }

  function approveVerification(user) {
    applyChange(user.id, { verified: true, status: 'Active' })
    setReviewTarget(null)
    toast.success(`${user.organization} approved in this demo`)
  }

  function confirmSuspend() {
    if (!suspendTarget) return
    const restore = suspendTarget.status === 'Suspended'
    applyChange(suspendTarget.id, {
      status: restore ? 'Active' : 'Suspended',
      ...(restore ? {} : { verified: false }),
    })
    toast.success(restore ? `${suspendTarget.name} access restored` : `${suspendTarget.name} suspended in this demo`)
    setSuspendTarget(null)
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

  const reviewCompany = reviewTarget ? companyByName[reviewTarget.organization] : null

  return (
    <div>
      <PageHeader
        eyebrow="People & companies"
        title="Recruiter verification"
        description="Review employer accounts, confirm company documents and keep the hiring side of the marketplace trustworthy."
        actions={
          <Link to="/admin/companies" className="btn-secondary btn-sm">
            <Building2 className="h-3.5 w-3.5" /> Company directory
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total recruiters"
          value={recruiters.length}
          icon={Users}
          tone="brand"
          change="Demo directory"
          changeTone="neutral"
        />
        <StatCard
          label="Verified"
          value={counts.Verified}
          icon={BadgeCheck}
          tone="emerald"
          change={`${Math.round((counts.Verified / Math.max(1, recruiters.length)) * 100)}% coverage`}
          helper="this workspace"
        />
        <StatCard
          label="Pending checks"
          value={counts.Pending}
          icon={Clock3}
          tone="amber"
          change="Documents to review"
          changeTone="neutral"
          helper="needs action"
        />
        <StatCard
          label="Suspended"
          value={counts.Suspended}
          icon={ShieldAlert}
          tone="rose"
          change="Restricted hiring access"
          changeTone="negative"
        />
      </div>

      {pendingQueue.length > 0 && (
        <section className="mt-6 overflow-hidden rounded-2xl border border-amber-200/80 bg-amber-50/60 dark:border-amber-400/20 dark:bg-amber-400/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/70 px-5 py-3.5 dark:border-amber-400/20">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                <Clock3 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-amber-950 dark:text-amber-100">
                  Verification queue
                </h2>
                <p className="text-[10px] text-amber-700/80 dark:text-amber-300/70">
                  {counts.Pending} recruiter{counts.Pending === 1 ? '' : 's'} waiting for document review
                </p>
              </div>
            </div>
            <span className="badge bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
              {pendingQueue.length} shown
            </span>
          </div>
          <div className="grid gap-3 p-4 md:grid-cols-3">
            {pendingQueue.map((user) => {
              const company = companyByName[user.organization]
              return (
                <article
                  key={user.id}
                  className="rounded-xl border border-amber-200/70 bg-white p-4 dark:border-white/10 dark:bg-night-800"
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar name={user.name} color={user.avatarColor} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">{user.name}</p>
                      <p className="truncate text-[10px] text-slate-400">{user.organization}</p>
                    </div>
                  </div>
                  <p className="mt-3 flex items-center gap-1 text-[10px] text-slate-400">
                    <Clock3 className="h-3 w-3" /> Joined {formatDate(user.joinedAt)}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                    <Briefcase className="h-3 w-3" /> {company ? `${company.jobs} listings` : `${user.jobs} listings`}
                  </p>
                  <button type="button" className="btn-primary btn-sm mt-3 w-full" onClick={() => setReviewTarget(user)}>
                    Review documents
                  </button>
                </article>
              )
            })}
          </div>
        </section>
      )}

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter recruiters">
        {filters.map((tab) => {
          const active = filter === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.value)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition',
                active
                  ? filterTones[tab.value]
                  : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:text-white',
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                  active ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                )}
              >
                {counts[tab.value]}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search recruiters by name, company, email or city…"
            className="input pl-10"
            aria-label="Search recruiters"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="self-center text-[11px] text-slate-400">
          {filtered.length} of {recruiters.length} recruiters
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={UserCheck}
          title="No recruiters match this view"
          description="Try a different filter or search term. Verification records will appear here once the backend directory is connected."
          action={
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => {
                setFilter('All')
                setQuery('')
              }}
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card dark:border-white/10 dark:bg-night-800">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[980px]">
              <thead>
                <tr>
                  <th>Recruiter</th>
                  <th>Company</th>
                  <th>Listings</th>
                  <th>Verification</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => {
                  const company = companyByName[user.organization]
                  return (
                    <tr key={user.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar name={user.name} color={user.avatarColor} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900 dark:text-white">{user.name}</p>
                            <p className="truncate text-[10px] text-slate-400">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{user.organization}</p>
                        <p className="mt-0.5 flex items-center gap-0.5 text-[10px] text-slate-400">
                          <MapPin className="h-2.5 w-2.5" /> {company?.location || user.location}
                        </p>
                      </td>
                      <td>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {company?.jobs ?? user.jobs}
                        </p>
                        <p className="text-[10px] text-slate-400">{company?.industry || 'Hiring team'}</p>
                      </td>
                      <td>
                        {user.verified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <BadgeCheck className="h-3.5 w-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
                            <Clock3 className="h-3.5 w-3.5" /> Pending
                          </span>
                        )}
                      </td>
                      <td>
                        <StatusBadge status={user.status} />
                      </td>
                      <td className="text-xs text-slate-500 dark:text-slate-400">{formatDate(user.joinedAt)}</td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => setReviewTarget(user)}
                          >
                            <FileText className="h-3.5 w-3.5" /> Review
                          </button>
                          <button
                            type="button"
                            className={cn(
                              'icon-btn h-8 w-8',
                              user.status === 'Suspended'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-slate-400 hover:text-rose-600 dark:hover:text-rose-400',
                            )}
                            onClick={() => setSuspendTarget(user)}
                            title={user.status === 'Suspended' ? 'Restore access' : 'Suspend recruiter'}
                            aria-label={user.status === 'Suspended' ? `Restore ${user.name}` : `Suspend ${user.name}`}
                          >
                            {user.status === 'Suspended' ? <RotateCcw className="h-3.5 w-3.5" /> : <Ban className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400 dark:border-white/10">
            Company details come from the same demonstration directory shown in the public company pages.
          </div>
        </div>
      )}

      <DemoNotice className="mt-6">
        Verification decisions are local to this session. Production should store document references, reviewer
        identity, timestamps and rejection reasons through audited admin endpoints.
      </DemoNotice>

      <Modal
        open={Boolean(reviewTarget)}
        onClose={() => setReviewTarget(null)}
        title="Recruiter verification"
        description={reviewTarget ? `Review ${reviewTarget.name} and ${reviewTarget.organization}.` : ''}
        size="lg"
        footer={
          reviewTarget ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className="btn-ghost btn-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                onClick={() => {
                  setSuspendTarget(reviewTarget)
                  setReviewTarget(null)
                }}
              >
                <Ban className="h-3.5 w-3.5" /> Suspend account
              </button>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setReviewTarget(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className={cn('btn-sm', reviewTarget.verified ? 'btn-secondary' : 'btn-primary')}
                  onClick={() => {
                    if (reviewTarget.verified) {
                      applyChange(reviewTarget.id, { verified: false })
                      toast(`${reviewTarget.name} marked as unverified`)
                      setReviewTarget(null)
                      return
                    }
                    approveVerification(reviewTarget)
                  }}
                >
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {reviewTarget.verified ? 'Remove verification' : 'Approve verification'}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        {reviewTarget && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name={reviewTarget.name} color={reviewTarget.avatarColor} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{reviewTarget.name}</h3>
                  <StatusBadge status={reviewTarget.status} />
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Mail className="h-3 w-3" /> {reviewTarget.email}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-400">
                  <Building2 className="h-3 w-3" /> {reviewTarget.organization} · {reviewCompany?.industry || 'Hiring team'}
                </p>
              </div>
              {reviewTarget.verified ? (
                <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                </span>
              ) : (
                <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> Awaiting review
                </span>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Company profile', value: reviewCompany?.website || reviewTarget.organization, icon: ExternalLink },
                { label: 'Location', value: reviewCompany?.location || reviewTarget.location, icon: MapPin },
                { label: 'Company size', value: reviewCompany?.size || 'Not provided', icon: Users },
                { label: 'Open listings', value: `${reviewCompany?.jobs ?? reviewTarget.jobs} roles`, icon: Briefcase },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 px-4 py-3 dark:border-white/10">
                  <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    <item.icon className="h-3 w-3" /> {item.label}
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Verification checklist</h4>
              <div className="mt-2 space-y-1.5">
                {documentChecks.map((check, index) => {
                  const complete = reviewTarget.verified || index < 2
                  return (
                    <div
                      key={check}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 dark:border-white/10"
                    >
                      <span className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <FileText className="h-3.5 w-3.5 text-slate-400" /> {check}
                      </span>
                      {complete ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <Check className="h-3.5 w-3.5" /> On file
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400">Awaiting upload</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 px-4 py-3 text-[11px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
              Document previews are placeholders in this frontend demonstration. The backend should serve signed
              document URLs and keep reviewer actions in an audit log.
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(suspendTarget)}
        onClose={() => setSuspendTarget(null)}
        onConfirm={confirmSuspend}
        title={suspendTarget?.status === 'Suspended' ? 'Restore this recruiter?' : 'Suspend this recruiter?'}
        description={
          suspendTarget
            ? suspendTarget.status === 'Suspended'
              ? `${suspendTarget.name} will regain access to the demo recruiter workspace. Verified status is not restored automatically.`
              : `${suspendTarget.name} from ${suspendTarget.organization} will lose demo hiring access and verification will be revoked.`
            : ''
        }
        confirmLabel={suspendTarget?.status === 'Suspended' ? 'Restore access' : 'Suspend recruiter'}
        variant={suspendTarget?.status === 'Suspended' ? 'primary' : 'danger'}
      />
    </div>
  )
}
