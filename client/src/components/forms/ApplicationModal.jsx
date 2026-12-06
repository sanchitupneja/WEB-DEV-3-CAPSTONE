import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  FileText,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Modal from '../common/Modal'
import CompanyLogo from '../common/CompanyLogo'
import { useApplications } from '../../context/ApplicationsContext'
import { currentStudent } from '../../mocks/student'
import { cn } from '../../utils/cn'

export default function ApplicationModal({ job, open, onClose }) {
  const { hasApplied, submitApplication } = useApplications()
  const { register, handleSubmit, reset, watch, formState } = useForm({
    defaultValues: {
      resume: currentStudent.resumes[0].name,
      coverLetter: '',
      consent: false,
    },
  })
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const isStudentArea = location.pathname.startsWith('/student')
  const coverLetter = watch('coverLetter') || ''

  useEffect(() => {
    if (!open) return
    reset({
      resume: currentStudent.resumes[0].name,
      coverLetter: '',
      consent: false,
    })
    setErrorMessage('')
    setStatus(hasApplied(job.id) ? 'duplicate' : 'idle')
    // We intentionally evaluate duplicate state only when the modal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, job.id, reset])

  async function onSubmit(values) {
    setStatus('submitting')
    setErrorMessage('')
    try {
      await submitApplication(job, values)
      setStatus('success')
      toast.success('Demo application recorded')
    } catch (error) {
      if (error.code === 'DUPLICATE_APPLICATION') {
        setStatus('duplicate')
      } else {
        setErrorMessage(error.message || 'The application could not be recorded. Please try again.')
        setStatus('error')
        toast.error('Application could not be recorded')
      }
    }
  }

  const footer =
    status === 'success' || status === 'duplicate' ? (
      <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
        <button type="button" className="btn-secondary btn-sm" onClick={onClose}>
          Continue browsing
        </button>
        {isStudentArea && (
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => {
              onClose()
              navigate('/student/applications')
            }}
          >
            View my applications
          </button>
        )}
      </div>
    ) : (
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Frontend preview only · no server request
        </p>
        <div className="flex w-full gap-2.5 sm:w-auto">
          <button
            type="button"
            className="btn-secondary btn-sm flex-1 sm:flex-none"
            onClick={onClose}
            disabled={status === 'submitting'}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="application-form"
            className="btn-primary btn-sm flex-1 sm:flex-none"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Submit application
              </>
            )}
          </button>
        </div>
      </div>
    )

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={status === 'success' ? 'Application recorded' : 'Apply for this role'}
      description={
        status === 'success'
          ? 'This preview flow is complete.'
          : 'Review your resume and add a short note for the hiring team.'
      }
      size="lg"
      footer={footer}
    >
      {status === 'success' ? (
        <div className="flex flex-col items-center py-8 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
            Application recorded in this demo
          </h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Your application for <strong className="text-slate-700 dark:text-slate-200">{job.title}</strong> at{' '}
            {job.company.name} is now visible in the application tracker for this browser session.
          </p>
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/5 dark:text-amber-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            No data was sent to a server. Connect the backend to make applications live.
          </div>
        </div>
      ) : status === 'duplicate' ? (
        <div className="flex flex-col items-center py-7 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
            <Check className="h-8 w-8" />
          </span>
          <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
            You have already applied
          </h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            This role is already in your demo application tracker. Duplicate submissions are intentionally
            blocked.
          </p>
        </div>
      ) : (
        <form id="application-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
            <CompanyLogo company={job.company} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{job.title}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {job.company.name} · {job.location} · {job.workMode}
              </p>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="label mb-0">Choose a resume</span>
              <button
                type="button"
                className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300"
                onClick={() => navigate(isStudentArea ? '/student/resume' : '/auth/login')}
              >
                Manage resumes
              </button>
            </div>
            <div className="space-y-2">
              {currentStudent.resumes.map((resume) => (
                <label
                  key={resume.id}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition',
                    watch('resume') === resume.name
                      ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/10 dark:border-brand-400/60 dark:bg-brand-500/10'
                      : 'border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20',
                  )}
                >
                  <input
                    type="radio"
                    value={resume.name}
                    {...register('resume', { required: 'Choose a resume' })}
                    className="h-4 w-4 accent-brand-600"
                  />
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-500/10 dark:text-rose-400">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                      {resume.name}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      PDF · {resume.size} · Updated {resume.updatedAt}
                    </span>
                  </span>
                  {resume.primary && (
                    <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      Primary
                    </span>
                  )}
                </label>
              ))}
            </div>
            {formState.errors.resume && <p className="error-text">{formState.errors.resume.message}</p>}
          </div>

          <div>
            <label htmlFor="coverLetter" className="label flex items-center justify-between">
              <span>
                Cover letter <span className="text-rose-500">*</span>
              </span>
              <span className="text-[10px] font-normal text-slate-400">{coverLetter.length}/800</span>
            </label>
            <textarea
              id="coverLetter"
              rows={6}
              maxLength={800}
              className="textarea"
              placeholder="Share why this role fits your skills and what you would like to learn…"
              {...register('coverLetter', {
                required: 'Add a short cover letter before submitting.',
                minLength: {
                  value: 30,
                  message: 'Please write at least 30 characters so the hiring team has useful context.',
                },
              })}
            />
            {formState.errors.coverLetter && (
              <p className="error-text">
                <AlertCircle className="h-3.5 w-3.5" />
                {formState.errors.coverLetter.message}
              </p>
            )}
            {!formState.errors.coverLetter && (
              <p className="help-text flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand-500" />
                Keep it concise: motivation, relevant proof and what you can contribute.
              </p>
            )}
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3.5 text-xs leading-5 text-slate-500 dark:border-white/10 dark:text-slate-400">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-600"
              {...register('consent', {
                required: 'Please confirm that this demonstration application can be recorded.',
              })}
            />
            <span>
              I understand this is a <strong className="text-slate-700 dark:text-slate-200">frontend demonstration</strong>.
              The application is stored only in this browser session and is not sent to the employer.
            </span>
          </label>
          {formState.errors.consent && <p className="error-text">{formState.errors.consent.message}</p>}

          {status === 'error' && (
            <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/5 dark:text-rose-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-semibold">Submission failed</p>
                <p className="mt-0.5 text-xs leading-5">{errorMessage}</p>
              </div>
            </div>
          )}
        </form>
      )}
    </Modal>
  )
}
