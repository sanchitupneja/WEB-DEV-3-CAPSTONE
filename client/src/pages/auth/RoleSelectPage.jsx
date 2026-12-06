import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react'
import { cn } from '../../utils/cn'

const roles = [
  {
    value: 'student',
    title: 'Student workspace',
    description: 'Explore internships, save roles, track applications and present your profile with confidence.',
    icon: GraduationCap,
    to: '/student/dashboard',
    features: ['Curated job discovery', 'Application tracking', 'Resume and profile tools'],
    iconClass: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300',
    accent: 'hover:border-brand-300 dark:hover:border-brand-400/40',
  },
  {
    value: 'recruiter',
    title: 'Recruiter workspace',
    description: 'Post opportunities, review applicants and move candidates through a structured hiring flow.',
    icon: Briefcase,
    to: '/recruiter/dashboard',
    features: ['Job posting and management', 'Applicant pipeline', 'Interview scheduling'],
    iconClass: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300',
    accent: 'hover:border-violet-300 dark:hover:border-violet-400/40',
  },
  {
    value: 'admin',
    title: 'Admin workspace',
    description: 'Moderate listings, verify employers and understand platform health at a glance.',
    icon: ShieldCheck,
    to: '/admin/dashboard',
    features: ['User and company oversight', 'Report moderation', 'Platform analytics'],
    iconClass: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
    accent: 'hover:border-amber-300 dark:hover:border-amber-400/40',
  },
]

export default function RoleSelectPage() {
  return (
    <div>
      <p className="eyebrow mb-3">Demo access</p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
        Choose a workspace to explore
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        Every role dashboard is fully clickable in this preview. Choose the experience you would like to
        review. No real account or session is required.
      </p>

      <div className="mt-6 space-y-3">
        {roles.map((role) => {
          const Icon = role.icon
          return (
            <Link
              key={role.value}
              to={role.to}
              className={cn(
                'group block rounded-2xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-ring dark:border-white/10 dark:bg-white/[0.03]',
                role.accent,
              )}
            >
              <div className="flex items-start gap-3.5">
                <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl', role.iconClass)}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">{role.title}</h2>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-50 text-slate-400 transition group-hover:bg-brand-50 group-hover:text-brand-600 dark:bg-white/5 dark:group-hover:bg-brand-500/15 dark:group-hover:text-brand-300">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">{role.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {role.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-md bg-slate-50 px-1.5 py-1 text-[9px] font-medium text-slate-500 dark:bg-white/5 dark:text-slate-400"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-[10px] leading-4 text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
        Administrator accounts are provisioned internally. Public registration is limited to students and
        recruiters, keeping platform moderation separate.
      </div>

      <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
        Prefer a conventional sign-in?{' '}
        <Link to="/auth/login" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
          Back to login
        </Link>
      </p>
    </div>
  )
}
