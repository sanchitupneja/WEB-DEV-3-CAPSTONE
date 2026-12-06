import { Link } from 'react-router-dom'
import { AtSign, Code2, Link2, Mail, MapPin } from 'lucide-react'
import Logo from '../common/Logo'

const columns = [
  {
    title: 'For candidates',
    links: [
      { label: 'Explore jobs', to: '/jobs' },
      { label: 'Internships', to: '/student/internships' },
      { label: 'Student dashboard', to: '/student/dashboard' },
      { label: 'Build your profile', to: '/student/profile' },
    ],
  },
  {
    title: 'For recruiters',
    links: [
      { label: 'Post an opportunity', to: '/recruiter/post-job' },
      { label: 'Recruiter dashboard', to: '/recruiter/dashboard' },
      { label: 'Manage candidates', to: '/recruiter/applicants' },
      { label: 'Company profile', to: '/recruiter/company' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'How it works', to: '/#how-it-works' },
      { label: 'Why CareerBridge', to: '/#benefits' },
      { label: 'FAQs', to: '/#faqs' },
      { label: 'Admin preview', to: '/admin/dashboard' },
    ],
  },
]

export default function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-night-950">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
              A campus-first hiring platform connecting ambitious students and early-career talent with
              employers who care about potential.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" /> hello@careerbridge.example
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> Bengaluru, India
              </p>
            </div>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Link2, label: 'LinkedIn' },
                { icon: Code2, label: 'GitHub' },
                { icon: AtSign, label: 'X / Twitter' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-400 dark:border-white/10 dark:text-slate-500"
                  aria-label={`${label} profile placeholder`}
                  title={`${label} placeholder`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <p>© 2026 CareerBridge. An original university capstone project.</p>
          <p>Frontend demonstration · Sample data · Backend integration pending</p>
        </div>
      </div>
    </footer>
  )
}
