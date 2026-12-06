import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Bell,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  Search,
  Settings,
  UserRound,
} from 'lucide-react'
import Avatar from '../common/Avatar'
import ThemeToggle from '../common/ThemeToggle'
import GlobalSearch from './GlobalSearch'
import { navigation, roleNotifications, workspaceMeta } from '../../utils/navigation'
import { cn } from '../../utils/cn'

export default function Topbar({ role, onMenu }) {
  const meta = workspaceMeta[role]
  const { pathname } = useLocation()
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const profileRef = useRef(null)

  const flatItems = navigation[role].flatMap((section) => section.items)
  const activeItem =
    flatItems.find((item) => pathname === item.to) ||
    flatItems
      .filter((item) => !item.end && pathname.startsWith(`${item.to}/`))
      .sort((a, b) => b.to.length - a.to.length)[0]

  useEffect(() => {
    setProfileOpen(false)
  }, [pathname])

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-night-900/85">
        <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onMenu}
            className="icon-btn shrink-0 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden min-w-0 sm:block">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
              <span>{meta.title}</span>
              <ChevronRight className="h-3 w-3" />
              <span className="truncate">{activeItem?.label || 'Overview'}</span>
            </div>
            <p className="mt-0.5 truncate font-display text-sm font-bold text-slate-900 dark:text-white">
              {activeItem?.label || 'Overview'}
            </p>
          </div>

          <div className="ml-auto flex flex-1 items-center justify-end gap-2 sm:justify-center">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition hover:border-slate-300 hover:text-slate-700 md:w-full md:max-w-md md:justify-start md:gap-2.5 md:px-3.5 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:text-white"
              aria-label="Open global search"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden truncate text-xs md:block">Search jobs, people, companies…</span>
              <kbd className="ml-auto hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[9px] font-medium text-slate-400 dark:border-white/10 dark:bg-white/5 md:block">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              to={roleNotifications[role]}
              className="icon-btn relative"
              aria-label="View notifications"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand-500 ring-2 ring-white dark:ring-night-900" />
            </Link>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="flex items-center gap-2 rounded-xl border border-transparent p-1 transition hover:border-slate-200 hover:bg-slate-50 dark:hover:border-white/10 dark:hover:bg-white/5"
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                <Avatar name={meta.user.name} color={meta.user.avatarColor} size="sm" />
                <span className="hidden text-left xl:block">
                  <span className="block max-w-[120px] truncate text-xs font-semibold text-slate-900 dark:text-white">
                    {meta.user.name}
                  </span>
                  <span className="block text-[9px] capitalize text-slate-400">{role}</span>
                </span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 xl:block" />
              </button>

              {profileOpen && (
                <div
                  className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-night-800"
                  role="menu"
                >
                  <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
                    <Avatar name={meta.user.name} color={meta.user.avatarColor} size="md" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {meta.user.name}
                      </p>
                      <p className="truncate text-[10px] text-slate-400">{meta.user.email}</p>
                    </div>
                  </div>
                  <div className="p-1.5">
                    <Link
                      to={meta.profilePath}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                      role="menuitem"
                    >
                      <UserRound className="h-4 w-4 text-slate-400" />
                      {role === 'recruiter' ? 'Company profile' : 'My profile'}
                    </Link>
                    <Link
                      to={`${meta.base}/settings`}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                      role="menuitem"
                    >
                      <Settings className="h-4 w-4 text-slate-400" />
                      Settings
                    </Link>
                    <Link
                      to="/"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                      role="menuitem"
                    >
                      <ExternalLink className="h-4 w-4 text-slate-400" />
                      Public site
                    </Link>
                  </div>
                  <div className="border-t border-slate-100 p-1.5 dark:border-white/10">
                    <Link
                      to="/auth/login"
                      onClick={() => setProfileOpen(false)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10',
                      )}
                      role="menuitem"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out of demo
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <GlobalSearch role={role} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
