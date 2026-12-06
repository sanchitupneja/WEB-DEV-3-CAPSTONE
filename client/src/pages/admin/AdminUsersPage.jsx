import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  BadgeCheck,
  Ban,
  Briefcase,
  Building2,
  ClipboardList,
  Download,
  Eye,
  Mail,
  MapPin,
  RotateCcw,
  Search,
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
import Pagination from '../../components/common/Pagination'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { users as demoUsers } from '../../mocks/admin'
import { formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 8

const roleTabs = [
  { value: 'All', label: 'All users' },
  { value: 'Student', label: 'Students' },
  { value: 'Recruiter', label: 'Recruiters' },
]

const statusTabs = ['All', 'Active', 'Pending', 'Suspended']

export default function AdminUsersPage() {
  const loading = useDemoLoading(380)
  const [searchParams, setSearchParams] = useSearchParams()
  const [people, setPeople] = useState(() => demoUsers.map((user) => ({ ...user })))
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [detailUser, setDetailUser] = useState(null)
  const [suspendTarget, setSuspendTarget] = useState(null)

  useEffect(() => {
    const next = searchParams.get('q') || ''
    setQuery(next)
    setPage(1)
  }, [searchParams])

  const counts = useMemo(
    () => ({
      All: people.length,
      Student: people.filter((user) => user.role === 'Student').length,
      Recruiter: people.filter((user) => user.role === 'Recruiter').length,
    }),
    [people],
  )

  const statusCounts = useMemo(
    () =>
      statusTabs.reduce((acc, status) => {
        acc[status] = status === 'All' ? people.length : people.filter((user) => user.status === status).length
        return acc
      }, {}),
    [people],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const results = people.filter((user) => {
      if (roleFilter !== 'All' && user.role !== roleFilter) return false
      if (statusFilter !== 'All' && user.status !== statusFilter) return false
      if (!term) return true
      return [user.name, user.email, user.organization, user.location, user.role]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })

    return [...results].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'status') return a.status.localeCompare(b.status)
      return new Date(b.joinedAt) - new Date(a.joinedAt)
    })
  }, [people, query, roleFilter, statusFilter, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function updateQuery(value) {
    setQuery(value)
    setPage(1)
    if (searchParams.get('q')) {
      const next = new URLSearchParams(searchParams)
      if (value) next.set('q', value)
      else next.delete('q')
      setSearchParams(next, { replace: true })
    }
  }

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function applyChange(id, changes) {
    setPeople((current) => current.map((user) => (user.id === id ? { ...user, ...changes } : user)))
    setDetailUser((current) => (current?.id === id ? { ...current, ...changes } : current))
  }

  function toggleVerification(user) {
    applyChange(user.id, { verified: !user.verified })
    toast.success(`${user.name} marked as ${user.verified ? 'unverified' : 'verified'}`)
  }

  function confirmSuspend() {
    if (!suspendTarget) return
    const nextStatus = suspendTarget.status === 'Suspended' ? 'Active' : 'Suspended'
    applyChange(suspendTarget.id, { status: nextStatus })
    toast.success(
      nextStatus === 'Suspended'
        ? `${suspendTarget.name} suspended in this demo`
        : `${suspendTarget.name} access restored`,
    )
    setSuspendTarget(null)
  }

  function exportCsv() {
    const rows = [
      ['Name', 'Email', 'Role', 'Organisation', 'Status', 'Verified', 'Joined'],
      ...filtered.map((user) => [
        user.name,
        user.email,
        user.role,
        user.organization,
        user.status,
        user.verified ? 'Yes' : 'No',
        user.joinedAt,
      ]),
    ]
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'careerbridge-users-demo.csv'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Demo user export prepared')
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

  const hasFilters = query || roleFilter !== 'All' || statusFilter !== 'All'

  return (
    <div>
      <PageHeader
        eyebrow="People & companies"
        title="User management"
        description="Search every account, review verification status and take account-level action across students, recruiters and administrators."
        actions={
          <button type="button" className="btn-secondary btn-sm" onClick={exportCsv} disabled={filtered.length === 0}>
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total accounts"
          value={people.length}
          icon={Users}
          tone="brand"
          change="Sample records"
          changeTone="neutral"
          helper="this workspace"
        />
        <StatCard
          label="Students"
          value={counts.Student}
          icon={UserCheck}
          tone="blue"
          change={`${people.filter((user) => user.role === 'Student' && !user.verified).length} unverified`}
          changeTone="neutral"
        />
        <StatCard
          label="Recruiters"
          value={counts.Recruiter}
          icon={Briefcase}
          tone="violet"
          change={`${people.filter((user) => user.role === 'Recruiter' && !user.verified).length} pending checks`}
          changeTone="neutral"
        />
        <StatCard
          label="Suspended"
          value={statusCounts.Suspended}
          icon={Ban}
          tone="rose"
          change="Restricted access"
          changeTone="negative"
          helper="demo state"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter users by role">
        {roleTabs.map((tab) => {
          const active = roleFilter === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => updateFilter(setRoleFilter, tab.value)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition',
                active
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-night-900'
                  : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:text-white',
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                  active ? 'bg-white/20 dark:bg-night-900/10' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                )}
              >
                {counts[tab.value]}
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
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search by name, email, organisation or location…"
            className="input pl-10"
            aria-label="Search users"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <select
            value={statusFilter}
            onChange={(event) => updateFilter(setStatusFilter, event.target.value)}
            className="select sm:w-40"
            aria-label="Filter by account status"
          >
            {statusTabs.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All statuses' : status}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) => updateFilter(setSort, event.target.value)}
            className="select sm:w-44"
            aria-label="Sort users"
          >
            <option value="recent">Newest first</option>
            <option value="name">Name A–Z</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>

      {paged.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={Users}
          title={hasFilters ? 'No accounts match these filters' : 'No accounts found'}
          description={
            hasFilters
              ? 'Try a different search term, role or account status to find the person you need.'
              : 'Accounts will appear here once the backend user directory is connected.'
          }
          action={
            hasFilters ? (
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => {
                  updateQuery('')
                  setRoleFilter('All')
                  setStatusFilter('All')
                  setPage(1)
                }}
              >
                Clear filters
              </button>
            ) : null
          }
        />
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card dark:border-white/10 dark:bg-night-800">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[1040px]">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Organisation</th>
                  <th>Activity</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Verified</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((user) => (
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
                      <span
                        className={cn(
                          'badge',
                          user.role === 'Recruiter'
                            ? 'bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300'
                            : 'bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300',
                        )}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200">{user.organization}</p>
                      <p className="mt-0.5 flex items-center gap-0.5 text-[10px] text-slate-400">
                        <MapPin className="h-2.5 w-2.5" /> {user.location}
                      </p>
                    </td>
                    <td>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        {user.role === 'Recruiter' ? `${user.jobs} jobs` : `${user.applications} applications`}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-400">{user.lastActive}</p>
                    </td>
                    <td className="text-xs text-slate-500 dark:text-slate-400">{formatDate(user.joinedAt)}</td>
                    <td>
                      <StatusBadge status={user.status} />
                    </td>
                    <td>
                      {user.verified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <BadgeCheck className="h-3.5 w-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <ShieldCheck className="h-3.5 w-3.5" /> Unverified
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => setDetailUser(user)}
                          title="View account"
                          aria-label={`View ${user.name}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="icon-btn h-8 w-8"
                          onClick={() => toggleVerification(user)}
                          title={user.verified ? 'Remove verification' : 'Verify account'}
                          aria-label={user.verified ? `Remove verification for ${user.name}` : `Verify ${user.name}`}
                        >
                          <BadgeCheck className="h-3.5 w-3.5" />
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
                          title={user.status === 'Suspended' ? 'Restore access' : 'Suspend account'}
                          aria-label={user.status === 'Suspended' ? `Restore ${user.name}` : `Suspend ${user.name}`}
                        >
                          {user.status === 'Suspended' ? <RotateCcw className="h-3.5 w-3.5" /> : <Ban className="h-3.5 w-3.5" />}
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
              Showing {paged.length} of {filtered.length} matching accounts
            </p>
            <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      )}

      <DemoNotice className="mt-6">
        Account actions are local to this browser session. A production backend must enforce role-based access,
        audit logging and a real suspension policy.
      </DemoNotice>

      <Modal
        open={Boolean(detailUser)}
        onClose={() => setDetailUser(null)}
        title="Account details"
        description={detailUser ? `Review ${detailUser.name}'s demonstration account.` : ''}
        size="lg"
        footer={
          detailUser ? (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className={cn(
                  'btn-sm',
                  detailUser.status === 'Suspended' ? 'btn-secondary text-emerald-600 dark:text-emerald-400' : 'btn-ghost text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10',
                )}
                onClick={() => {
                  setSuspendTarget(detailUser)
                  setDetailUser(null)
                }}
              >
                {detailUser.status === 'Suspended' ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" /> Restore access
                  </>
                ) : (
                  <>
                    <Ban className="h-3.5 w-3.5" /> Suspend account
                  </>
                )}
              </button>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setDetailUser(null)}>
                  Close
                </button>
                <button type="button" className="btn-primary btn-sm" onClick={() => toggleVerification(detailUser)}>
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {detailUser.verified ? 'Remove verification' : 'Verify account'}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        {detailUser && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name={detailUser.name} color={detailUser.avatarColor} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{detailUser.name}</h3>
                  <StatusBadge status={detailUser.status} />
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Mail className="h-3 w-3" /> {detailUser.email}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-400">
                  <Building2 className="h-3 w-3" /> {detailUser.organization} · {detailUser.location}
                </p>
              </div>
              {detailUser.verified ? (
                <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified
                </span>
              ) : (
                <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> Unverified
                </span>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Account role', value: detailUser.role, icon: UserCheck },
                { label: 'Joined', value: formatDate(detailUser.joinedAt), icon: ClipboardList },
                { label: 'Last active', value: detailUser.lastActive, icon: Eye },
                {
                  label: detailUser.role === 'Recruiter' ? 'Published jobs' : 'Applications',
                  value: detailUser.role === 'Recruiter' ? detailUser.jobs : detailUser.applications,
                  icon: Briefcase,
                },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-200 px-4 py-3 dark:border-white/10">
                  <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    <item.icon className="h-3 w-3" /> {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-white/[0.03]">
              <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" /> Moderation notes
              </h4>
              <p className="mt-1.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
                {detailUser.status === 'Suspended'
                  ? 'This account is suspended in the demo. Access to dashboards and applications is simulated as restricted.'
                  : detailUser.verified
                    ? 'Identity and organisation details have been marked as verified for this demonstration.'
                    : 'Verification is still pending. Confirm the email domain and organisation details before approving.'}
              </p>
              <p className="mt-2 text-[10px] text-slate-400">
                Account ID: {detailUser.id} · Data source: mock administrator directory
              </p>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(suspendTarget)}
        onClose={() => setSuspendTarget(null)}
        onConfirm={confirmSuspend}
        title={suspendTarget?.status === 'Suspended' ? 'Restore this account?' : 'Suspend this account?'}
        description={
          suspendTarget
            ? suspendTarget.status === 'Suspended'
              ? `${suspendTarget.name} will regain access to the demonstration workspace. No backend session exists yet.`
              : `${suspendTarget.name} will be marked as suspended in this demo. Their listings and applications stay visible for review.`
            : ''
        }
        confirmLabel={suspendTarget?.status === 'Suspended' ? 'Restore access' : 'Suspend account'}
        variant={suspendTarget?.status === 'Suspended' ? 'primary' : 'danger'}
      />
    </div>
  )
}
