export const APPLICATION_STATUSES = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Interview',
  'Selected',
  'Rejected',
]

// Classes are written out in full so Tailwind includes them in the production build.
export const STATUS_STYLES = {
  Applied: 'bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300',
  'Under Review': 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
  Shortlisted: 'bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300',
  Interview: 'bg-brand-50 text-brand-700 dark:bg-brand-400/10 dark:text-brand-300',
  Selected: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300',
  Rejected: 'bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300',
  Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300',
  Verified: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300',
  Pending: 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
  Suspended: 'bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300',
  Draft: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
  Paused: 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
  Closed: 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400',
  Resolved: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300',
  Open: 'bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300',
  'In Review': 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
}

export const STATUS_DOTS = {
  Applied: 'bg-sky-500',
  'Under Review': 'bg-amber-500',
  Shortlisted: 'bg-violet-500',
  Interview: 'bg-brand-500',
  Selected: 'bg-emerald-500',
  Rejected: 'bg-rose-500',
  Active: 'bg-emerald-500',
  Paused: 'bg-amber-500',
  Closed: 'bg-slate-400',
  Draft: 'bg-slate-400',
  Suspended: 'bg-rose-500',
  Verified: 'bg-emerald-500',
  Pending: 'bg-amber-500',
}

export const COMPANY_COLORS = {
  indigo: {
    solid: 'bg-indigo-600',
    soft: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    border: 'border-indigo-200 dark:border-indigo-500/30',
    hex: '#4F46E5',
  },
  blue: {
    solid: 'bg-blue-600',
    soft: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-500/30',
    hex: '#2563EB',
  },
  violet: {
    solid: 'bg-violet-600',
    soft: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-500/30',
    hex: '#7C3AED',
  },
  emerald: {
    solid: 'bg-emerald-600',
    soft: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-500/30',
    hex: '#059669',
  },
  amber: {
    solid: 'bg-amber-500',
    soft: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-500/30',
    hex: '#F59E0B',
  },
  rose: {
    solid: 'bg-rose-600',
    soft: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-500/30',
    hex: '#E11D48',
  },
  cyan: {
    solid: 'bg-cyan-600',
    soft: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300',
    border: 'border-cyan-200 dark:border-cyan-500/30',
    hex: '#0891B2',
  },
  orange: {
    solid: 'bg-orange-500',
    soft: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
    border: 'border-orange-200 dark:border-orange-500/30',
    hex: '#F97316',
  },
  teal: {
    solid: 'bg-teal-600',
    soft: 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300',
    border: 'border-teal-200 dark:border-teal-500/30',
    hex: '#0D9488',
  },
}

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time', 'Contract']
export const WORK_MODES = ['Remote', 'Hybrid', 'On-site']
export const EXPERIENCE_LEVELS = ['Fresher', '0–1 years', '1–3 years', '3–5 years']

export const SALARY_FILTERS = [
  { value: 'any', label: 'Any compensation' },
  { value: 'stipend-20k', label: 'Stipend ₹20k+ / month' },
  { value: '5-10', label: '₹5–10 LPA' },
  { value: '10-20', label: '₹10–20 LPA' },
  { value: '20-plus', label: '₹20+ LPA' },
]

export const SORT_OPTIONS = [
  { value: 'recent', label: 'Most recent' },
  { value: 'deadline', label: 'Closing soon' },
  { value: 'match', label: 'Best match' },
  { value: 'salary', label: 'Highest salary' },
]

export const SKILL_OPTIONS = [
  'React',
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Python',
  'SQL',
  'Figma',
  'UI Design',
  'Data Analysis',
  'Machine Learning',
  'Marketing',
  'Communication',
]

export const CHART_COLORS = ['#4F46E5', '#2563EB', '#7C3AED', '#0EA5E9', '#10B981', '#F59E0B', '#F43F5E']
