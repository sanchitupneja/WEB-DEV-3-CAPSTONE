import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  MapPin,
  Plus,
  Route,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react'
import JobCard from '../../components/cards/JobCard'
import CompanyCard from '../../components/cards/CompanyCard'
import CategoryCard from '../../components/cards/CategoryCard'
import SectionHeading from '../../components/common/SectionHeading'
import Avatar from '../../components/common/Avatar'
import CompanyLogo from '../../components/common/CompanyLogo'
import ProgressBar from '../../components/common/ProgressBar'
import MatchScore from '../../components/common/MatchScore'
import DemoNotice from '../../components/common/DemoNotice'
import { featuredInternships, popularCategories, landingStats, faqs, howItWorks } from '../../mocks/jobs'
import { companies } from '../../mocks/companies'
import { currentStudent } from '../../mocks/student'
import { cn } from '../../utils/cn'

const howIcons = { UserRoundPlus: UserPlus, Search, Route }

const studentBenefits = [
  'Search by skills, work mode, location and compensation',
  'Build one profile that follows every application',
  'Track each stage from applied to selected',
  'See deadlines, interview details and recruiter updates together',
]

const recruiterBenefits = [
  'Publish structured, easy-to-evaluate job posts',
  'Review candidates in table or kanban workflows',
  'Shortlist, add notes and schedule interviews in one place',
  'Understand applicant flow with clear hiring analytics',
]

const heroSearchTags = ['React', 'Product Design', 'Data', 'Remote', 'Internships']

export default function LandingPage() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  function handleSearch(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('q', keyword.trim())
    if (location.trim()) params.set('location', location.trim())
    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-10 sm:pt-16 lg:pb-24">
        <div className="dot-grid absolute inset-x-0 top-0 h-[560px] opacity-60" aria-hidden="true" />
        <div
          className="absolute -right-32 top-12 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl dark:bg-brand-600/10"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                Campus-first hiring, made human
                <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-500 dark:bg-white/10 dark:text-slate-400">
                  Demo
                </span>
              </div>

              <h1 className="mt-6 text-balance font-display text-[44px] font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-900 sm:text-[56px] lg:text-[64px] dark:text-white">
                Your Career
                <br />
                Starts <span className="text-brand-600 dark:text-brand-400">Here.</span>
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base dark:text-slate-400">
                Discover internships and early-career opportunities, build a profile that shows your
                potential and move through every application with clarity.
              </p>

              <form
                onSubmit={handleSearch}
                className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-lift dark:border-white/10 dark:bg-night-800"
              >
                <div className="flex flex-col sm:flex-row">
                  <label className="flex min-w-0 flex-1 items-center gap-2.5 px-3.5 py-2.5 sm:border-r sm:border-slate-100 sm:dark:border-white/10">
                    <Search className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="sr-only">Search jobs by keyword</span>
                    <input
                      value={keyword}
                      onChange={(event) => setKeyword(event.target.value)}
                      type="text"
                      placeholder="Role, skill or company"
                      className="w-full border-0 bg-transparent p-0 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                    />
                  </label>
                  <label className="flex min-w-0 flex-1 items-center gap-2.5 border-t border-slate-100 px-3.5 py-2.5 sm:border-t-0 sm:pl-4 dark:border-white/10">
                    <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="sr-only">Search jobs by location</span>
                    <input
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      type="text"
                      placeholder="City or remote"
                      className="w-full border-0 bg-transparent p-0 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                    />
                  </label>
                  <button type="submit" className="btn-primary shrink-0 sm:ml-1">
                    <Search className="h-4 w-4" />
                    Search jobs
                  </button>
                </div>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-medium text-slate-400">Popular:</span>
                {heroSearchTags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/jobs?q=${encodeURIComponent(tag)}`}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-brand-400/30 dark:hover:text-brand-300"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link to="/jobs" className="btn-primary btn-lg">
                  Explore jobs <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/recruiter/post-job" className="btn-secondary btn-lg">
                  <Plus className="h-4 w-4" /> Post a job
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500" /> Free for students
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500" /> No recruiter spam
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500" /> Built for early careers
                </span>
              </div>
            </motion.div>

            {/* Product preview composition */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="relative mx-auto w-full max-w-[490px] lg:max-w-[500px]"
            >
              <div
                className="absolute -inset-5 rounded-[38px] border border-brand-100/70 bg-brand-50/40 dark:border-brand-500/10 dark:bg-brand-500/[0.04]"
                aria-hidden="true"
              />
              <div className="card relative overflow-hidden rounded-3xl shadow-lift">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-600">
                      <span className="h-2.5 w-2.5 rounded-sm border-2 border-white" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Student dashboard
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                      Preview
                    </span>
                    <Avatar name={currentStudent.name} color="indigo" size="xs" />
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[11px] text-slate-400">Good morning, Aarav</p>
                  <div className="mt-1 flex items-end justify-between">
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      A role worth a closer look
                    </h2>
                    <span className="text-[9px] font-semibold text-brand-600 dark:text-brand-300">View all</span>
                  </div>

                  <div className="mt-4 rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                    <div className="flex items-start gap-3">
                      <CompanyLogo company={companies[0]} size="md" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          Product Design Intern
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                          NovaLabs · Bengaluru · Hybrid
                        </p>
                      </div>
                      <MatchScore value={94} size={42} showLabel={false} />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {['Figma', 'UI Design', 'Research'].map((skill) => (
                        <span
                          key={skill}
                          className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                        94% match
                      </span>
                    </div>
                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/10">
                      <span className="text-[9px] text-slate-400">₹25k–30k / month</span>
                      <span className="rounded-lg bg-brand-600 px-2.5 py-1.5 text-[9px] font-semibold text-white">
                        View role
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-medium text-slate-400">Profile strength</span>
                        <span className="text-[9px] font-bold text-slate-700 dark:text-slate-200">78%</span>
                      </div>
                      <ProgressBar value={78} size="sm" className="mt-2" />
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
                      <div className="flex items-center gap-1.5 text-[9px] font-medium text-slate-400">
                        <CalendarDays className="h-3 w-3" /> Next interview
                      </div>
                      <p className="mt-1.5 text-[10px] font-semibold text-slate-800 dark:text-slate-200">
                        10 Dec · 11:00 AM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 top-24 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg sm:flex dark:border-white/10 dark:bg-night-800">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[9px] font-bold text-slate-800 dark:text-slate-200">Shortlisted</p>
                  <p className="text-[8px] text-slate-400">Luminar · Frontend</p>
                </div>
              </div>

              <div className="absolute -bottom-5 right-4 hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg sm:flex dark:border-white/10 dark:bg-night-800">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                  <TrendingUp className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[9px] font-bold text-slate-800 dark:text-slate-200">12 new matches</p>
                  <p className="text-[8px] text-slate-400">Based on your skills</p>
                </div>
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                  +24%
                </span>
              </div>
            </motion.div>
          </div>

          {/* Fictional hiring partners */}
          <div className="mt-16 border-t border-slate-200/70 pt-8 dark:border-white/10">
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Trusted by fictional teams building what’s next
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 opacity-70 sm:gap-x-12">
              {companies.slice(0, 6).map((company) => (
                <div key={company.id} className="flex items-center gap-2">
                  <CompanyLogo company={company} size="sm" />
                  <span className="font-display text-sm font-bold text-slate-500 dark:text-slate-400">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured internships */}
      <section className="border-y border-slate-200/70 bg-white py-20 dark:border-white/10 dark:bg-night-800/40">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Hand-picked opportunities"
              title="Internships worth your first step"
              description="A focused selection of paid internships across design, engineering, data and AI. Every listing is demo data created for this capstone."
            />
            <Link to="/student/internships" className="btn-secondary btn-sm shrink-0">
              View all internships <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {featuredInternships.map((job) => (
              <JobCard key={job.id} job={job} detailBase="/jobs" />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Find your direction"
            title="Explore roles by what you love doing"
            description="Start broad or get specific. These categories mirror the kinds of early-career work growing teams are hiring for."
            align="center"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {popularCategories.map((category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="scroll-mt-24 border-y border-slate-200/70 bg-white py-20 dark:border-white/10 dark:bg-night-800/40">
        <div className="container-page">
          <SectionHeading
            eyebrow="Built for both sides"
            title="A better hiring experience starts with clarity"
            description="CareerBridge gives candidates and recruiters purpose-built tools instead of forcing both sides into the same noisy feed."
            align="center"
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="card overflow-hidden p-1">
              <div className="rounded-[14px] border border-slate-100 bg-slate-50/60 p-7 dark:border-white/5 dark:bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white shadow-glow">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                      For students & freshers
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Launch with confidence
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Everything you need to go from “where do I start?” to a clear next step — without
                  rebuilding your resume for every portal.
                </p>
                <ul className="mt-6 space-y-3">
                  {studentBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Link to="/auth/role" className="btn-primary btn-sm">
                    Create your profile <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link to="/student/dashboard" className="btn-ghost btn-sm">
                    Preview student workspace <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-night-950 p-1 shadow-card">
              <div className="dot-grid relative rounded-[14px] border border-white/10 p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
                    <BriefcaseBusiness className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-300">
                      For recruiters & employers
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">Hire for potential</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  Structured roles, an applicant view that stays organised and the context needed to make
                  fair, fast early-career decisions.
                </p>
                <ul className="mt-6 space-y-3">
                  {recruiterBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Link to="/recruiter/post-job" className="btn bg-white text-slate-900 hover:bg-slate-100 btn-sm">
                    Post a job <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/recruiter/dashboard"
                    className="btn btn-sm border border-white/15 text-white hover:bg-white/10"
                  >
                    Preview recruiter workspace <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Companies */}
      <section id="companies" className="scroll-mt-24 py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured employers"
              title="Teams with room to grow"
              description="Explore fictional company profiles built to demonstrate profile pages, employer branding and open-role discovery."
            />
            <Link to="/jobs" className="btn-secondary btn-sm shrink-0">
              Browse all roles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {companies.slice(0, 5).map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>

      {/* Demonstration stats */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-10 shadow-glow sm:px-10 lg:px-14">
          <div className="dot-grid absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xs">
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white/70">
                Illustrative platform metrics
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-white">
                A growing bridge between campus and career.
              </h2>
              <p className="mt-2 text-xs leading-5 text-brand-100/80">
                These numbers are demonstration data, not live production analytics.
              </p>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              {landingStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-brand-200">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps from exploration to opportunity"
            description="A simple frontend flow designed to become a complete hiring journey once the backend is connected."
            align="center"
          />
          <div className="relative mt-12 grid gap-5 lg:grid-cols-3">
            <div
              className="absolute left-[16.6%] right-[16.6%] top-9 hidden h-px bg-slate-200 dark:bg-white/10 lg:block"
              aria-hidden="true"
            />
            {howItWorks.map((step) => {
              const Icon = howIcons[step.icon] || Sparkles
              return (
                <div key={step.step} className="card relative p-6 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-8 ring-slate-50 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-night-900">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                    Step {step.step}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{step.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* For recruiters strip */}
      <section id="for-recruiters" className="scroll-mt-24 pb-20">
        <div className="container-page">
          <div className="card grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-7 sm:p-10">
              <p className="eyebrow mb-3">Hiring with purpose</p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Recruitment tools that respect the candidate’s time.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
                Post a structured role, compare applicants without spreadsheet chaos and move the right
                people forward. This frontend includes the complete recruiter workspace, from job creation
                to interview scheduling.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: FileCheck2, label: 'Structured job posts' },
                  { icon: Users, label: 'Applicant kanban' },
                  { icon: CalendarDays, label: 'Interview planning' },
                  { icon: TrendingUp, label: 'Hiring analytics' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-medium text-slate-600 dark:border-white/10 dark:text-slate-300"
                  >
                    <Icon className="h-4 w-4 text-brand-600 dark:text-brand-300" />
                    {label}
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <Link to="/recruiter/dashboard" className="btn-primary btn-sm">
                  Explore recruiter workspace <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/recruiter/company" className="btn-ghost btn-sm">
                  Company profile <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="relative hidden overflow-hidden bg-night-950 p-8 lg:block">
              <div className="dot-grid absolute inset-0" aria-hidden="true" />
              <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">Hiring overview</p>
                    <p className="mt-1 font-display text-lg font-bold text-white">490 applicants</p>
                  </div>
                  <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] font-semibold text-emerald-300">
                    +18.4%
                  </span>
                </div>
                <div className="mt-5 flex h-28 items-end gap-2">
                  {[28, 42, 36, 58, 52, 74, 88, 69, 96].map((height, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex-1 rounded-t-md',
                        index === 8 ? 'bg-brand-400' : 'bg-brand-500/35',
                      )}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mt-4 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Product Design Intern</span>
                    <span className="font-semibold text-white">128 applicants</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-brand-400" />
                  </div>
                </div>
              </div>
              <div className="relative mt-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <Avatar name="Ananya Rao" color="violet" size="sm" />
                <div className="flex-1">
                  <p className="text-[10px] font-semibold text-white">Ananya Rao · Shortlisted</p>
                  <p className="text-[9px] text-slate-400">Product Design Intern · 96% sample match</p>
                </div>
                <span className="rounded bg-emerald-400/10 px-1.5 py-1 text-[8px] font-semibold text-emerald-300">
                  Review
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-24 border-t border-slate-200/70 bg-white py-20 dark:border-white/10 dark:bg-night-800/40">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions, answered"
              title="A few things worth knowing"
              description="Clear answers about the platform, the demo and where the backend fits in."
            />
            <div className="mt-7 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                <Star className="h-4 w-4" />
              </span>
              <p className="text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                Still curious? Explore a demo dashboard for each role to see the full frontend.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.q}
                  className={cn(
                    'overflow-hidden rounded-xl border bg-white transition dark:bg-night-800',
                    isOpen
                      ? 'border-brand-200 shadow-sm dark:border-brand-400/30'
                      : 'border-slate-200 dark:border-white/10',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-slate-400 transition duration-200',
                        isOpen && 'rotate-180 text-brand-600 dark:text-brand-300',
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm leading-6 text-slate-500 sm:px-5 dark:text-slate-400">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-night-950 px-6 py-12 text-center sm:px-10 lg:py-16">
            <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              className="absolute left-1/2 top-0 h-52 w-[500px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-brand-200">
                <Sparkles className="h-3 w-3" /> Your next step is closer than it feels
              </span>
              <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-[-0.035em] text-white sm:text-4xl">
                Build the bridge to your first big opportunity.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
                Explore the complete student, recruiter and admin experience in this CareerBridge frontend
                preview.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
                <Link to="/auth/role" className="btn bg-white text-slate-900 hover:bg-slate-100 btn-lg">
                  Create your account <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/jobs" className="btn border border-white/15 text-white hover:bg-white/10 btn-lg">
                  Browse opportunities
                </Link>
              </div>
              <div className="mt-5">
                <DemoNotice compact className="justify-center text-slate-500" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
