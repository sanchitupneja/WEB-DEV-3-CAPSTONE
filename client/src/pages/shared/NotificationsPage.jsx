import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  ArrowUpRight,
  Bell,
  BellOff,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCheck,
  ClipboardList,
  Clock3,
  Flag,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UserRound,
  Users,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/common/EmptyState'
import DemoNotice from '../../components/common/DemoNotice'
import { Skeleton } from '../../components/common/Skeleton'
import { useDemoLoading } from '../../hooks/useDemoLoading'
import { adminNotifications, recruiterNotifications, studentNotifications } from '../../mocks/notifications'
import { cn } from '../../utils/cn'

const datasets = {
  student: {
    eyebrow: 'Your updates',
    title: 'Notifications',
    description: 'Application progress, interview invitations and reminders from your student workspace.',
    items: studentNotifications,
  },
  recruiter: {
    eyebrow: 'Hiring updates',
    title: 'Notifications',
    description: 'New applications, interview confirmations and hiring activity from your recruitment pipeline.',
    items: recruiterNotifications,
  },
  admin: {
    eyebrow: 'Platform updates',
    title: 'Notifications',
    description: 'Moderation reports, verification requests and platform activity that need attention.',
    items: adminNotifications,
  },
}

const typeMeta = {
  application: { icon: ClipboardList, tone: 'bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300' },
  interview: { icon: CalendarDays, tone: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300' },
  deadline: { icon: Clock3, tone: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300' },
  profile: { icon: UserRound, tone: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300' },
  shortlist: { icon: Star, tone: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300' },
  candidate: { icon: UserRound, tone: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300' },
  hiring: { icon: Users, tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300' },
  report: { icon: Flag, tone: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300' },
  verification: { icon: ShieldCheck, tone: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300' },
  company: { icon: Building2, tone: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300' },
  job: { icon: Briefcase, tone: 'bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300' },
  system: { icon: Sparkles, tone: 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300' },
}

const fallbackMeta = { icon: Bell, tone: 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300' }

export default function NotificationsPage({ role = 'student' }) {
  const loading = useDemoLoading(320)
  const meta = datasets[role] || datasets.student
  const [notifications, setNotifications] = useState(meta.items)
  const [filter, setFilter] = useState('all')

  const unreadCount = notifications.filter((item) => !item.read).length
  const filtered = useMemo(
    () => notifications.filter((item) => (filter === 'unread' ? !item.read : true)),
    [filter, notifications],
  )

  function markAllRead() {
    if (unreadCount === 0) {
      toast('Everything is already read')
      return
    }
    setNotifications((current) => current.map((item) => ({ ...item, read: true })))
    toast.success('All notifications marked as read')
  }

  function markRead(id) {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item)),
    )
  }

  function remove(id) {
    setNotifications((current) => current.filter((item) => item.id !== id))
    toast('Notification removed')
  }

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-24 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={meta.eyebrow}
        title={meta.title}
        description={meta.description}
        actions={
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck className="h-3.5 w-3.5" /> Mark all as read
          </button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5" role="tablist" aria-label="Filter notifications">
          {[
            { value: 'all', label: 'All', count: notifications.length },
            { value: 'unread', label: 'Unread', count: unreadCount },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={filter === tab.value}
              onClick={() => setFilter(tab.value)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition',
                filter === tab.value
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-night-900'
                  : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:text-white',
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                  filter === tab.value
                    ? 'bg-white/20 dark:bg-night-900/10'
                    : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300',
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
        <p className="text-[11px] text-slate-400">
          {unreadCount === 0 ? 'You are all caught up' : `${unreadCount} unread update${unreadCount === 1 ? '' : 's'}`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-5"
          icon={filter === 'unread' ? BellOff : Bell}
          title={filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          description={
            filter === 'unread'
              ? 'You have read every update in this demo. Switch to All to review past notifications.'
              : 'Updates about your activity will appear here once the backend notification service is connected.'
          }
        />
      ) : (
        <div className="mt-5 space-y-2.5">
          {filtered.map((notification) => {
            const metaItem = typeMeta[notification.type] || fallbackMeta
            const Icon = metaItem.icon
            return (
              <article
                key={notification.id}
                className={cn(
                  'card group flex items-start gap-3.5 p-4 transition sm:p-5',
                  !notification.read && 'border-brand-200/80 bg-brand-50/30 dark:border-brand-400/20 dark:bg-brand-500/[0.04]',
                )}
              >
                <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', metaItem.tone)}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2">
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {notification.title}
                    </h2>
                    {!notification.read && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />}
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{notification.message}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="text-[10px] text-slate-400">{notification.time}</span>
                    <Link
                      to={notification.link}
                      onClick={() => markRead(notification.id)}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-600 hover:underline dark:text-brand-300"
                    >
                      Open <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col gap-1">
                  {!notification.read && (
                    <button
                      type="button"
                      onClick={() => markRead(notification.id)}
                      className="icon-btn h-7 w-7 border-0 bg-transparent dark:bg-transparent"
                      aria-label="Mark notification as read"
                      title="Mark as read"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(notification.id)}
                    className="icon-btn h-7 w-7 border-0 bg-transparent text-slate-400 hover:text-rose-500 dark:bg-transparent dark:hover:text-rose-400"
                    aria-label="Remove notification"
                    title="Remove notification"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <DemoNotice className="mt-6">
        Notification actions are local to this session. Backend integration should provide per-user read state
        and delivery preferences.
      </DemoNotice>
    </div>
  )
}
