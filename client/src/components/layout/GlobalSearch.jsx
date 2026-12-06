import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Building2, Briefcase, Search, UserRound, Users } from 'lucide-react'
import Modal from '../common/Modal'
import EmptyState from '../common/EmptyState'
import { jobs } from '../../mocks/jobs'
import { companies } from '../../mocks/companies'
import { candidates } from '../../mocks/recruiter'
import { users } from '../../mocks/admin'
import { navigation } from '../../utils/navigation'

const suggestions = ['React', 'Design', 'Remote', 'Internship', 'Data']

export default function GlobalSearch({ role, open, onClose }) {
  const [query, setQuery] = useState('')

  const quickLinks = useMemo(
    () => navigation[role].flatMap((section) => section.items).slice(0, 6),
    [role],
  )

  const groups = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []

    const paths = {
      student: (job) => `/student/jobs/${job.id}`,
      recruiter: () => '/recruiter/jobs',
      admin: () => '/admin/jobs',
    }

    const jobResults = jobs
      .filter((job) =>
        [job.title, job.company.name, job.location, ...job.skills]
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 5)
      .map((job) => ({
        id: `job-${job.id}`,
        title: job.title,
        subtitle: `${job.company.name} · ${job.location}`,
        path: paths[role](job),
        icon: Briefcase,
        color: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300',
      }))

    const companyResults = companies
      .filter((company) =>
        [company.name, company.industry, company.location].join(' ').toLowerCase().includes(term),
      )
      .slice(0, 4)
      .map((company) => ({
        id: `company-${company.id}`,
        title: company.name,
        subtitle: `${company.industry} · ${company.openRoles} open roles`,
        path:
          role === 'recruiter'
            ? '/recruiter/company'
            : role === 'admin'
              ? `/admin/companies?q=${encodeURIComponent(company.name)}`
              : `/jobs?company=${encodeURIComponent(company.name)}`,
        icon: Building2,
        color: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300',
      }))

    const people =
      role === 'recruiter'
        ? candidates
            .filter((candidate) =>
              [candidate.name, candidate.email, candidate.jobTitle, ...candidate.skills]
                .join(' ')
                .toLowerCase()
                .includes(term),
            )
            .slice(0, 5)
            .map((candidate) => ({
              id: `candidate-${candidate.id}`,
              title: candidate.name,
              subtitle: `${candidate.jobTitle} · ${candidate.status}`,
              path: `/recruiter/applicants/${candidate.id}`,
              icon: UserRound,
              color: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300',
            }))
        : role === 'admin'
          ? users
              .filter((user) =>
                [user.name, user.email, user.organization, user.role]
                  .join(' ')
                  .toLowerCase()
                  .includes(term),
              )
              .slice(0, 5)
              .map((user) => ({
                id: `user-${user.id}`,
                title: user.name,
                subtitle: `${user.role} · ${user.organization}`,
                path: `/admin/users?q=${encodeURIComponent(user.name)}`,
                icon: Users,
                color: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300',
              }))
          : []

    return [
      { label: 'Jobs', items: jobResults },
      { label: 'Companies', items: companyResults },
      { label: role === 'recruiter' ? 'Candidates' : 'People', items: people },
    ].filter((group) => group.items.length > 0)
  }, [query, role])

  const hasResults = groups.length > 0

  function handleClose() {
    setQuery('')
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Search CareerBridge" size="lg" bodyClassName="pt-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by role, skill, company or person…"
          className="input h-12 pl-10 text-sm"
          aria-label="Global search"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[9px] text-slate-400 sm:block dark:border-white/10 dark:bg-white/5">
          ESC
        </kbd>
      </div>

      {!query.trim() ? (
        <div className="mt-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Quick links</p>
          <div className="grid gap-1 sm:grid-cols-2">
            {quickLinks.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={handleClose}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                >
                  <Icon className="h-4 w-4 text-slate-400" />
                  <span className="flex-1 truncate">{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
                </Link>
              )
            })}
          </div>
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/10">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Try searching</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setQuery(suggestion)}
                  className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-brand-500/10 dark:hover:text-brand-300"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : hasResults ? (
        <div className="mt-4 max-h-[55vh] space-y-4 overflow-y-auto pr-1">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-1.5 px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((result) => {
                  const Icon = result.icon
                  return (
                    <Link
                      key={result.id}
                      to={result.path}
                      onClick={handleClose}
                      className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition hover:bg-slate-50 dark:hover:bg-white/5"
                    >
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${result.color}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                          {result.title}
                        </span>
                        <span className="block truncate text-[10px] text-slate-400">{result.subtitle}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          compact
          icon={Search}
          title="No matching results"
          description={`Nothing matched “${query}”. Try a role title, skill or company name.`}
        />
      )}
    </Modal>
  )
}
