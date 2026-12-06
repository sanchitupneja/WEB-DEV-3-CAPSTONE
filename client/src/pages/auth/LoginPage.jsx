import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { AlertCircle, ArrowRight, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react'
import FormField from '../../components/forms/FormField'

const demoRoles = [
  { label: 'Student', to: '/student/dashboard', color: 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300' },
  { label: 'Recruiter', to: '/recruiter/dashboard', color: 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300' },
  { label: 'Admin', to: '/admin/dashboard', color: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' },
]

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: 'aarav.sharma@example.com', password: 'careerbridge', remember: true },
  })

  async function onSubmit() {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 900))
    setLoading(false)
    toast.success('Signed in to the CareerBridge preview')
    navigate('/auth/role')
  }

  return (
    <div>
      <p className="eyebrow mb-3">Welcome back</p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
        Sign in to your workspace
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        Use the prefilled demo credentials or any valid-looking details. This screen is a UI preview and does
        not create a real session.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4" noValidate>
        <FormField label="Email address" htmlFor="login-email" required error={errors.email?.message}>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              className="input pl-10"
              placeholder="you@example.com"
              {...register('email', {
                required: 'Enter your email address.',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
              })}
            />
          </div>
        </FormField>

        <FormField label="Password" htmlFor="login-password" required error={errors.password?.message}>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              className="input px-10"
              placeholder="Enter your password"
              {...register('password', {
                required: 'Enter your password.',
                minLength: { value: 8, message: 'Password must be at least 8 characters.' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </FormField>

        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-brand-600" {...register('remember')} />
            Keep me signed in
          </label>
          <Link to="/auth/forgot-password" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
            Forgot password?
          </Link>
        </div>

        {errors.root && (
          <p className="error-text">
            <AlertCircle className="h-3.5 w-3.5" /> {errors.root.message}
          </p>
        )}

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
            </>
          ) : (
            <>
              Sign in <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">or continue with</span>
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" className="btn-secondary btn-sm" onClick={() => toast('Google sign-in is a backend integration point.')}>
          Google
        </button>
        <button type="button" className="btn-secondary btn-sm" onClick={() => toast('LinkedIn sign-in is a backend integration point.')}>
          LinkedIn
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        New to CareerBridge?{' '}
        <Link to="/auth/register" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
          Create an account
        </Link>
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <ShieldCheck className="h-3 w-3" /> Explore a workspace
        </p>
        <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
          Role dashboards are open for demonstration. Choose one to look around without signing in.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {demoRoles.map((role) => (
            <Link
              key={role.label}
              to={role.to}
              className={`rounded-lg px-2 py-2 text-center text-[10px] font-semibold transition hover:opacity-80 ${role.color}`}
            >
              {role.label}
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10px] text-slate-400">
        <KeyRound className="h-3 w-3" /> Authentication awaits backend integration
      </p>
    </div>
  )
}
