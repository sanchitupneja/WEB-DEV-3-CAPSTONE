import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardList,
  Clock3,
  Flag,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import DemoNotice from '../../components/common/DemoNotice'
import ChartCard from '../../components/charts/ChartCard'
import TrendChart from '../../components/charts/TrendChart'
import DistributionChart from '../../components/charts/DistributionChart'
import { ChartSkeleton, Skeleton, StatCardSkeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import {
  adminActivity,
  adminCompanies,
  adminStats,
  applicationAnalytics,
  currentAdmin,
  reports,
  roleDistribution,
  topCompanies,
  userGrowth,
  users,
} from '../../mocks/admin'
import { formatDate, number } from '../../utils/format'
import { cn } from '../../utils/cn'

const activityTones = {
  report: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300',
  user: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300',
  company: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300',
  job: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300',
}

const activityIcons = {
  report: Flag,
  user: UserRound,
  company: Building2,
  job: Briefcase,
}

const quickActions = [
  {
    to: '/admin/reports',
    icon: Flag,
    title: 'Moderation queue',
    text: `${reports.filter((report) => report.status !== 'Resolved').length} cases awaiting a decision.`,
  },
  {
    to: '/admin/recruiters',
    icon: BadgeCheck,
    title: 'Verify recruiters',
    text: `${users.filter((user) => user.role === 'Recruiter' && !user.verified).length} accounts need document review.`,
  },
  {
    to: '/admin/analytics',
    icon: TrendingUp,
    title: 'Platform analytics',
    text: 'Review growth, applications and hire conversion.',
  },
]

export default function AdminDashboardPage() {
  const loading = useDemoLoading(450)
  const pendingReports = reports.filter((report) => report.status !== 'Resolved')
  const pendingCompanies = adminCompanies.filter((company) => company.status === 'Pending')
  const highPriority = pendingReports.filter((report) => report.severity === 'High')

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-80" />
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
        eyebrow="Platform overview"
        title={`Good morning, ${currentAdmin.firstName}`}
        description="A single view of growth, moderation and employer activity across the CareerBridge demonstration platform."
        actions={
          <>
            <Link to="/admin/analytics" className="btn-secondary btn-sm">
              <TrendingUp className="h-3.5 w-3.5" /> View analytics
            </Link>
            <Link to="/admin/reports" className="btn-primary btn-sm">
              <Flag className="h-3.5 w-3.5" /> Review reports
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={number(adminStats.totalUsers)}
          icon={Users}
          tone="brand"
          change="+12.4% this month"
          helper="sample data"
        />
        <StatCard
          label="Active jobs"
          value={number(adminStats.activeJobs)}
          icon={Briefcase}
          tone="blue"
          change="+84 this week"
          helper="across all employers"
        />
        <StatCard
          label="Applications"
          value={number(adminStats.applications)}
          icon={ClipboardList}
          tone="violet"
          change="+18.6% month-on-month"
          helper="platform total"
        />
        <StatCard
          label="Open reports"
          value={pendingReports.length}
          icon={Flag}
          tone="rose"
          change={`${highPriority.length} high priority`}
          changeTone="negative"
          helper="needs moderation"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Account growth"
          description="New students and recruiters over the last six months"
          className="xl:col-span-2"
          action={
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              <TrendingUp className="h-3 w-3" /> Healthy acquisition
            </span>
          }
        >
          <TrendChart
            data={userGrowth}
            xKey="month"
            height={280}
            showLegend
            series={[
              { key: 'students', label: 'Students', color: '#4F46E5' },
              { key: 'recruiters', label: 'Recruiters', color: '#2563EB' },
            ]}
          />
        </ChartCard>

        <DistributionChart
          title="Account mix"
          description="Share of students and recruiters"
          data={roleDistribution}
          centerLabel="Accounts"
          centerValue={adminStats.totalUsers}
          height={232}
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Applications and hires"
          description="Platform-wide application volume and confirmed hires"
          className="xl:col-span-2"
          action={<span className="text-[10px] text-slate-400">6-month demo dataset</span>}
        >
          <TrendChart
            data={applicationAnalytics}
            xKey="month"
            height={252}
            showLegend
            series={[
              { key: 'applications', label: 'Applications', color: '#4F46E5' },
              { key: 'hires', label: 'Hires', color: '#10B981' },
            ]}
          />
        </ChartCard>

        <section className="card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Moderation snapshot</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Cases that need a human decision</p>
            </div>
            <ShieldCheck className="h-4 w-4 text-slate-400" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'Open', value: reports.filter((report) => report.status === 'Open').length, tone: 'text-rose-600 dark:text-rose-400' },
              { label: 'In review', value: reports.filter((report) => report.status === 'In Review').length, tone: 'text-amber-600 dark:text-amber-400' },
              { label: 'Resolved', value: reports.filter((report) => report.status === 'Resolved').length, tone: 'text-emerald-600 dark:text-emerald-400' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-slate-50 px-3 py-2.5 text-center dark:bg-white/[0.03]">
                <p className={cn('font-display text-lg font-bold', stat.tone)}>{stat.value}</p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2.5">
            {pendingReports.slice(0, 3).map((report) => (
              <div key={report.id} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {report.reason}
                  </p>
                  <StatusBadge status={report.status} />
                </div>
                <p className="mt-1 truncate text-[10px] text-slate-400">
                  {report.company} · {formatDate(report.date)}
                </p>
              </div>
            ))}
          </div>

          <Link to="/admin/reports" className="btn-secondary btn-sm mt-4 w-full">
            Open moderation queue <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <section className="card xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Top employers</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Ranked by listing activity and application volume</p>
            </div>
            <Link to="/admin/companies" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Manage companies
            </Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {topCompanies.map((company, index) => (
              <div key={company.name} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-500 dark:bg-white/5 dark:text-slate-300">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{company.name}</p>
                  <p className="text-[10px] text-slate-400">
                    {company.jobs} open roles · {number(company.applications)} applications
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{company.conversion}%</p>
                  <p className="text-[9px] uppercase tracking-wide text-slate-400">Hire rate</p>
                </div>
                <Link to={`/admin/companies?q=${encodeURIComponent(company.name)}`} className="btn-ghost btn-sm">
                  View <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400 dark:border-white/10">
            <Building2 className="mr-1 inline h-3 w-3" /> {number(adminStats.companies)} companies and{' '}
            {number(adminStats.recruiters)} recruiters in this demonstration.
          </div>
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Platform activity</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Latest moderation and onboarding events</p>
            </div>
            <Clock3 className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4 space-y-3.5">
            {adminActivity.map((item) => {
              const Icon = activityIcons[item.type] || ShieldCheck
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
          {pendingCompanies.length > 0 && (
            <div className="mt-5 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-400/20 dark:bg-amber-400/5">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                <BadgeCheck className="h-3 w-3" /> {pendingCompanies.length} company verification pending
              </p>
              <p className="mt-1 text-[10px] leading-4 text-amber-700/80 dark:text-amber-300/70">
                {pendingCompanies[0].name} is waiting for registration checks.
              </p>
              <Link
                to="/admin/companies"
                className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-800 hover:underline dark:text-amber-300"
              >
                Review queue <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          )}
        </section>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {quickActions.map((action) => (
          <Link key={action.title} to={action.to} className="card card-hover flex items-center gap-3 p-4">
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
        Platform totals, reports and activity are fictional demonstration records. Connect admin-only API endpoints
        to populate this overview with live data.
      </DemoNotice>
    </div>
  )
}
