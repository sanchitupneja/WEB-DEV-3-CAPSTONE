import {
  BarChart3,
  Bell,
  Bookmark,
  Briefcase,
  Building2,
  CalendarDays,
  ClipboardList,
  FileText,
  Flag,
  GraduationCap,
  LayoutDashboard,
  Plus,
  Settings,
  ShieldCheck,
  Star,
  User,
  UserCheck,
  Users,
} from 'lucide-react'

export const workspaceMeta = {
  student: {
    title: 'Student workspace',
    label: 'Student',
    icon: GraduationCap,
    user: { name: 'Aarav Sharma', email: 'aarav.sharma@example.com', avatarColor: 'indigo' },
    base: '/student',
    profilePath: '/student/profile',
  },
  recruiter: {
    title: 'Recruiter workspace',
    label: 'Recruiter',
    icon: Briefcase,
    user: { name: 'Riya Menon', email: 'riya.menon@novalabs.example', avatarColor: 'violet' },
    base: '/recruiter',
    profilePath: '/recruiter/company',
  },
  admin: {
    title: 'Admin workspace',
    label: 'Administrator',
    icon: ShieldCheck,
    user: { name: 'Nisha Kapoor', email: 'nisha.kapoor@careerbridge.example', avatarColor: 'indigo' },
    base: '/admin',
    profilePath: '/admin/settings',
  },
}

export const navigation = {
  student: [
    {
      label: 'Overview',
      items: [
        { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard, end: true },
        { label: 'Explore jobs', to: '/student/jobs', icon: Briefcase },
        { label: 'Internships', to: '/student/internships', icon: GraduationCap },
      ],
    },
    {
      label: 'My career',
      items: [
        { label: 'My applications', to: '/student/applications', icon: ClipboardList, badge: '8' },
        { label: 'Saved jobs', to: '/student/saved', icon: Bookmark },
        { label: 'Resume', to: '/student/resume', icon: FileText },
        { label: 'Profile', to: '/student/profile', icon: User },
      ],
    },
    {
      label: 'Account',
      items: [
        { label: 'Notifications', to: '/student/notifications', icon: Bell, dot: true },
        { label: 'Settings', to: '/student/settings', icon: Settings },
      ],
    },
  ],
  recruiter: [
    {
      label: 'Overview',
      items: [
        { label: 'Dashboard', to: '/recruiter/dashboard', icon: LayoutDashboard, end: true },
        { label: 'Company profile', to: '/recruiter/company', icon: Building2 },
        { label: 'Post a job', to: '/recruiter/post-job', icon: Plus },
        { label: 'Manage jobs', to: '/recruiter/jobs', icon: Briefcase },
      ],
    },
    {
      label: 'Candidates',
      items: [
        { label: 'All applicants', to: '/recruiter/applicants', icon: Users, badge: '12' },
        { label: 'Shortlisted', to: '/recruiter/shortlisted', icon: Star },
        { label: 'Interviews', to: '/recruiter/interviews', icon: CalendarDays, badge: '4' },
      ],
    },
    {
      label: 'Account',
      items: [
        { label: 'Notifications', to: '/recruiter/notifications', icon: Bell, dot: true },
        { label: 'Settings', to: '/recruiter/settings', icon: Settings },
      ],
    },
  ],
  admin: [
    {
      label: 'Overview',
      items: [
        { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard, end: true },
        { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
      ],
    },
    {
      label: 'People & companies',
      items: [
        { label: 'User management', to: '/admin/users', icon: Users },
        { label: 'Recruiters', to: '/admin/recruiters', icon: UserCheck },
        { label: 'Companies', to: '/admin/companies', icon: Building2 },
      ],
    },
    {
      label: 'Moderation',
      items: [
        { label: 'Job management', to: '/admin/jobs', icon: Briefcase },
        { label: 'Reported listings', to: '/admin/reports', icon: Flag, badge: '12' },
      ],
    },
    {
      label: 'Account',
      items: [
        { label: 'Notifications', to: '/admin/notifications', icon: Bell, dot: true },
        { label: 'Settings', to: '/admin/settings', icon: Settings },
      ],
    },
  ],
}

export const roleNotifications = {
  student: '/student/notifications',
  recruiter: '/recruiter/notifications',
  admin: '/admin/notifications',
}
