import { Link, Outlet } from 'react-router-dom'
import { ArrowLeft, Check, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react'
import Logo from '../common/Logo'
import ThemeToggle from '../common/ThemeToggle'
import CompanyLogo from '../common/CompanyLogo'
import { companies } from '../../mocks/companies'

const proof = [
  'Role-based student, recruiter and admin workspaces',
  'Application tracking with clear status timelines',
  'Designed for campus hiring and early-career talent',
]

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-night-900 lg:grid lg:grid-cols-[1.02fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-night-950 lg:flex lg:flex-col lg:justify-between">
        <div className="dot-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative z-10 flex flex-1 flex-col p-10 xl:p-14">
          <div className="flex items-center justify-between">
            <Logo inverse />
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/60">
              Demo preview
            </span>
          </div>

          <div className="mt-20 max-w-lg">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              <Sparkles className="h-3.5 w-3.5" /> Connecting talent with opportunity
            </p>
            <h1 className="font-display text-[42px] font-bold leading-[1.1] tracking-[-0.04em] text-white">
              Your next chapter deserves a better starting point.
            </h1>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              CareerBridge brings internships, early-career roles and hiring teams into one considered
              workspace — so students can focus on potential, not process.
            </p>
          </div>

          <div className="relative mt-12 max-w-md">
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                  Recommended opportunity
                </span>
                <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[9px] font-semibold text-emerald-300">
                  94% match
                </span>
              </div>
              <div className="mt-3 flex items-start gap-3">
                <CompanyLogo company={companies[0]} size="md" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">Product Design Intern</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">NovaLabs · Bengaluru · Hybrid</p>
                  <div className="mt-2 flex gap-1.5">
                    {['Figma', 'UI Design', 'Research'].map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-white/5 px-1.5 py-0.5 text-[9px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[10px]">
                <span className="text-slate-400">Application status</span>
                <span className="flex items-center gap-1 font-semibold text-violet-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" /> Shortlisted
                </span>
              </div>
            </div>

            <div className="absolute -right-6 -top-8 hidden items-center gap-2 rounded-xl border border-white/10 bg-night-800 px-3 py-2 shadow-xl xl:flex">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <div>
                <p className="text-[10px] font-semibold text-white">Profile views up</p>
                <p className="text-[9px] text-slate-400">+24% this month</p>
              </div>
            </div>
          </div>

          <ul className="mt-auto space-y-3 pt-10">
            {proof.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-xs text-slate-400">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="relative flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-500 transition hover:text-brand-600 sm:inline-flex dark:text-slate-400 dark:hover:text-brand-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to home
            </Link>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-10 sm:px-8">
          <div className="w-full max-w-[440px]">
            <Outlet />
          </div>
        </div>

        <div className="px-5 pb-6 text-center sm:px-8">
          <p className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
            <ShieldCheck className="h-3 w-3" />
            Frontend preview · Authentication awaits backend integration
          </p>
        </div>
      </div>
    </div>
  )
}
