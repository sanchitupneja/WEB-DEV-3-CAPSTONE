import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft, ArrowRight, CheckCircle2, KeyRound, Loader2, Lock } from 'lucide-react'
import FormField from '../../components/forms/FormField'

const rules = [
  'At least 8 characters',
  'One uppercase and one lowercase letter',
  'One number',
]

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { password: '', confirmPassword: '' } })
  const password = watch('password') || ''

  async function onSubmit() {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setLoading(false)
    setDone(true)
  }

  if (done) {
    return (
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Password updated in this preview
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          The new password was not saved anywhere. A real session would use a secure, single-use reset token
          issued by the backend.
        </p>
        <Link to="/auth/login" className="btn-primary mt-6 w-full">
          Continue to sign in <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div>
      <p className="eyebrow mb-3">Choose a new password</p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
        Set a new password
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        This is a preview reset screen. In the live product, the reset link must be verified server-side
        before the password can change.
      </p>

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-brand-100 bg-brand-50/60 p-3 text-[11px] leading-5 text-brand-800 dark:border-brand-400/20 dark:bg-brand-500/10 dark:text-brand-200">
        <KeyRound className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Demo reset token: <code className="rounded bg-white/70 px-1 font-mono text-[10px] dark:bg-white/10">CB-DEMO-2026</code>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4" noValidate>
        <FormField label="New password" htmlFor="reset-password" required error={errors.password?.message}>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="reset-password"
              type="password"
              className="input pl-10"
              placeholder="Choose a strong password"
              autoComplete="new-password"
              {...register('password', {
                required: 'Choose a new password.',
                minLength: { value: 8, message: 'Use at least 8 characters.' },
                validate: {
                  upper: (value) => /[A-Z]/.test(value) || 'Include at least one uppercase letter.',
                  lower: (value) => /[a-z]/.test(value) || 'Include at least one lowercase letter.',
                  number: (value) => /\d/.test(value) || 'Include at least one number.',
                },
              })}
            />
          </div>
        </FormField>

        <FormField label="Confirm new password" htmlFor="reset-confirm" required error={errors.confirmPassword?.message}>
          <input
            id="reset-confirm"
            type="password"
            className="input"
            placeholder="Repeat the new password"
            autoComplete="new-password"
            {...register('confirmPassword', {
              required: 'Confirm your new password.',
              validate: (value) => value === password || 'Passwords do not match.',
            })}
          />
        </FormField>

        <ul className="space-y-1.5 rounded-xl bg-slate-50 p-3 text-[11px] dark:bg-white/[0.03]">
          {rules.map((rule) => (
            <li
              key={rule}
              className={
                rule === 'At least 8 characters'
                  ? password.length >= 8
                    ? 'flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400'
                    : 'flex items-center gap-1.5 text-slate-400'
                  : rule.includes('uppercase')
                    ? /[A-Z]/.test(password) && /[a-z]/.test(password)
                      ? 'flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400'
                      : 'flex items-center gap-1.5 text-slate-400'
                    : /\d/.test(password)
                      ? 'flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400'
                      : 'flex items-center gap-1.5 text-slate-400'
              }
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> {rule}
            </li>
          ))}
        </ul>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Updating password…
            </>
          ) : (
            <>
              Update password <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <Link to="/auth/login" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
      </Link>
    </div>
  )
}
