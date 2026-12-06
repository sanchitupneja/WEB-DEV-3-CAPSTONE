import { Link } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import DemoNotice from '../../components/common/DemoNotice'

const sections = [
  {
    title: '1. Scope of this notice',
    body: 'CareerBridge is a university capstone frontend demonstration. This notice describes the privacy intent of the prototype. It is not legal advice and does not describe a live production service.',
  },
  {
    title: '2. Information this preview stores',
    body: 'The demo stores only your theme preference in browser local storage. Saved jobs, applications and other workflow changes live in memory for the current browser session and disappear when the page is reloaded.',
  },
  {
    title: '3. Information the live product would need',
    body: 'A real deployment would need account details, profile information, resumes, application records and recruiter account verification data. Those records must be handled by the backend with appropriate access controls, encryption in transit and retention rules.',
  },
  {
    title: '4. Cookies and analytics',
    body: 'This frontend does not set analytics cookies or contact third-party tracking services. If analytics are added later, they should be disclosed and, where required, enabled only after consent.',
  },
  {
    title: '5. Your choices',
    body: 'In the live product, candidates should be able to access, correct, export and delete their data, manage notification preferences and withdraw applications. Those controls are represented in the interface but are not connected to a database here.',
  },
  {
    title: '6. Contact',
    body: 'Questions about this demonstration can be sent through the contact page. The listed email address and support hours are fictional examples.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="container-page py-12 lg:py-16">
      <div className="max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to home
        </Link>
        <div className="mt-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="eyebrow">Privacy</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Privacy notice</h1>
          </div>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">
          Last updated: December 2026 · Demonstration copy
        </p>
        <DemoNotice className="mt-5" />

        <div className="mt-8 space-y-7">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
          Need to preview the profile and notification controls?{' '}
          <Link to="/student/settings" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
            Open student settings
          </Link>
          .
        </div>
      </div>
    </div>
  )
}
