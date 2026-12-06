import { getJob } from './jobs'

// The application timeline is generated from a stable status order so every
// application detail view follows the same visual language.
export const TIMELINE_STEPS = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Selected']

function addDays(dateValue, days) {
  const date = new Date(`${dateValue}T00:00:00`)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

export function buildTimeline(status, appliedAt) {
  const reachedIndex = TIMELINE_STEPS.indexOf(status)
  const isRejected = status === 'Rejected'
  const finalIndex = isRejected ? 2 : reachedIndex

  return TIMELINE_STEPS.map((step, index) => {
    const completed = isRejected ? index < finalIndex : index <= finalIndex
    const current = !isRejected && index === reachedIndex
    return {
      status: step,
      date: completed ? addDays(appliedAt, index * 3) : null,
      completed,
      current,
      note:
        step === 'Applied'
          ? 'Application submitted successfully'
          : step === 'Under Review'
            ? 'Hiring team is reviewing your profile'
            : step === 'Shortlisted'
              ? 'Profile selected for the next stage'
              : step === 'Interview'
                ? 'Interview scheduled with the hiring team'
                : completed
                  ? 'Offer extended by the company'
                  : 'Awaiting previous stage',
    }
  })
}

const seeds = [
  {
    id: 'app-1',
    jobId: 'job-17',
    status: 'Interview',
    appliedAt: '2026-11-22',
    note: 'Your interview is scheduled for 10 Dec, 11:00 AM IST.',
    interview: { date: '2026-12-10', time: '11:00 AM', mode: 'Video call', interviewer: 'Riya Menon' },
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    status: 'Shortlisted',
    appliedAt: '2026-11-20',
    note: 'The Luminar team shortlisted your profile for a design exercise.',
  },
  {
    id: 'app-3',
    jobId: 'job-7',
    status: 'Under Review',
    appliedAt: '2026-11-18',
    note: 'Your application is with the Atlas AI hiring team.',
  },
  {
    id: 'app-4',
    jobId: 'job-5',
    status: 'Applied',
    appliedAt: '2026-12-02',
    note: 'Your application was submitted successfully.',
  },
  {
    id: 'app-5',
    jobId: 'job-4',
    status: 'Rejected',
    appliedAt: '2026-11-05',
    note: 'The team decided to move forward with candidates closer to their current experience needs.',
  },
  {
    id: 'app-6',
    jobId: 'job-3',
    status: 'Selected',
    appliedAt: '2026-10-30',
    note: 'Offer extended. The team will share onboarding details by email.',
  },
  {
    id: 'app-7',
    jobId: 'job-12',
    status: 'Interview',
    appliedAt: '2026-11-25',
    note: 'A 30-minute platform engineering conversation is being scheduled.',
    interview: { date: '2026-12-12', time: '3:30 PM', mode: 'Video call', interviewer: 'Kabir Shah' },
  },
  {
    id: 'app-8',
    jobId: 'job-13',
    status: 'Applied',
    appliedAt: '2026-12-03',
    note: 'Your application was submitted successfully.',
  },
]

// Hydrate application records with their related job and company information.
export const applications = seeds.map((app) => {
  const job = getJob(app.jobId)
  return {
    ...app,
    jobTitle: job.title,
    company: job.company,
    location: job.location,
    type: job.type,
    workMode: job.workMode,
    salaryLabel: job.salaryLabel,
    match: job.match,
    timeline: buildTimeline(app.status, app.appliedAt),
  }
})
