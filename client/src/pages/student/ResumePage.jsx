import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import {
  AlertCircle,
  BadgeCheck,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Loader2,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import Modal from '../../components/common/Modal'
import ProgressBar from '../../components/common/ProgressBar'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { currentStudent } from '../../mocks/student'
import { formatDate } from '../../utils/format'

const MAX_SIZE = 5 * 1024 * 1024
const ALLOWED = ['.pdf', '.doc', '.docx']

const scoreChecks = [
  { label: 'Contact details and links', done: true },
  { label: 'Two relevant projects with outcomes', done: true },
  { label: 'Measurable impact in experience', done: false },
  { label: 'Role-specific keywords', done: true },
  { label: 'One-page, readable layout', done: false },
]

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function ResumePage() {
  const loading = useDemoLoading(380)
  const fileRef = useRef(null)
  const [resumes, setResumes] = useState(currentStudent.resumes)
  const [preview, setPreview] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [uploadError, setUploadError] = useState('')

  const primary = resumes.find((resume) => resume.primary) || resumes[0]

  function openPicker() {
    setUploadError('')
    fileRef.current?.click()
  }

  async function handleFile(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    const extension = `.${file.name.split('.').pop()?.toLowerCase()}`
    if (!ALLOWED.includes(extension)) {
      setUploadError('Upload a PDF, DOC or DOCX file.')
      return
    }
    if (file.size > MAX_SIZE) {
      setUploadError('That file is larger than 5 MB. Compress it and try again.')
      return
    }
    setUploadError('')
    setUploading(true)
    setProgress(0)

    for (const value of [18, 42, 68, 88, 100]) {
      // Deliberate small delays make the upload state visible in the demo.
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => setTimeout(resolve, 160))
      setProgress(value)
    }

    const today = new Date().toISOString().slice(0, 10)
    setResumes((current) => [
      {
        id: `resume-${Date.now()}`,
        name: file.name,
        size: formatSize(file.size),
        updatedAt: today,
        primary: current.length === 0,
      },
      ...current.map((resume) => (current.length === 0 ? resume : { ...resume })),
    ])
    setUploading(false)
    setProgress(0)
    toast.success('Resume added to the demo library')
  }

  function makePrimary(id) {
    setResumes((current) => current.map((resume) => ({ ...resume, primary: resume.id === id })))
    toast.success('Primary resume updated')
  }

  function confirmDelete() {
    if (!deleteTarget) return
    setResumes((current) => {
      const remaining = current.filter((resume) => resume.id !== deleteTarget.id)
      if (deleteTarget.primary && remaining.length > 0) {
        return remaining.map((resume, index) => ({ ...resume, primary: index === 0 }))
      }
      return remaining
    })
    setDeleteTarget(null)
    toast.success('Resume removed from this demo')
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-52" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-64 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
        <Skeleton className="mt-4 h-72 rounded-2xl" />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Documents"
        title="Resume library"
        description="Upload, organise and choose the resume you want employers to see first. This preview does not store files."
        actions={
          <button type="button" className="btn-primary btn-sm" onClick={openPicker} disabled={uploading}>
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
            {uploading ? 'Uploading…' : 'Upload resume'}
          </button>
        }
      />

      <input
        ref={fileRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="sr-only"
        onChange={handleFile}
        aria-label="Upload a resume"
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card p-5 sm:p-6 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                <FileText className="h-6 w-6" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {primary ? primary.name : 'No resume uploaded'}
                  </h2>
                  {primary && (
                    <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      <BadgeCheck className="h-3 w-3" /> Primary
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {primary ? `Updated ${formatDate(primary.updatedAt)} · ${primary.size}` : 'Upload a file to apply faster.'}
                </p>
              </div>
            </div>
            {primary && (
              <div className="flex gap-2">
                <button type="button" className="btn-secondary btn-sm" onClick={() => setPreview(primary)}>
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => toast.success('Demo download prepared')}
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </button>
              </div>
            )}
          </div>

          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-5 dark:border-white/15 dark:bg-white/[0.02]">
            <div className="flex flex-col items-center text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-600 shadow-sm dark:bg-night-800 dark:text-brand-300">
                <UploadCloud className="h-6 w-6" />
              </span>
              <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                Drag and drop, or choose a file
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                PDF, DOC or DOCX · up to 5 MB · one file at a time
              </p>
              <button type="button" className="btn-secondary btn-sm mt-4" onClick={openPicker} disabled={uploading}>
                Choose file
              </button>
            </div>

            {uploading && (
              <div className="mt-4">
                <ProgressBar value={progress} label="Uploading to demo library" showValue />
              </div>
            )}

            {uploadError && (
              <p className="error-text mt-3 justify-center" role="alert">
                <AlertCircle className="h-3.5 w-3.5" /> {uploadError}
              </p>
            )}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Resume score</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Illustrative demo feedback</p>
            </div>
            <span className="grid h-14 w-14 place-items-center rounded-full border-4 border-brand-100 font-display text-lg font-bold text-brand-600 dark:border-brand-500/20 dark:text-brand-300">
              82
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {scoreChecks.map((item) => (
              <div key={item.label} className="flex items-start gap-2 text-xs">
                {item.done ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                )}
                <span className={item.done ? 'text-slate-500 dark:text-slate-400' : 'font-medium text-slate-700 dark:text-slate-200'}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-brand-50/70 p-3 text-[11px] leading-5 text-slate-600 dark:bg-brand-500/5 dark:text-slate-300">
            <Sparkles className="mr-1 inline h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
            Add one measurable outcome to your internship bullet to improve this score.
          </div>
        </section>
      </div>

      <section className="mt-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Resume versions <span className="ml-1 text-xs font-medium text-slate-400">{resumes.length}</span>
          </h2>
          <span className="text-[10px] text-slate-400">Session-only demo uploads</span>
        </div>

        {resumes.length === 0 ? (
          <div className="card flex flex-col items-center px-6 py-12 text-center">
            <FileText className="h-8 w-8 text-slate-300 dark:text-slate-600" />
            <p className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">No resumes yet</p>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Upload a resume to start building your application library.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {resumes.map((resume) => (
              <article key={resume.id} className="card flex flex-col p-4">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-500/10 dark:text-rose-400">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{resume.name}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {resume.size} · Updated {formatDate(resume.updatedAt)}
                    </p>
                  </div>
                  {resume.primary && (
                    <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      Primary
                    </span>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5 dark:border-white/10">
                  {!resume.primary && (
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => makePrimary(resume.id)}
                    >
                      <Star className="h-3.5 w-3.5" /> Make primary
                    </button>
                  )}
                  <button type="button" className="btn-ghost btn-sm" onClick={() => setPreview(resume)}>
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </button>
                  <button
                    type="button"
                    className="btn-ghost btn-sm ml-auto text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                    onClick={() => setDeleteTarget(resume)}
                    aria-label={`Delete ${resume.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {[
          { title: 'Tailor for each role', text: 'Reorder skills and projects to match the listing before you apply.', icon: Sparkles },
          { title: 'Keep it scannable', text: 'One page, clear section headings and short outcome-led bullets work best.', icon: FileText },
          { title: 'Upload the latest version', text: 'A newer resume is used when you apply, so keep the primary copy current.', icon: ShieldCheck },
        ].map((tip) => (
          <div key={tip.title} className="card p-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300">
              <tip.icon className="h-4 w-4" />
            </span>
            <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{tip.title}</h3>
            <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{tip.text}</p>
          </div>
        ))}
      </div>

      <DemoNotice className="mt-6">
        File validation runs in the browser, but uploads are not persisted and no file leaves your device.
      </DemoNotice>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title="Resume preview"
        description={preview ? `${preview.name} · demo rendering` : ''}
        size="xl"
        footer={
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button type="button" className="btn-secondary btn-sm" onClick={() => setPreview(null)}>
              Close
            </button>
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => toast.success('Demo download prepared')}
            >
              <Download className="h-3.5 w-3.5" /> Download
            </button>
          </div>
        }
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm dark:border-white/10 dark:bg-white sm:p-8">
          <div className="border-b border-slate-200 pb-5">
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">{currentStudent.name}</h3>
            <p className="mt-1 text-sm text-slate-600">{currentStudent.headline}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
              <span>{currentStudent.email}</span>
              <span>{currentStudent.phone}</span>
              <span>{currentStudent.location}</span>
              <span>{currentStudent.links.portfolio}</span>
            </div>
          </div>
          <div className="mt-5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Summary</h4>
            <p className="mt-1.5 text-xs leading-6 text-slate-600">{currentStudent.about}</p>
          </div>
          <div className="mt-5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Experience</h4>
            <div className="mt-2 space-y-3">
              {currentStudent.experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-800">
                      {item.role} · {item.company}
                    </p>
                    <span className="text-[10px] text-slate-400">{item.period}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Education</h4>
            <div className="mt-2 space-y-2">
              {currentStudent.education.map((item) => (
                <div key={item.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-800">
                    {item.degree} · {item.institution}
                  </p>
                  <span className="text-[10px] text-slate-400">
                    {item.period} · {item.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Skills</h4>
            <p className="mt-1.5 text-xs leading-6 text-slate-600">{currentStudent.skills.join(' · ')}</p>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Delete this resume?"
        description={
          deleteTarget
            ? `${deleteTarget.name} will be removed from this demo library. This cannot be undone in the session.`
            : ''
        }
        confirmLabel="Delete resume"
      />
    </div>
  )
}
