import { Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'
import DemoNotice from '../../components/common/DemoNotice'

const sections = [
  {
    title: '1. Demonstration terms',
    body: 'CareerBridge is an educational capstone project. The site, all employer profiles, job listings, candidate records, compensation values and platform statistics are fictional and provided for interface evaluation only.',
  },
  {
    title: '2. No live opportunities',
    body: 'Submitting an application, saving a job, scheduling an interview or resolving a report in this preview does not contact an employer or create a real record. Do not rely on any listing for an actual job application.',
  },
  {
    title: '3. Accounts and access',
    body: 'Public registration is limited to student and recruiter experiences. Administrator access is presented as an internal provisioning flow. The preview uses no real authentication and should not be used with real credentials.',
  },
  {
    title: '4. Acceptable use',
    body: 'The live product should prohibit fraudulent listings, requests for payment from candidates, discriminatory content, harassment and misrepresentation of an employer. Moderation interfaces in this prototype illustrate how those policies could be enforced.',
  },
  {
    title: '5. Intellectual property',
    body: 'The CareerBridge name, interface design and original copy in this capstone are created for the project. Any third-party libraries remain subject to their own licences.',
  },
  {
    title: '6. Changes',
    body: 'These terms are demonstration copy. A production service would need reviewed legal terms, a defined jurisdiction, data processing agreements and clear support escalation paths.',
  },
]

export default function TermsPage() {
  return (
    <div className="container-page py-12 lg:py-16">
      <div className="max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to home
        </Link>
        <div className="mt-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <p className="eyebrow">Terms</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Terms of use</h1>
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
          See how data is handled in the{' '}
          <Link to="/privacy" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
            privacy notice
          </Link>
          .
        </div>
      </div>
    </div>
  )
}
