import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { CheckCircle2, Clock3, Mail, MapPin, MessageSquare, Send } from 'lucide-react'
import FormField from '../../components/forms/FormField'
import DemoNotice from '../../components/common/DemoNotice'

const contactCards = [
  { icon: Mail, label: 'Email', value: 'hello@careerbridge.example', hint: 'Replies within two working days in the live product.' },
  { icon: MapPin, label: 'Studio', value: 'Bengaluru, India', hint: 'Campus-first, distributed by design.' },
  { icon: Clock3, label: 'Support hours', value: 'Mon–Fri · 9:00–18:00 IST', hint: 'Demonstration hours only.' },
]

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: '', email: '', topic: 'Student support', message: '' } })

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 900))
    setSent(true)
    reset()
    toast.success('Demo message captured')
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">Contact</p>
        <h1 className="text-balance font-display text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-[42px] dark:text-white">
          Questions, feedback or a bug to report?
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
          This is a capstone frontend demonstration, so the form does not send a message. In the live product
          it would create a support ticket and notify the platform team.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="card p-5 sm:p-7">
          {sent ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">Message captured in this preview</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                No network request was made. Connect a POST /contact endpoint to deliver messages to the
                support inbox.
              </p>
              <button type="button" className="btn-secondary btn-sm mt-5" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Your name" htmlFor="contact-name" required error={errors.name?.message}>
                  <input
                    id="contact-name"
                    className="input"
                    placeholder="Full name"
                    autoComplete="name"
                    {...register('name', { required: 'Enter your name.' })}
                  />
                </FormField>
                <FormField label="Email address" htmlFor="contact-email" required error={errors.email?.message}>
                  <input
                    id="contact-email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    autoComplete="email"
                    {...register('email', {
                      required: 'Enter your email address.',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
                    })}
                  />
                </FormField>
              </div>

              <FormField label="What is this about?" htmlFor="contact-topic" required>
                <select id="contact-topic" className="select" {...register('topic')}>
                  <option>Student support</option>
                  <option>Recruiter support</option>
                  <option>Accessibility feedback</option>
                  <option>Report a listing</option>
                  <option>Partnership enquiry</option>
                  <option>Something else</option>
                </select>
              </FormField>

              <FormField
                label="Message"
                htmlFor="contact-message"
                required
                error={errors.message?.message}
                hint="Include enough detail for us to understand the context."
              >
                <textarea
                  id="contact-message"
                  rows={7}
                  className="textarea"
                  placeholder="Tell us what you need help with…"
                  {...register('message', {
                    required: 'Write a short message.',
                    minLength: { value: 20, message: 'Please add at least 20 characters of context.' },
                  })}
                />
              </FormField>

              <div className="flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center">
                <DemoNotice compact />
                <button type="submit" className="btn-primary btn-sm w-full sm:w-auto" disabled={isSubmitting}>
                  <Send className="h-3.5 w-3.5" /> {isSubmitting ? 'Capturing…' : 'Send message'}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="space-y-4">
          {contactCards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.label} className="card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{card.label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{card.value}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">{card.hint}</p>
              </div>
            )
          })}
          <div className="card p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
              <MessageSquare className="h-4 w-4" />
            </span>
            <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Looking for the FAQ?</p>
            <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
              Most student and recruiter questions are answered on the landing page.
            </p>
            <a href="/#faqs" className="mt-2 inline-flex text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Read the FAQs
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
