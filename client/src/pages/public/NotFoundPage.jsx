import { Link } from 'react-router-dom'
import { ArrowLeft, Briefcase, Compass, Home, Search } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-[88px] font-extrabold leading-none tracking-[-0.06em] text-brand-600/15 dark:text-brand-400/20 sm:text-[130px]">
        404
      </p>
      <span className="-mt-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
        <Compass className="h-7 w-7" />
      </span>
      <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        This page took a different path
      </h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
        The link may be incomplete, or the page may not exist in this frontend demonstration. Try one of the
        destinations below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        <Link to="/" className="btn-primary btn-sm">
          <Home className="h-3.5 w-3.5" /> Home
        </Link>
        <Link to="/jobs" className="btn-secondary btn-sm">
          <Search className="h-3.5 w-3.5" /> Find jobs
        </Link>
        <Link to="/companies" className="btn-secondary btn-sm">
          <Briefcase className="h-3.5 w-3.5" /> Companies
        </Link>
        <button type="button" onClick={() => window.history.back()} className="btn-ghost btn-sm">
          <ArrowLeft className="h-3.5 w-3.5" /> Go back
        </button>
      </div>
      <p className="mt-8 text-[10px] uppercase tracking-wider text-slate-400">CareerBridge · Frontend demonstration</p>
    </div>
  )
}
