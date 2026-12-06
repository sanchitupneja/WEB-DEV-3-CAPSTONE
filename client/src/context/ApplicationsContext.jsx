import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { applications as demoApplications, buildTimeline } from '../mocks/applications'

const ApplicationsContext = createContext(null)

function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Demo application store. This keeps the duplicate/success/error states fully
// testable in the browser without pretending that a server was called.
export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState(demoApplications)
  const [submittedJobIds, setSubmittedJobIds] = useState(
    demoApplications.map((application) => application.jobId),
  )

  const hasApplied = useCallback(
    (jobId) => submittedJobIds.includes(jobId),
    [submittedJobIds],
  )

  const getApplicationByJob = useCallback(
    (jobId) => applications.find((application) => application.jobId === jobId),
    [applications],
  )

  const submitApplication = useCallback(
    async (job, { resume, coverLetter }) => {
      await pause(1100)

      if (submittedJobIds.includes(job.id)) {
        const error = new Error('You have already applied for this role in this demo session.')
        error.code = 'DUPLICATE_APPLICATION'
        throw error
      }

      const today = new Date().toISOString().slice(0, 10)
      const application = {
        id: `app-demo-${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        location: job.location,
        type: job.type,
        workMode: job.workMode,
        salaryLabel: job.salaryLabel,
        match: job.match,
        status: 'Applied',
        appliedAt: today,
        note: 'Application recorded in this frontend demonstration session.',
        resume,
        coverLetter,
        timeline: buildTimeline('Applied', today),
      }

      setApplications((current) => [application, ...current])
      setSubmittedJobIds((current) => [...current, job.id])
      return application
    },
    [submittedJobIds],
  )

  const value = useMemo(
    () => ({ applications, hasApplied, getApplicationByJob, submitApplication }),
    [applications, hasApplied, getApplicationByJob, submitApplication],
  )

  return <ApplicationsContext.Provider value={value}>{children}</ApplicationsContext.Provider>
}

export function useApplications() {
  const context = useContext(ApplicationsContext)
  if (!context) throw new Error('useApplications must be used within ApplicationsProvider')
  return context
}
