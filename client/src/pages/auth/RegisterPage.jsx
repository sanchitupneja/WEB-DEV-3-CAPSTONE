import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import FormField from '../../components/forms/FormField'
import { cn } from '../../utils/cn'

const roleOptions = [
  {
    value: 'student',
    title: 'Student or graduate',
    description: 'Discover internships, build your profile and track applications.',
    icon: GraduationCap,
    workspace: '/student/dashboard',
    color: 'border-brand-500 bg-brand-50/60 dark:border-brand-400/60 dark:bg-brand-500/10',
    iconColor: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300',
  },
  {
    value: 'recruiter',
    title: 'Recruiter or employer',
    description: 'Publish opportunities, review candidates and manage interviews.',
    icon: Briefcase,
    workspace: '/recruiter/dashboard',
    color: 'border-violet-500 bg-violet-50/60 dark:border-violet-400/60 dark:bg-violet-500/10',
    iconColor: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
  },
]

export default function RegisterPage() {
  const [role, setRole] = useState('student')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState(null)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', terms: false },
  })
  const password = watch('password')

  async function onSubmit(values) {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    setCreated({ name: values.name, email: values.email, role })
    toast.success('Demo account created')
  }

  if (created) {
    const selected = roleOptions.find((option) => option.value === created.role)
    const Icon = selected.icon
    return (
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Your demo account is ready
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Welcome, {created.name}. This preview account exists only in this browser session. No password or
          personal data was stored.
        </p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-left dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <span className={cn('grid h-10 w-10 place-items-center rounded-xl', selected.iconColor)}>
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{selected.title}</p>
              <p className="truncate text-[11px] text-slate-400">{created.email}</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Explore the {created.role} workspace to see dashboards, filters and demo workflows.
          </p>
          <Link to={selected.workspace} className="btn-primary mt-4 w-full">
            Open {created.role} dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Link to="/auth/login" className="mt-5 inline-flex text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div>
      <p className="eyebrow mb-3">Join CareerBridge</p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
        Create your account
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        Pick the workspace that fits you. Administrator accounts are provisioned internally and are not
        available through public registration.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <fieldset>
          <legend className="label">I am joining as</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {roleOptions.map((option) => {
              const Icon = option.icon
              const selected = role === option.value
              return (
                <label
                  key={option.value}
                  className={cn(
                    'cursor-pointer rounded-xl border p-3.5 transition',
                    selected
                      ? option.color
                      : 'border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20',
                  )}
                >
                  <input
                    type="radio"
                    name="account-role"
                    value={option.value}
                    checked={selected}
                    onChange={() => setRole(option.value)}
                    className="sr-only"
                  />
                  <span className={cn('grid h-8 w-8 place-items-center rounded-lg', option.iconColor)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="mt-2.5 block text-xs font-semibold text-slate-900 dark:text-white">{option.title}</span>
                  <span className="mt-1 block text-[10px] leading-4 text-slate-500 dark:text-slate-400">
                    {option.description}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <FormField label="Full name" htmlFor="register-name" required error={errors.name?.message}>
          <div className="relative">
            <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="register-name"
              className="input pl-10"
              placeholder="Your full name"
              autoComplete="name"
              {...register('name', {
                required: 'Enter your full name.',
                minLength: { value: 2, message: 'Name must be at least 2 characters.' },
              })}
            />
          </div>
        </FormField>

        <FormField
          label={role === 'recruiter' ? 'Work email' : 'Email address'}
          htmlFor="register-email"
          required
          error={errors.email?.message}
        >
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="register-email"
              type="email"
              className="input pl-10"
              placeholder={role === 'recruiter' ? 'you@company.example' : 'you@example.com'}
              autoComplete="email"
              {...register('email', {
                required: 'Enter your email address.',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
              })}
            />
          </div>
        </FormField>

        {role === 'recruiter' && (
          <FormField label="Company name" htmlFor="register-company" required hint="You can complete your company profile after registration.">
            <div className="relative">
              <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-company"
                className="input pl-10"
                placeholder="Company or organisation"
                {...register('company', { required: 'Enter your company name.' })}
              />
            </div>
          </FormField>
        )}

        <FormField label="Password" htmlFor="register-password" required error={errors.password?.message}>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              className="input px-10"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              {...register('password', {
                required: 'Choose a password.',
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

        <FormField label="Confirm password" htmlFor="register-confirm" required error={errors.confirmPassword?.message}>
          <input
            id="register-confirm"
            type={showPassword ? 'text' : 'password'}
            className="input"
            placeholder="Repeat your password"
            autoComplete="new-password"
            {...register('confirmPassword', {
              required: 'Confirm your password.',
              validate: (value) => value === password || 'Passwords do not match.',
            })}
          />
        </FormField>

        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-600"
            {...register('terms', { required: 'Accept the terms to create a demo account.' })}
          />
          <span>
            I agree to the <Link to="/terms" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">terms of use</Link>{' '}
            and <Link to="/privacy" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">privacy notice</Link>.
          </span>
        </label>
        {errors.terms && <p className="error-text">{errors.terms.message}</p>}

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating demo account…
            </>
          ) : (
            <>
              Create account <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-200 p-3 text-[10px] leading-4 text-slate-500 dark:border-white/10 dark:text-slate-400">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
        Passwords, accounts and sessions are not stored. Connect the Express authentication endpoints to make
        registration live.
      </div>

      <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
        Already have an account?{' '}
        <Link to="/auth/login" className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
          Sign in
        </Link>
      </p>
    </div>
  )
}
