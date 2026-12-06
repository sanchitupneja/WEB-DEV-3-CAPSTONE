import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  AlertTriangle,
  Bell,
  Check,
  Eye,
  EyeOff,
  Lock,
  Moon,
  Save,
  ShieldCheck,
  Sun,
  UserRound,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Avatar from '../../components/common/Avatar'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import DemoNotice from '../../components/common/DemoNotice'
import FormField from '../../components/forms/FormField'
import { useTheme } from '../../context/ThemeContext'
import { currentAdmin } from '../../mocks/admin'
import { currentRecruiter } from '../../mocks/recruiter'
import { currentStudent } from '../../mocks/student'
import { cn } from '../../utils/cn'

const roleCopy = {
  student: {
    eyebrow: 'Account',
    title: 'Settings',
    description: 'Manage your account details, appearance and the updates you receive from CareerBridge.',
    user: currentStudent,
    headlineLabel: 'Headline',
    headlineValue: currentStudent.headline,
    phone: currentStudent.phone,
    notificationOptions: [
      { key: 'jobAlerts', title: 'New job alerts', description: 'Weekly roles that match your skills and preferences.' },
      { key: 'applicationUpdates', title: 'Application updates', description: 'Status changes and recruiter messages about your applications.' },
      { key: 'interviewReminders', title: 'Interview reminders', description: 'Email reminders 24 hours before a scheduled interview.' },
      { key: 'digest', title: 'Career digest', description: 'A short monthly roundup of opportunities and profile tips.' },
      { key: 'productNews', title: 'Product news', description: 'Occasional updates about new CareerBridge features.' },
    ],
  },
  recruiter: {
    eyebrow: 'Workspace',
    title: 'Settings',
    description: 'Control your recruiter account, hiring notifications and company workspace preferences.',
    user: currentRecruiter,
    headlineLabel: 'Role',
    headlineValue: currentRecruiter.role,
    phone: currentRecruiter.phone,
    notificationOptions: [
      { key: 'jobAlerts', title: 'New applications', description: 'An email whenever a candidate applies to one of your roles.' },
      { key: 'applicationUpdates', title: 'Candidate activity', description: 'Shortlist, interview and offer acceptance updates.' },
      { key: 'interviewReminders', title: 'Interview reminders', description: 'Reminders before interviews you are hosting.' },
      { key: 'digest', title: 'Weekly hiring digest', description: 'Pipeline health and role performance every Monday.' },
      { key: 'productNews', title: 'Product news', description: 'Occasional updates about recruiter tools.' },
    ],
  },
  admin: {
    eyebrow: 'Administration',
    title: 'Settings',
    description: 'Manage the administrator account, moderation alerts and platform-level preferences.',
    user: currentAdmin,
    headlineLabel: 'Role',
    headlineValue: currentAdmin.role,
    phone: '+91 98000 11002',
    notificationOptions: [
      { key: 'jobAlerts', title: 'New reports', description: 'Immediate alerts for high-severity listing reports.' },
      { key: 'applicationUpdates', title: 'Verification requests', description: 'Recruiter and company documents awaiting review.' },
      { key: 'interviewReminders', title: 'Moderation reminders', description: 'Daily summary of unresolved reports.' },
      { key: 'digest', title: 'Platform digest', description: 'A weekly summary of growth, reports and hiring activity.' },
      { key: 'productNews', title: 'Admin product news', description: 'Updates about moderation and analytics tools.' },
    ],
  },
}

function ToggleRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</p>
        <p className="mt-0.5 text-xs leading-5 text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition',
          checked ? 'bg-brand-600' : 'bg-slate-200 dark:bg-white/15',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all',
            checked ? 'left-[22px]' : 'left-0.5',
          )}
        />
      </button>
    </div>
  )
}

const navItems = [
  { id: 'account', label: 'Account', icon: UserRound },
  { id: 'appearance', label: 'Appearance', icon: Sun },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy', icon: Eye },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'danger', label: 'Danger zone', icon: AlertTriangle },
]

export default function SettingsPage({ role = 'student' }) {
  const copy = roleCopy[role] || roleCopy.student
  const { theme, setTheme } = useTheme()
  const [preferences, setPreferences] = useState({
    jobAlerts: true,
    applicationUpdates: true,
    interviewReminders: true,
    digest: false,
    productNews: false,
  })
  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    resumeVisible: true,
    showEmail: false,
    activityStatus: true,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [deactivateOpen, setDeactivateOpen] = useState(false)

  const accountForm = useForm({
    defaultValues: {
      name: copy.user.name,
      email: copy.user.email,
      phone: copy.phone,
      location: copy.user.location,
      headline: copy.headlineValue,
    },
  })

  const passwordForm = useForm()
  const newPassword = passwordForm.watch('newPassword') || ''

  function saveAccount() {
    toast.success('Account details saved in this demo')
  }

  function savePassword() {
    toast.success('Password change simulated — no credentials were stored')
    passwordForm.reset()
  }

  function savePreferences() {
    toast.success('Notification preferences saved in this demo')
  }

  function savePrivacy() {
    toast.success('Privacy preferences saved in this demo')
  }

  return (
    <div>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
        <nav
          className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 lg:sticky lg:top-[88px] lg:h-fit lg:flex-col dark:border-white/10 dark:bg-night-800"
          aria-label="Settings sections"
        >
          <div className="mb-2 hidden items-center gap-2.5 px-2 pt-1 lg:flex">
            <Avatar name={copy.user.name} color={copy.user.avatarColor} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">{copy.user.name}</p>
              <p className="text-[10px] capitalize text-slate-400">{role}</p>
            </div>
          </div>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                'flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white',
                item.id === 'danger' && 'text-rose-500 hover:text-rose-600 dark:text-rose-400',
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="space-y-5">
          <section id="account" className="card scroll-mt-24 p-5 sm:p-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                <UserRound className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Account details</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">How your account appears across the workspace.</p>
              </div>
            </div>
            <form onSubmit={accountForm.handleSubmit(saveAccount)} className="mt-5 space-y-4" noValidate>
              <div className="flex items-center gap-4">
                <Avatar name={accountForm.watch('name') || copy.user.name} color={copy.user.avatarColor} size="lg" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Profile photo</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Avatar placeholders are used in this demo.</p>
                  <button
                    type="button"
                    className="btn-secondary btn-sm mt-2"
                    onClick={() => toast('Image uploads require backend storage')}
                  >
                    Upload photo
                  </button>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Full name" htmlFor="settings-name" required error={accountForm.formState.errors.name?.message}>
                  <input
                    id="settings-name"
                    className="input"
                    {...accountForm.register('name', { required: 'Enter your name.' })}
                  />
                </FormField>
                <FormField label="Email address" htmlFor="settings-email" required error={accountForm.formState.errors.email?.message}>
                  <input
                    id="settings-email"
                    type="email"
                    className="input"
                    {...accountForm.register('email', {
                      required: 'Enter your email.',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
                    })}
                  />
                </FormField>
                <FormField label="Phone" htmlFor="settings-phone" optional>
                  <input id="settings-phone" className="input" {...accountForm.register('phone')} />
                </FormField>
                <FormField label="Location" htmlFor="settings-location" required error={accountForm.formState.errors.location?.message}>
                  <input
                    id="settings-location"
                    className="input"
                    {...accountForm.register('location', { required: 'Add your location.' })}
                  />
                </FormField>
              </div>
              <FormField label={copy.headlineLabel} htmlFor="settings-headline">
                <input id="settings-headline" className="input" {...accountForm.register('headline')} />
              </FormField>
              <div className="flex justify-end">
                <button type="submit" className="btn-primary btn-sm">
                  <Save className="h-3.5 w-3.5" /> Save account
                </button>
              </div>
            </form>
          </section>

          <section id="appearance" className="card scroll-mt-24 p-5 sm:p-6">
            <div className="border-b border-slate-100 pb-4 dark:border-white/10">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Appearance</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Choose how CareerBridge looks on this device. This is the only preference stored in your browser.
              </p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { value: 'light', label: 'Light', description: 'Bright surfaces for daytime work', icon: Sun },
                { value: 'dark', label: 'Dark', description: 'Lower contrast for evening sessions', icon: Moon },
              ].map((option) => {
                const active = theme === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTheme(option.value)}
                    className={cn(
                      'flex items-start gap-3 rounded-xl border p-4 text-left transition',
                      active
                        ? 'border-brand-500 bg-brand-50/50 ring-2 ring-brand-500/10 dark:border-brand-400/60 dark:bg-brand-500/10'
                        : 'border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20',
                    )}
                    aria-pressed={active}
                  >
                    <span
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-lg',
                        active
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300',
                      )}
                    >
                      <option.icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {option.label}
                        {active && <Check className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                        {option.description}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section id="notifications" className="card scroll-mt-24 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Email notifications</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Pick the updates you want. These toggles are not connected to a mail service.
                </p>
              </div>
              <Bell className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              {copy.notificationOptions.map((item) => (
                <ToggleRow
                  key={item.key}
                  title={item.title}
                  description={item.description}
                  checked={preferences[item.key]}
                  onChange={(value) => setPreferences((current) => ({ ...current, [item.key]: value }))}
                />
              ))}
            </div>
            <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-white/10">
              <button type="button" className="btn-primary btn-sm" onClick={savePreferences}>
                <Save className="h-3.5 w-3.5" /> Save preferences
              </button>
            </div>
          </section>

          <section id="privacy" className="card scroll-mt-24 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Privacy</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Decide what other people in the workspace can see.
                </p>
              </div>
              <ShieldCheck className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/5">
              <ToggleRow
                title={role === 'student' ? 'Public candidate profile' : 'Public workspace profile'}
                description="Allow verified recruiters to discover your profile in search."
                checked={privacy.profileVisible}
                onChange={(value) => setPrivacy((current) => ({ ...current, profileVisible: value }))}
              />
              <ToggleRow
                title="Resume visibility"
                description="Share your primary resume only after you apply for a role."
                checked={privacy.resumeVisible}
                onChange={(value) => setPrivacy((current) => ({ ...current, resumeVisible: value }))}
              />
              <ToggleRow
                title="Show email address"
                description="Display your contact email on your profile."
                checked={privacy.showEmail}
                onChange={(value) => setPrivacy((current) => ({ ...current, showEmail: value }))}
              />
              <ToggleRow
                title="Activity status"
                description="Let others see when you were recently active."
                checked={privacy.activityStatus}
                onChange={(value) => setPrivacy((current) => ({ ...current, activityStatus: value }))}
              />
            </div>
            <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-white/10">
              <button type="button" className="btn-primary btn-sm" onClick={savePrivacy}>
                <Save className="h-3.5 w-3.5" /> Save privacy
              </button>
            </div>
          </section>

          <section id="security" className="card scroll-mt-24 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Password</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Validation runs locally. No credentials are sent or stored.
                </p>
              </div>
              <Lock className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <form onSubmit={passwordForm.handleSubmit(savePassword)} className="mt-5 space-y-4" noValidate>
              <FormField label="Current password" htmlFor="current-password" required error={passwordForm.formState.errors.currentPassword?.message}>
                <input
                  id="current-password"
                  type={showPassword ? 'text' : 'password'}
                  className="input"
                  autoComplete="current-password"
                  {...passwordForm.register('currentPassword', { required: 'Enter your current password.' })}
                />
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="New password" htmlFor="new-password" required error={passwordForm.formState.errors.newPassword?.message}>
                  <div className="relative">
                    <input
                      id="new-password"
                      type={showPassword ? 'text' : 'password'}
                      className="input pr-10"
                      autoComplete="new-password"
                      {...passwordForm.register('newPassword', {
                        required: 'Choose a new password.',
                        minLength: { value: 8, message: 'Use at least 8 characters.' },
                        validate: (value) =>
                          /[A-Za-z]/.test(value) && /\d/.test(value) ? true : 'Include at least one letter and one number.',
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </FormField>
                <FormField label="Confirm new password" htmlFor="confirm-password" required error={passwordForm.formState.errors.confirmPassword?.message}>
                  <input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    className="input"
                    autoComplete="new-password"
                    {...passwordForm.register('confirmPassword', {
                      required: 'Confirm the new password.',
                      validate: (value) => value === newPassword || 'Passwords do not match.',
                    })}
                  />
                </FormField>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-primary btn-sm">
                  <Lock className="h-3.5 w-3.5" /> Update password
                </button>
              </div>
            </form>
          </section>

          <section
            id="danger"
            className="scroll-mt-24 rounded-2xl border border-rose-200 bg-rose-50/40 p-5 dark:border-rose-500/20 dark:bg-rose-500/5 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Danger zone</h2>
                <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Deactivating hides your workspace. In this preview the action is simulated and nothing is
                  changed permanently.
                </p>
                <button type="button" className="btn-danger btn-sm mt-3" onClick={() => setDeactivateOpen(true)}>
                  Deactivate account
                </button>
              </div>
            </div>
          </section>

          <DemoNotice>
            Settings are illustrative. Persisting account, privacy and notification preferences requires backend
            endpoints and validation.
          </DemoNotice>
        </div>
      </div>

      <ConfirmDialog
        open={deactivateOpen}
        onClose={() => setDeactivateOpen(false)}
        onConfirm={() => {
          setDeactivateOpen(false)
          toast.success('Deactivation simulated — your demo account is unchanged')
        }}
        title="Deactivate this account?"
        description={`${copy.user.name}'s ${role} workspace would be hidden until it is reactivated. This is a frontend demonstration and no account is actually changed.`}
        confirmLabel="Deactivate"
      />
    </div>
  )
}
