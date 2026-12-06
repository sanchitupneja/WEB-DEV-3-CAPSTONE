import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Bookmark,
  Check,
  Filter,
  GraduationCap,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import JobCard from '../../components/cards/JobCard'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/common/EmptyState'
import DemoNotice from '../../components/common/DemoNotice'
import Pagination from '../../components/common/Pagination'
import { JobCardSkeleton } from '../../components/common/Skeleton'
import { useSavedJobs } from '../../context/SavedJobsContext'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { jobs } from '../../mocks/jobs'
import { EXPERIENCE_LEVELS, JOB_TYPES, SALARY_FILTERS, SKILL_OPTIONS, SORT_OPTIONS, WORK_MODES } from '../../utils/constants'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 6

function toggleValue(list, value) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

function matchesSalary(job, salaryFilter) {
  if (salaryFilter === 'any') return true
  if (salaryFilter === 'stipend-20k') return job.salaryPeriod === 'month' && job.salaryMax >= 20000
  if (salaryFilter === '5-10') return job.salaryPeriod === 'year' && job.salaryMin >= 5 && job.salaryMin < 10
  if (salaryFilter === '10-20') return job.salaryPeriod === 'year' && job.salaryMin >= 10 && job.salaryMin < 20
  if (salaryFilter === '20-plus') return job.salaryPeriod === 'year' && job.salaryMin >= 20
  return true
}

function FilterPanel({
  keyword,
  setKeyword,
  location,
  setLocation,
  jobType,
  setJobType,
  workMode,
  setWorkMode,
  experience,
  setExperience,
  salary,
  setSalary,
  selectedSkills,
  setSelectedSkills,
  internshipsOnly,
  clearFilters,
  activeCount,
}) {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-white/10">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-400" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Filters</h2>
          {activeCount > 0 && (
            <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[9px] font-bold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
              {activeCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={clearFilters}
          className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 transition hover:text-brand-600 dark:hover:text-brand-300"
        >
          <RotateCcw className="h-3 w-3" /> Clear all
        </button>
      </div>

      <div className="space-y-5 py-5">
        <div>
          <label htmlFor="filter-keyword" className="label text-xs">
            Keywords
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              id="filter-keyword"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Role, company or skill"
              className="input py-2 pl-9 text-xs"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-location" className="label text-xs">
            Location
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              id="filter-location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="City or remote"
              className="input py-2 pl-9 text-xs"
            />
          </div>
        </div>

        {!internshipsOnly && (
          <fieldset>
            <legend className="label text-xs">Opportunity type</legend>
            <div className="space-y-2">
              {JOB_TYPES.map((type) => (
                <label key={type} className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={jobType.includes(type)}
                    onChange={() => setJobType(toggleValue(jobType, type))}
                    className="h-3.5 w-3.5 rounded border-slate-300 accent-brand-600"
                  />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend className="label text-xs">Work mode</legend>
          <div className="space-y-2">
            {WORK_MODES.map((mode) => (
              <label key={mode} className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={workMode.includes(mode)}
                  onChange={() => setWorkMode(toggleValue(workMode, mode))}
                  className="h-3.5 w-3.5 rounded border-slate-300 accent-brand-600"
                />
                {mode}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="filter-experience" className="label text-xs">
            Experience
          </label>
          <select
            id="filter-experience"
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
            className="select py-2 text-xs"
          >
            <option value="any">Any experience</option>
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-salary" className="label text-xs">
            Salary or stipend
          </label>
          <select
            id="filter-salary"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            className="select py-2 text-xs"
          >
            {SALARY_FILTERS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="label text-xs">Skills</legend>
          <div className="flex flex-wrap gap-1.5">
            {SKILL_OPTIONS.map((skill) => {
              const active = selectedSkills.includes(skill)
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setSelectedSkills(toggleValue(selectedSkills, skill))}
                  aria-pressed={active}
                  className={cn(
                    'rounded-lg border px-2 py-1.5 text-[10px] font-medium transition',
                    active
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-slate-200 text-slate-500 hover:border-brand-200 hover:text-brand-700 dark:border-white/10 dark:text-slate-400 dark:hover:border-brand-400/30 dark:hover:text-brand-300',
                  )}
                >
                  {skill}
                </button>
              )
            })}
          </div>
        </fieldset>
      </div>
    </div>
  )
}

export default function JobDiscoverPage({ mode = 'public', internshipsOnly = false }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [keyword, setKeyword] = useState(searchParams.get('q') || '')
  const [location, setLocation] = useState(searchParams.get('location') || '')
  const [companyFilter, setCompanyFilter] = useState(searchParams.get('company') || '')
  const [jobType, setJobType] = useState(internshipsOnly ? ['Internship'] : [])
  const [workMode, setWorkMode] = useState([])
  const [experience, setExperience] = useState('any')
  const [salary, setSalary] = useState('any')
  const [selectedSkills, setSelectedSkills] = useState([])
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const loading = useDemoLoading(500)
  const { savedCount } = useSavedJobs()
  const isStudent = mode === 'student'
  const detailBase = isStudent ? '/student/jobs' : '/jobs'

  useEffect(() => {
    setKeyword(searchParams.get('q') || '')
    setLocation(searchParams.get('location') || '')
    setCompanyFilter(searchParams.get('company') || '')
    setPage(1)
  }, [searchParams])

  useEffect(() => {
    setPage(1)
  }, [keyword, location, companyFilter, jobType, workMode, experience, salary, selectedSkills, sort])

  const clearFilters = () => {
    setKeyword('')
    setLocation('')
    setCompanyFilter('')
    setJobType(internshipsOnly ? ['Internship'] : [])
    setWorkMode([])
    setExperience('any')
    setSalary('any')
    setSelectedSkills([])
    setSort('recent')
    setPage(1)
    setSearchParams({}, { replace: true })
  }

  const filteredJobs = useMemo(() => {
    let results = jobs.filter((job) => {
      if (internshipsOnly && job.type !== 'Internship') return false
      if (companyFilter && job.company.name !== companyFilter) return false
      if (keyword.trim()) {
        const term = keyword.trim().toLowerCase()
        const haystack = [job.title, job.company.name, job.location, job.type, job.workMode, ...job.skills]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(term)) return false
      }
      if (location.trim() && !job.location.toLowerCase().includes(location.trim().toLowerCase())) return false
      if (!internshipsOnly && jobType.length && !jobType.includes(job.type)) return false
      if (workMode.length && !workMode.includes(job.workMode)) return false
      if (experience !== 'any' && job.experience !== experience) return false
      if (!matchesSalary(job, salary)) return false
      if (selectedSkills.length && !selectedSkills.some((skill) => job.skills.includes(skill))) return false
      return true
    })

    results = [...results].sort((a, b) => {
      if (sort === 'deadline') return new Date(a.deadline) - new Date(b.deadline)
      if (sort === 'match') return b.match - a.match
      if (sort === 'salary') {
        const annual = (job) => job.salaryMax * (job.salaryPeriod === 'month' ? 12 : 1)
        return annual(b) - annual(a)
      }
      return new Date(b.postedAt) - new Date(a.postedAt)
    })

    return results
  }, [
    internshipsOnly,
    companyFilter,
    keyword,
    location,
    jobType,
    workMode,
    experience,
    salary,
    selectedSkills,
    sort,
  ])

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE))
  const paginatedJobs = filteredJobs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const activeCount =
    (keyword ? 1 : 0) +
    (location ? 1 : 0) +
    (companyFilter ? 1 : 0) +
    (internshipsOnly ? 0 : jobType.length) +
    workMode.length +
    (experience !== 'any' ? 1 : 0) +
    (salary !== 'any' ? 1 : 0) +
    selectedSkills.length

  const activeChips = [
    companyFilter && { key: 'company', label: companyFilter, clear: () => setCompanyFilter('') },
    ...workMode.map((modeName) => ({
      key: `mode-${modeName}`,
      label: modeName,
      clear: () => setWorkMode((current) => current.filter((item) => item !== modeName)),
    })),
    ...selectedSkills.map((skill) => ({
      key: `skill-${skill}`,
      label: skill,
      clear: () => setSelectedSkills((current) => current.filter((item) => item !== skill)),
    })),
    !internshipsOnly && jobType.length
      ? {
          key: 'types',
          label: jobType.join(', '),
          clear: () => setJobType([]),
        }
      : null,
    experience !== 'any' && {
      key: 'experience',
      label: experience,
      clear: () => setExperience('any'),
    },
    salary !== 'any' && {
      key: 'salary',
      label: SALARY_FILTERS.find((option) => option.value === salary)?.label,
      clear: () => setSalary('any'),
    },
  ].filter(Boolean)

  const filterProps = {
    keyword,
    setKeyword,
    location,
    setLocation,
    jobType,
    setJobType,
    workMode,
    setWorkMode,
    experience,
    setExperience,
    salary,
    setSalary,
    selectedSkills,
    setSelectedSkills,
    internshipsOnly,
    clearFilters,
    activeCount,
  }

  return (
    <div className={mode === 'public' ? 'container-page py-10 lg:py-14' : ''}>
      {isStudent ? (
        <PageHeader
          eyebrow={internshipsOnly ? 'Internship discovery' : 'Opportunity discovery'}
          title={internshipsOnly ? 'Find an internship that stretches you' : 'Explore roles that fit your direction'}
          description={
            internshipsOnly
              ? 'Paid internships selected for students and recent graduates. Filter by skills, work mode and stipend.'
              : 'Search fictional opportunities across engineering, design, data and more. Every listing is demonstration data.'
          }
          actions={
            <Link to="/student/saved" className="btn-secondary btn-sm">
              <Bookmark className="h-3.5 w-3.5" /> Saved jobs
              <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                {savedCount}
              </span>
            </Link>
          }
        />
      ) : (
        <div className="mb-8 max-w-3xl">
          <p className="eyebrow mb-2">{internshipsOnly ? 'Internships' : 'Opportunity explorer'}</p>
          <h1 className="text-balance font-display text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-[38px] dark:text-white">
            {internshipsOnly ? 'Internships worth your first step' : 'Find work that fits your next chapter'}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
            Explore curated internships and early-career roles. Use focused filters to compare work mode,
            compensation, skills and experience.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5" /> {jobs.length} sample opportunities
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Fictional companies
            </span>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[264px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-[96px] p-5">
            <FilterPanel {...filterProps} />
            <DemoNotice className="mt-3" compact />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="card mb-4 p-3 sm:p-4">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  type="search"
                  placeholder="Search role, company, skill…"
                  className="input py-2.5 pl-10 text-sm"
                  aria-label="Search opportunities"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFiltersOpen((open) => !open)}
                  className="btn-secondary btn-sm lg:hidden"
                >
                  <Filter className="h-3.5 w-3.5" /> Filters
                  {activeCount > 0 && (
                    <span className="rounded-full bg-brand-600 px-1.5 text-[9px] text-white">{activeCount}</span>
                  )}
                </button>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="select w-auto min-w-[142px] py-2 text-xs"
                  aria-label="Sort opportunities"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filtersOpen && (
              <div className="mt-3 border-t border-slate-100 pt-4 lg:hidden dark:border-white/10">
                <FilterPanel {...filterProps} />
              </div>
            )}
          </div>

          {activeChips.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Active</span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[10px] font-medium text-brand-700 transition hover:bg-brand-100 dark:border-brand-400/20 dark:bg-brand-500/10 dark:text-brand-300"
                >
                  {chip.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearFilters}
                className="ml-1 text-[10px] font-semibold text-slate-400 underline-offset-2 hover:text-rose-500 hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {loading ? (
                'Finding opportunities…'
              ) : (
                <>
                  Showing <strong className="font-semibold text-slate-800 dark:text-slate-200">{filteredJobs.length}</strong>{' '}
                  {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'}
                  {selectedSkills.length ? ' matching selected skills' : ''}
                </>
              )}
            </p>
            <p className="hidden text-[10px] text-slate-400 sm:block">Sample data · Frontend demo</p>
          </div>

          {loading ? (
            <div className="grid gap-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <JobCardSkeleton key={index} />
              ))}
            </div>
          ) : paginatedJobs.length > 0 ? (
            <>
              <div className="grid gap-4">
                {paginatedJobs.map((job) => (
                  <JobCard key={job.id} job={job} detailBase={detailBase} />
                ))}
              </div>
              <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-[11px] text-slate-400">
                  Page {page} of {totalPages} · {filteredJobs.length} results
                </p>
                <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </>
          ) : (
            <div className="card p-4">
              <EmptyState
                icon={SearchX}
                title="No opportunities match those filters"
                description="Try broadening your search, removing a skill filter or checking a different work mode."
                action={
                  <button type="button" className="btn-primary btn-sm" onClick={clearFilters}>
                    <RotateCcw className="h-3.5 w-3.5" /> Clear all filters
                  </button>
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
