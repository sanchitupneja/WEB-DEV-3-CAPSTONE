import { Link } from 'react-router-dom'
import { ArrowRight, Compass, HeartHandshake, ShieldCheck, Sparkles, Users } from 'lucide-react'
import CompanyLogo from '../../components/common/CompanyLogo'
import DemoNotice from '../../components/common/DemoNotice'
import { companies } from '../../mocks/companies'
import { landingStats } from '../../mocks/jobs'

const values = [
  {
    title: 'Potential over pedigree',
    description: 'Early-career talent deserves a fair look. We design for evidence of curiosity, craft and growth — not just logos on a resume.',
    icon: Sparkles,
  },
  {
    title: 'Clarity as a feature',
    description: 'Status updates, deadlines and next steps should be obvious. Confusion is a product problem, not a candidate problem.',
    icon: Compass,
  },
  {
    title: 'Human hiring',
    description: 'Recruiters and students are people first. Structured workflows should make conversations easier, not more transactional.',
    icon: HeartHandshake,
  },
  {
    title: 'Trust by default',
    description: 'Employer verification, safe listings and transparent moderation keep the platform useful for everyone.',
    icon: ShieldCheck,
  },
]

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 dark:border-white/10 dark:bg-night-800 lg:py-20">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">About CareerBridge</p>
            <h1 className="text-balance font-display text-4xl font-bold tracking-[-0.04em] text-slate-900 sm:text-5xl sm:leading-[1.08] dark:text-white">
              A calmer starting point for ambitious careers.
            </h1>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base dark:text-slate-400">
              CareerBridge is an original capstone concept built around a simple idea: the first step into work
              should feel clear, credible and within reach. We bring internships, early-career roles and
              thoughtful employers into one focused workspace.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/jobs" className="btn-primary">
                Explore opportunities <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/auth/role" className="btn-secondary">
                Preview the platform
              </Link>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-100 pt-10 sm:grid-cols-4 dark:border-white/10">
            {landingStats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{stat.label}</dt>
                <dd className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[10px] text-slate-400">Illustrative platform figures for this frontend demonstration.</p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow mb-3">Why we built it</p>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-slate-900 sm:text-3xl dark:text-white">
              Job hunting is noisy. The first opportunity should not be.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <p>
              Students juggle scattered listings, unclear timelines and application trackers that live in
              spreadsheets. Recruiters repeat the same manual steps. Administrators are left to moderate a
              platform with too little visibility.
            </p>
            <p>
              This capstone explores a different experience: one shared design language for discovery,
              applications, hiring and moderation. The frontend is complete and every workflow is interactive,
              with clearly labelled sample data standing in for the future MERN backend.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <div key={value.title} className="card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-sm font-bold text-slate-900 dark:text-white">{value.title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{value.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-night-800">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3">The demonstration</p>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-slate-900 sm:text-3xl dark:text-white">
              Designed as a complete frontend, ready for a real API.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
              Every dashboard, filter, modal and empty state on this site is implemented in React. The mock
              layer is intentionally separate so it can be replaced with Node, Express and MongoDB endpoints
              without redesigning the interface.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              {['Role-based experiences for students, recruiters and admins', 'Accessible, responsive component system', 'Clear backend integration checklist in the project README'].map((item) => (
                <p key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" /> {item}
                </p>
              ))}
            </div>
            <DemoNotice className="mt-5" compact />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {companies.slice(0, 6).map((company) => (
              <div key={company.id} className="card flex flex-col items-center p-4 text-center">
                <CompanyLogo company={company} size="md" />
                <p className="mt-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">{company.name}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">{company.industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-night-900 p-8 text-white sm:flex-row sm:items-center dark:bg-night-950">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight">Built by students, for the next step.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              CareerBridge is a university capstone project. All companies, people and records are fictional.
            </p>
          </div>
          <Link to="/contact" className="btn bg-white text-slate-900 hover:bg-slate-100">
            <Users className="h-4 w-4" /> Contact the team
          </Link>
        </div>
      </section>
    </div>
  )
}
