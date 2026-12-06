import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Eye,
  Plus,
  Star,
  TrendingUp,
  UserRound,
  Users,
  Video,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import Avatar from '../../components/common/Avatar'
import DemoNotice from '../../components/common/DemoNotice'
import ChartCard from '../../components/charts/ChartCard'
import TrendChart from '../../components/charts/TrendChart'
import DistributionChart from '../../components/charts/DistributionChart'
import BarChartCard from '../../components/charts/BarChartCard'
import FunnelChart from '../../components/charts/FunnelChart'
import { StatCardSkeleton, ChartSkeleton, Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import {
  applicantStatusData,
  applicationTrend,
  candidates,
  currentRecruiter,
  hiringFunnel,
  interviews,
  jobPerformance,
  recruiterActivity,
  recruiterJobs,
  recruiterStats,
} from '../../mocks/recruiter'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const activityTones = {
  application: 'bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300',
  interview: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300',
  shortlist: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300',
  hired: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
}

const activityIcons = {
  application: ClipboardList,
  interview: CalendarDays,
  shortlist: Star,
  hired: CheckCircle2,
}

export default function RecruiterDashboardPage() {
  const loading = useDemoLoading(450)
  const activeJobs = recruiterJobs.filter((job) => job.status === 'Active')
  const upcoming = interviews.filter((interview) => interview.status === 'Upcoming').slice(0, 3)
  const topCandidates = [...candidates].sort((a, b) => b.match - a.match).slice(0, 5)

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-72" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <StatCardSkeleton key={index} />
          ))}
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <ChartSkeleton />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Recruiter overview"
        title={`Good morning, ${currentRecruiter.firstName}`}
        description={`${currentRecruiter.company.name} has ${recruiterStats.activeJobs} active roles and ${recruiterStats.totalApplicants} applicants in this demo pipeline.`}
        actions={
          <>
            <Link to="/recruiter/applicants" className="btn-secondary btn-sm">
              <Users className="h-3.5 w-3.5" /> Review applicants
            </Link>
            <Link to="/recruiter/post-job" className="btn-primary btn-sm">
              <Plus className="h-3.5 w-3.5" /> Post a job
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active jobs"
          value={recruiterStats.activeJobs}
          icon={Briefcase}
          tone="brand"
          change={`${recruiterJobs.length} total roles`}
          changeTone="neutral"
          helper="demo workspace"
        />
        <StatCard
          label="Total applicants"
          value={number(recruiterStats.totalApplicants)}
          icon={Users}
          tone="blue"
          change="+18 this week"
          helper="sample data"
        />
        <StatCard
          label="Shortlisted"
          value={recruiterStats.shortlisted}
          icon={Star}
          tone="violet"
          change="14% conversion"
          helper="across active roles"
        />
        <StatCard
          label="Interviews"
          value={recruiterStats.interviews}
          icon={CalendarDays}
          tone="amber"
          change="Next 10 Dec"
          changeTone="neutral"
          helper="scheduled"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Application momentum"
          description="Applications and shortlisted candidates over the last six months"
          className="xl:col-span-2"
          action={
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              <TrendingUp className="h-3 w-3" /> 31% month-on-month
            </span>
          }
        >
          <TrendChart
            data={applicationTrend}
            xKey="month"
            height={280}
            showLegend
            series={[
              { key: 'applications', label: 'Applications', color: '#4F46E5' },
              { key: 'shortlisted', label: 'Shortlisted', color: '#0EA5E9' },
            ]}
          />
        </ChartCard>

        <DistributionChart
          title="Pipeline by status"
          description="All applicants in this demo workspace"
          data={applicantStatusData}
          centerLabel="Applicants"
          centerValue={recruiterStats.totalApplicants}
          height={232}
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Hiring funnel"
          description="Stage-by-stage conversion from application to offer"
          className="xl:col-span-1"
          action={<span className="text-[10px] text-slate-400">1.6% hire rate</span>}
        >
          <FunnelChart data={hiringFunnel} />
        </ChartCard>

        <BarChartCard
          title="Role performance"
          description="Applicants and shortlists by role"
          data={jobPerformance}
          xKey="name"
          height={260}
          className="xl:col-span-2"
          bars={[
            { key: 'applicants', label: 'Applicants', color: '#4F46E5' },
            { key: 'shortlisted', label: 'Shortlisted', color: '#7C3AED' },
          ]}
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <section className="card xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Top candidates</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Ranked by illustrative role match</p>
            </div>
            <Link to="/recruiter/applicants" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {topCandidates.map((candidate) => (
              <Link
                key={candidate.id}
                to={`/recruiter/applicants/${candidate.id}`}
                className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
              >
                <Avatar name={candidate.name} color={candidate.avatarColor} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
                    {candidate.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {candidate.jobTitle} · {candidate.location}
                  </p>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">{candidate.match}% match</p>
                  <p className="text-[9px] text-slate-400">Applied {formatDate(candidate.appliedAt)}</p>
                </div>
                <StatusBadge status={candidate.status} />
              </Link>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Upcoming interviews</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Next conversations to prepare for</p>
            </div>
            <CalendarDays className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4 space-y-2.5">
            {upcoming.map((interview) => (
              <div
                key={interview.id}
                className="rounded-xl border border-slate-200 p-3 dark:border-white/10"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <Avatar name={interview.candidateName} color={interview.candidateColor} size="xs" />
                    <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {interview.candidateName}
                    </p>
                  </div>
                  <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                    {interview.date === '2026-12-10' ? '10 Dec' : formatDate(interview.date, { year: undefined })}
                  </span>
                </div>
                <p className="mt-1.5 truncate text-[10px] text-slate-500 dark:text-slate-400">{interview.jobTitle}</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                  <Clock3 className="h-3 w-3" /> {interview.time} · {interview.duration} · {interview.mode}
                </p>
              </div>
            ))}
          </div>
          <Link to="/recruiter/interviews" className="btn-secondary btn-sm mt-4 w-full">
            Manage schedule <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <section className="card xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Active job performance</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Live demo listings and their applicant flow</p>
            </div>
            <Link to="/recruiter/jobs" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Manage jobs
            </Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {activeJobs.map((job) => (
              <div key={job.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{job.title}</p>
                  <p className="text-[10px] text-slate-400">
                    {job.type} · {job.workMode} · Closes {formatDate(job.deadline)}
                  </p>
                </div>
                <div className="hidden items-center gap-5 text-center lg:flex">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{job.applicants}</p>
                    <p className="text-[9px] uppercase tracking-wide text-slate-400">Applicants</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{job.shortlisted}</p>
                    <p className="text-[9px] uppercase tracking-wide text-slate-400">Shortlisted</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{job.interviews}</p>
                    <p className="text-[9px] uppercase tracking-wide text-slate-400">Interviews</p>
                  </div>
                </div>
                <Link to="/recruiter/applicants" className="btn-ghost btn-sm">
                  View <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400 dark:border-white/10">
            <Eye className="mr-1 inline h-3 w-3" /> {number(activeJobs.reduce((sum, job) => sum + job.views, 0))}{' '}
            listing views in this demo
          </div>
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Recent activity</h2>
            <Clock3 className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4 space-y-3.5">
            {recruiterActivity.map((item) => {
              const Icon = activityIcons[item.type] || Video
              return (
                <div key={item.id} className="flex gap-3">
                  <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg', activityTones[item.type])}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{item.title}</p>
                    <p className="mt-0.5 text-[10px] leading-4 text-slate-500 dark:text-slate-400">{item.detail}</p>
                    <p className="mt-0.5 text-[9px] text-slate-400">{item.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-5 rounded-xl bg-brand-50/60 p-3 dark:bg-brand-500/5">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-700 dark:text-brand-300">
              <UserRound className="h-3 w-3" /> Recruiter profile strength
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white dark:bg-white/10">
                <div className="h-full w-[84%] rounded-full bg-brand-600" />
              </div>
              <span className="text-[10px] font-bold text-brand-700 dark:text-brand-300">
                {currentRecruiter.profileCompletion}%
              </span>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { to: '/recruiter/post-job', icon: Plus, title: 'Create a role', text: 'Publish a new internship or full-time opening.' },
          { to: '/recruiter/shortlisted', icon: Star, title: 'Review shortlist', text: `${candidates.filter((c) => c.status === 'Shortlisted').length} candidates are ready for the next step.` },
          { to: '/recruiter/interviews', icon: CalendarDays, title: 'Prepare interviews', text: `${upcoming.length} conversations coming up this week.` },
        ].map((action) => (
          <Link
            key={action.title}
            to={action.to}
            className="card card-hover flex items-center gap-3 p-4"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300">
              <action.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">{action.title}</p>
              <p className="mt-0.5 truncate text-[10px] text-slate-400">{action.text}</p>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
          </Link>
        ))}
      </div>

      <DemoNotice className="mt-6">
        Recruiter metrics, candidates and interviews are fictional demonstration records. Connect the Node/Express
        API to populate this workspace with live data.
      </DemoNotice>
    </div>
  )
}
