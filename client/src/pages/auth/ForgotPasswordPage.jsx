import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft, ArrowRight, Loader2, Mail, ShieldCheck } from 'lucide-react'
import FormField from '../../components/forms/FormField'

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: '' } })

  async function onSubmit(values) {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setLoading(false)
    setSentTo(values.email)
  }

  if (sentTo) {
    return (
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
          <Mail className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Check your inbox
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          If an account exists for <strong className="font-semibold text-slate-700 dark:text-slate-200">{sentTo}</strong>,
          a reset link would be sent. In this frontend demonstration, no email is actually dispatched.
        </p>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-left text-[11px] leading-5 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/5 dark:text-amber-300">
          <p className="font-semibold">Testing the reset screen?</p>
          <p className="mt-1">You can open the reset password page directly to preview the form states.</p>
        </div>

        <Link to="/auth/reset-password" className="btn-primary mt-5 w-full">
          Preview reset password <ArrowRight className="h-4 w-4" />
        </Link>
        <Link to="/auth/login" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div>
      <p className="eyebrow mb-3">Account recovery</p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
        Forgot your password?
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        Enter the email associated with your account and we will show you the password reset preview flow.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4" noValidate>
        <FormField label="Email address" htmlFor="forgot-email" required error={errors.email?.message}>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="forgot-email"
              type="email"
              className="input pl-10"
              placeholder="you@example.com"
              autoComplete="email"
              {...register('email', {
                required: 'Enter the email linked to your account.',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
              })}
            />
          </div>
        </FormField>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Preparing reset…
            </>
          ) : (
            <>
              Send reset link <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 flex items-start gap-2 rounded-xl border border-slate-200 p-3 text-[10px] leading-4 text-slate-500 dark:border-white/10 dark:text-slate-400">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
        For security, the real application should return the same confirmation whether or not an account
        exists. That backend behaviour is not implemented in this frontend preview.
      </p>

      <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Remembered it?{' '}
        <Link to="/auth/login" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
          Back to sign in
        </Link>
      </p>
    </div>
  )
}
