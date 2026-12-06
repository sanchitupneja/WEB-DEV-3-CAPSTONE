// Centralised display helpers keep formatting consistent across dashboards.
export function formatDate(value, options = {}) {
  if (!value) return '—'
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(date)
}

export function formatDateTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function getDaysLeft(value) {
  if (!value) return null
  const deadline = new Date(`${value}T23:59:59`)
  const now = new Date()
  return Math.ceil((deadline.getTime() - now.getTime()) / 86400000)
}

export function deadlineLabel(value) {
  const days = getDaysLeft(value)
  if (days === null) return 'No deadline'
  if (days < 0) return 'Closed'
  if (days === 0) return 'Closes today'
  if (days === 1) return 'Closes tomorrow'
  if (days <= 10) return `${days} days left`
  return `Closes ${formatDate(value, { year: undefined })}`
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export function number(value) {
  return new Intl.NumberFormat('en-IN').format(value)
}

export function truncate(value = '', length = 120) {
  return value.length > length ? `${value.slice(0, length).trim()}…` : value
}
