import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  CalendarDays,
  ChartNoAxesColumn,
  ClipboardList,
  Eye,
  FileText,
  Sparkles,
  Star,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import ProgressBar from '../../components/common/ProgressBar'
import StatusBadge from '../../components/common/StatusBadge'
import CompanyLogo from '../../components/common/CompanyLogo'
import Avatar from '../../components/common/Avatar'
import DemoNotice from '../../components/common/DemoNotice'
import { StatCardSkeleton, Skeleton, ChartSkeleton } from '../../components/common/Skeleton'
import ChartCard from '../../components/charts/ChartCard'
import TrendChart from '../../components/charts/TrendChart'
import JobCard from '../../components/cards/JobCard'
import { useApplications } from '../../context/ApplicationsContext'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { jobs } from '../../mocks/jobs'
import { currentStudent, studentStats, applicationTrend, upcomingDeadlines, studentActivity } from '../../mocks/student'
import { APPLICATION_STATUSES } from '../../utils/constants'
import { deadlineLabel, formatDate } from '../../utils/format'
import { cn } from '../../utils/cn'

const activityTones = {
  shortlisted: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300',
  interview: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300',
  viewed: 'bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300',
  applied: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
}

const activityIcons = {
  shortlisted: Star,
  interview: CalendarDays,
  viewed: Eye,
  applied: ClipboardList,
}

const pipelineTones = {
  Applied: 'bg-sky-500',
  'Under Review': 'bg-amber-500',
  Shortlisted: 'bg-violet-500',
  Interview: 'bg-brand-600',
  Selected: 'bg-emerald-500',
  Rejected: 'bg-rose-500',
}

export default function StudentDashboardPage() {
  const loading = useDemoLoading(450)
  const { applications } = useApplications()

  const recommended = jobs
    .filter((job) => !applications.some((application) => application.jobId === job.id))
    .sort((a, b) => b.match - a.match)
    .slice(0, 2)

  const pipeline = APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter((application) => application.status === status).length,
  }))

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
          <Skeleton className="h-72 rounded-2xl lg:col-span-2" />
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="Student overview"
        title={`Welcome back, ${currentStudent.firstName}`}
        description="Here is a focused view of your applications, saved roles and the next actions worth your attention."
        actions={
          <>
            <Link to="/student/jobs" className="btn-secondary btn-sm">
              <Bookmark className="h-3.5 w-3.5" /> Saved roles
            </Link>
            <Link to="/student/jobs" className="btn-primary btn-sm">
              Explore jobs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total applications"
          value={applications.length}
          icon={ClipboardList}
          tone="brand"
          change="+3 this month"
          helper="demo tracker"
        />
        <StatCard
          label="Shortlisted"
          value={studentStats.shortlisted}
          icon={Star}
          tone="violet"
          change="2 active"
          helper="illustrative data"
        />
        <StatCard
          label="Interviews"
          value={studentStats.interviews}
          icon={CalendarDays}
          tone="amber"
          change="Next 10 Dec"
          changeTone="neutral"
          helper="sample schedule"
        />
        <StatCard
          label="Profile views"
          value={studentStats.profileViews}
          icon={Eye}
          tone="emerald"
          change="+24%"
          helper="this month"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Application momentum"
          description="Applications and profile views over the last seven weeks"
          className="xl:col-span-2"
          action={
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              <TrendingUp className="h-3 w-3" /> 3 applications this week
            </span>
          }
        >
          <TrendChart
            data={applicationTrend}
            xKey="week"
            height={260}
            showLegend
            series={[
              { key: 'applications', label: 'Applications', color: '#4F46E5' },
              { key: 'views', label: 'Profile views', color: '#0EA5E9' },
            ]}
          />
        </ChartCard>

        <section className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Application pipeline</h2>
            <ChartNoAxesColumn className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Current demo application statuses</p>
          <div className="mt-5 space-y-4">
            {pipeline.map((item) => (
              <div key={item.status}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <span className={cn('h-2 w-2 rounded-full', pipelineTones[item.status])} /> {item.status}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">{item.count}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                  <div
                    className={cn('h-full rounded-full', pipelineTones[item.status])}
                    style={{ width: `${Math.max(4, (item.count / Math.max(applications.length, 1)) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <Link to="/student/applications" className="btn-secondary btn-sm mt-5 w-full">
            View all applications <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <section className="card xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Recent applications</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">The latest roles in your demo tracker</p>
            </div>
            <Link to="/student/applications" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {applications.slice(0, 4).map((application) => (
              <Link
                key={application.id}
                to="/student/applications"
                className="group flex items-center gap-3.5 px-5 py-4 transition hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
              >
                <CompanyLogo company={application.company} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
                    {application.jobTitle}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {application.company.name} · Applied {formatDate(application.appliedAt)}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <StatusBadge status={application.status} />
                  <p className="mt-1.5 hidden text-[10px] text-slate-400 sm:block">{application.match}% match</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Upcoming deadlines</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Saved or recommended sample roles</p>
            </div>
            <CalendarDays className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4 space-y-2.5">
            {upcomingDeadlines.map((item) => (
              <Link
                key={item.id}
                to={`/student/jobs/${item.jobId}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-200 hover:bg-brand-50/30 dark:border-white/10 dark:hover:border-brand-400/30 dark:hover:bg-brand-500/5"
              >
                <span
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[10px] font-bold',
                    item.saved
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                      : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                  )}
                >
                  {item.company.slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-slate-800 dark:text-slate-200">{item.title}</span>
                  <span className="block truncate text-[10px] text-slate-400">{item.company}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-[10px] font-semibold text-amber-600 dark:text-amber-400">{deadlineLabel(item.deadline)}</span>
                  <span className="block text-[9px] text-slate-400">{formatDate(item.deadline, { year: undefined })}</span>
                </span>
              </Link>
            ))}
          </div>
          <Link to="/student/saved" className="btn-secondary btn-sm mt-4 w-full">
            Manage saved jobs <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Recommended for you</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Based on the skills in your demo profile</p>
            </div>
            <Link to="/student/jobs" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              See all
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {recommended.map((job) => (
              <JobCard key={job.id} job={job} detailBase="/student/jobs" />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <section className="card p-5">
            <div className="flex items-center gap-3">
              <Avatar name={currentStudent.name} color={currentStudent.avatarColor} size="lg" />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">{currentStudent.name}</p>
                <p className="mt-0.5 line-clamp-2 text-[10px] leading-4 text-slate-500 dark:text-slate-400">{currentStudent.headline}</p>
              </div>
            </div>
            <ProgressBar value={currentStudent.profileCompletion} label="Profile strength" showValue className="mt-4" />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {currentStudent.skills.slice(0, 5).map((skill) => (
                <span key={skill} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  {skill}
                </span>
              ))}
              <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500 dark:bg-white/5 dark:text-slate-400">
                +{currentStudent.skills.length - 5}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link to="/student/profile" className="btn-secondary btn-sm">
                <UserRound className="h-3.5 w-3.5" /> Profile
              </Link>
              <Link to="/student/resume" className="btn-secondary btn-sm">
                <FileText className="h-3.5 w-3.5" /> Resume
              </Link>
            </div>
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Recent activity</h2>
              <Bell className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-4 space-y-3.5">
              {studentActivity.map((item) => {
                const Icon = activityIcons[item.type] || Sparkles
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
            <Link to="/student/notifications" className="mt-4 flex items-center justify-center gap-1 text-[10px] font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Open notifications <ArrowUpRight className="h-3 w-3" />
            </Link>
          </section>
        </div>
      </div>

      <DemoNotice className="mt-6" />
    </div>
  )
}
