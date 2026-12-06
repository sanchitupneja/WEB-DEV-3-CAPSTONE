import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  ClipboardList,
  Download,
  Percent,
  TrendingUp,
  Users,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import DemoNotice from '../../components/common/DemoNotice'
import ProgressBar from '../../components/common/ProgressBar'
import ChartCard from '../../components/charts/ChartCard'
import TrendChart from '../../components/charts/TrendChart'
import BarChartCard from '../../components/charts/BarChartCard'
import DistributionChart from '../../components/charts/DistributionChart'
import { ChartSkeleton, Skeleton, StatCardSkeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import {
  adminCompanies,
  adminJobs,
  adminStats,
  applicationAnalytics,
  reports,
  roleDistribution,
  topCompanies,
  userGrowth,
} from '../../mocks/admin'
import { CHART_COLORS } from '../../utils/constants'
import { number } from '../../utils/format'

const ranges = [
  { value: '3m', label: 'Last 3 months' },
  { value: '6m', label: 'Last 6 months' },
]

export default function AdminAnalyticsPage() {
  const loading = useDemoLoading(450)
  const [range, setRange] = useState('6m')

  const months = range === '3m' ? 3 : 6
  const growthData = userGrowth.slice(-months)
  const applicationData = applicationAnalytics.slice(-months)

  const totals = useMemo(() => {
    const applications = applicationData.reduce((sum, item) => sum + item.applications, 0)
    const hires = applicationData.reduce((sum, item) => sum + item.hires, 0)
    const newStudents = growthData.reduce((sum, item) => sum + item.students, 0)
    const newRecruiters = growthData.reduce((sum, item) => sum + item.recruiters, 0)
    return {
      applications,
      hires,
      newStudents,
      newRecruiters,
      conversion: applications ? ((hires / applications) * 100).toFixed(1) : '0.0',
    }
  }, [applicationData, growthData])

  const opportunityMix = useMemo(() => {
    const counts = adminJobs.reduce((acc, job) => {
      acc[job.type] = (acc[job.type] || 0) + 1
      return acc
    }, {})
    return Object.entries(counts).map(([name, value], index) => ({
      name,
      value,
      color: CHART_COLORS[index % CHART_COLORS.length],
    }))
  }, [])

  const openReports = reports.filter((report) => report.status !== 'Resolved').length

  function exportReport() {
    const rows = [
      ['Month', 'New students', 'New recruiters', 'Applications', 'Hires'],
      ...applicationData.map((item, index) => [
        item.month,
        growthData[index]?.students ?? '',
        growthData[index]?.recruiters ?? '',
        item.applications,
        item.hires,
      ]),
    ]
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'careerbridge-analytics-demo.csv'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Demo analytics export prepared')
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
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
        eyebrow="Platform insight"
        title="Analytics"
        description="Understand acquisition, application volume and hiring conversion across the CareerBridge demonstration platform."
        actions={
          <>
            <select
              value={range}
              onChange={(event) => setRange(event.target.value)}
              className="select btn-sm w-40 py-2"
              aria-label="Select analytics range"
            >
              {ranges.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button type="button" className="btn-primary btn-sm" onClick={exportReport}>
              <Download className="h-3.5 w-3.5" /> Export
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="New students"
          value={number(totals.newStudents)}
          icon={Users}
          tone="brand"
          change={`${range === '3m' ? '3' : '6'}-month cohort`}
          changeTone="neutral"
          helper="demo acquisition"
        />
        <StatCard
          label="Applications"
          value={number(totals.applications)}
          icon={ClipboardList}
          tone="blue"
          change={`${number(totals.newRecruiters)} new recruiters`}
          helper="in selected range"
        />
        <StatCard
          label="Confirmed hires"
          value={number(totals.hires)}
          icon={Building2}
          tone="emerald"
          change={`${totals.conversion}% conversion`}
          helper="application to hire"
        />
        <StatCard
          label="Open reports"
          value={openReports}
          icon={Percent}
          tone="rose"
          change={`${reports.filter((report) => report.severity === 'High' && report.status !== 'Resolved').length} high priority`}
          changeTone="negative"
          helper="trust and safety"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Account acquisition"
          description="New student and recruiter accounts by month"
          className="xl:col-span-2"
          action={
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              <TrendingUp className="h-3 w-3" /> {number(totals.newStudents + totals.newRecruiters)} new accounts
            </span>
          }
        >
          <TrendChart
            data={growthData}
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
          description="Total platform accounts in the demo"
          data={roleDistribution}
          centerLabel="Accounts"
          centerValue={adminStats.totalUsers}
          height={232}
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <BarChartCard
          title="Applications and hires"
          description="Monthly volume with confirmed hires"
          data={applicationData}
          xKey="month"
          height={270}
          className="xl:col-span-2"
          bars={[
            { key: 'applications', label: 'Applications', color: '#4F46E5' },
            { key: 'hires', label: 'Hires', color: '#10B981' },
          ]}
        />

        <DistributionChart
          title="Opportunity mix"
          description="Listing types in the moderation sample"
          data={opportunityMix}
          centerLabel="Listings"
          height={232}
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <section className="card xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Employer performance</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Hire conversion for the most active companies</p>
            </div>
            <Building2 className="h-4 w-4 text-slate-400" />
          </div>
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {topCompanies.map((company, index) => (
              <div key={company.name} className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-500 dark:bg-white/5 dark:text-slate-300">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{company.name}</p>
                    <p className="text-[10px] text-slate-400">
                      {company.jobs} open roles · {number(company.applications)} applications
                    </p>
                  </div>
                  <div className="w-24 text-right">
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{company.conversion}%</p>
                    <p className="text-[9px] uppercase tracking-wide text-slate-400">Hire rate</p>
                  </div>
                </div>
                <ProgressBar
                  value={Math.min(100, company.conversion * 8)}
                  size="sm"
                  tone={company.conversion >= 8 ? 'emerald' : 'brand'}
                  className="mt-2"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Platform health</h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Derived indicators from the current demonstration totals
          </p>

          <div className="mt-4 space-y-4">
            {[
              {
                label: 'Hire conversion',
                value: Number(((adminStats.hires / adminStats.applications) * 100).toFixed(1)),
                display: `${((adminStats.hires / adminStats.applications) * 100).toFixed(1)}%`,
                tone: 'emerald',
              },
              {
                label: 'Applications per active role',
                value: Math.min(100, Math.round((adminStats.applications / adminStats.activeJobs) * 2)),
                display: (adminStats.applications / adminStats.activeJobs).toFixed(1),
                tone: 'brand',
              },
              {
                label: 'Verified company coverage',
                value: Math.round(
                  (adminCompanies.filter((company) => company.verified).length / adminCompanies.length) * 100,
                ),
                display: `${Math.round(
                  (adminCompanies.filter((company) => company.verified).length / adminCompanies.length) * 100,
                )}%`,
                tone: 'blue',
              },
              {
                label: 'Resolved report rate',
                value: Math.round(
                  (reports.filter((report) => report.status === 'Resolved').length / reports.length) * 100,
                ),
                display: `${Math.round(
                  (reports.filter((report) => report.status === 'Resolved').length / reports.length) * 100,
                )}%`,
                tone: 'amber',
              },
            ].map((metric) => (
              <div key={metric.label}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{metric.label}</p>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">{metric.display}</p>
                </div>
                <ProgressBar value={metric.value} tone={metric.tone} size="sm" />
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-3 text-[10px] leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
            <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            {number(adminStats.activeJobs)} active roles across {number(adminStats.companies)} companies in the demo
            dataset.
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-brand-100 bg-brand-50/60 px-3.5 py-3 dark:border-brand-400/20 dark:bg-brand-500/5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                Full report
              </p>
              <p className="mt-0.5 text-[10px] text-brand-700/70 dark:text-brand-300/70">
                Download the selected range as CSV
              </p>
            </div>
            <button type="button" className="btn-primary btn-sm" onClick={exportReport}>
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          {
            label: 'Students',
            value: number(adminStats.students),
            helper: 'Seek internships and early-career roles',
          },
          {
            label: 'Recruiters',
            value: number(adminStats.recruiters),
            helper: 'Manage employers and hiring pipelines',
          },
          {
            label: 'Companies',
            value: number(adminStats.companies),
            helper: 'Verified and pending employer profiles',
          },
        ].map((item) => (
          <div key={item.label} className="card flex items-center gap-3 p-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{item.label}</p>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{item.value}</p>
              <p className="text-[10px] text-slate-400">{item.helper}</p>
            </div>
          </div>
        ))}
      </div>

      <DemoNotice className="mt-6">
        These charts use static demonstration data. Connect analytics endpoints to replace them with live platform
        metrics and add date-range aggregation on the server.
      </DemoNotice>
    </div>
  )
}
