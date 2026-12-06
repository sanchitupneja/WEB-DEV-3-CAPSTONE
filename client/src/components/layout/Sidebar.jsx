import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Briefcase, ChevronRight, Flag, ShieldCheck, X } from 'lucide-react'
import Logo from '../common/Logo'
import ProgressBar from '../common/ProgressBar'
import { navigation, workspaceMeta } from '../../utils/navigation'
import { cn } from '../../utils/cn'

const roleTones = {
  student: 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300',
  recruiter: 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  admin: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
}

export default function Sidebar({ role, open, onClose }) {
  const meta = workspaceMeta[role]
  const sections = navigation[role]
  const RoleIcon = meta.icon

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
          aria-label="Close sidebar"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-slate-200/80 bg-white transition-transform duration-300 dark:border-white/10 dark:bg-night-800 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label={`${meta.label} sidebar`}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-5 dark:border-white/10">
          <Logo to={`${meta.base}/dashboard`} />
          <button
            type="button"
            onClick={onClose}
            className="icon-btn h-8 w-8 border-0 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-4 pb-4 pt-4">
          <div className={cn('flex items-center gap-2.5 rounded-xl px-3 py-2.5', roleTones[role])}>
            <RoleIcon className="h-4 w-4" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider">{meta.label} workspace</p>
              <p className="truncate text-[10px] opacity-70">CareerBridge preview</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4" aria-label={`${meta.label} navigation`}>
          {sections.map((section) => (
            <div key={section.label}>
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                {section.label}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition',
                          isActive
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand-600" />
                          )}
                          <Icon
                            className={cn(
                              'h-[17px] w-[17px] shrink-0',
                              isActive
                                ? 'text-brand-600 dark:text-brand-300'
                                : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300',
                            )}
                          />
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge && (
                            <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                              {item.badge}
                            </span>
                          )}
                          {item.dot && !isActive && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
                        </>
                      )}
                    </NavLink>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-slate-100 p-4 dark:border-white/10">
          {role === 'student' && (
            <Link
              to="/student/profile"
              onClick={onClose}
              className="block rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-brand-200 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-brand-400/30"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                <span>Profile strength</span>
                <span className="text-brand-600 dark:text-brand-300">78%</span>
              </div>
              <ProgressBar value={78} size="sm" className="mt-2" />
              <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                Add a project to stand out <ChevronRight className="h-3 w-3" />
              </p>
            </Link>
          )}
          {role === 'recruiter' && (
            <Link
              to="/recruiter/jobs"
              onClick={onClose}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-violet-200 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/30"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
                <Briefcase className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  3 active jobs
                </span>
                <span className="block text-[10px] text-slate-400">490 total applicants</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
          )}
          {role === 'admin' && (
            <Link
              to="/admin/reports"
              onClick={onClose}
              className="flex items-center gap-3 rounded-xl border border-amber-200/70 bg-amber-50/70 p-3 transition hover:bg-amber-50 dark:border-amber-400/20 dark:bg-amber-400/5 dark:hover:bg-amber-400/10"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                <Flag className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                  12 reports waiting
                </span>
                <span className="block text-[10px] text-amber-700/70 dark:text-amber-300/60">Review moderation queue</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-amber-600" />
            </Link>
          )}

          <Link
            to="/"
            onClick={onClose}
            className="mt-3 flex items-center justify-between px-1 text-[10px] font-medium text-slate-400 transition hover:text-brand-600 dark:hover:text-brand-300"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3 w-3" /> Frontend demo
            </span>
            <span className="inline-flex items-center gap-1">
              Public site <ArrowUpRight className="h-3 w-3" />
            </span>
          </Link>
        </div>
      </aside>
    </>
  )
}
