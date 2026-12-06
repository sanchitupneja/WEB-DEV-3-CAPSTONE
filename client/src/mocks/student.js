// Demo student profile. Backend connection point: GET /api/students/me
export const currentStudent = {
  id: 'student-1',
  name: 'Aarav Sharma',
  firstName: 'Aarav',
  email: 'aarav.sharma@example.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  headline: 'Final-year CS student · Frontend developer & product thinker',
  university: 'R.V. College of Engineering',
  degree: 'B.E. Computer Science',
  graduationYear: '2027',
  avatarColor: 'indigo',
  about:
    'Final-year Computer Science student who enjoys building thoughtful web products. I care about accessible interfaces, clean component systems and the small details that make software feel dependable.',
  profileCompletion: 78,
  links: {
    github: 'github.com/aarav-builds',
    linkedin: 'linkedin.com/in/aarav-sharma',
    portfolio: 'aarav.dev',
  },
  skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Figma', 'Node.js', 'SQL', 'Git'],
  education: [
    {
      id: 'edu-1',
      institution: 'R.V. College of Engineering',
      degree: 'B.E. Computer Science',
      period: '2023 – 2027',
      score: '8.7 / 10 CGPA',
    },
    {
      id: 'edu-2',
      institution: 'Delhi Public School, Bengaluru',
      degree: 'Senior Secondary · Science (PCM + CS)',
      period: '2021 – 2023',
      score: '92.4%',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Frontend Developer Intern',
      company: 'Studio Kernel',
      period: 'Jun 2026 – Aug 2026',
      description:
        'Built reusable React components for a client analytics dashboard, improved mobile layouts and contributed to the design-system documentation.',
    },
    {
      id: 'exp-2',
      role: 'Web Team Lead',
      company: 'RVCE Open Source Club',
      period: 'Aug 2025 – Present',
      description:
        'Led a six-person team delivering the club’s event platform and mentored juniors on React fundamentals and Git workflows.',
    },
  ],
  projects: [
    {
      id: 'project-1',
      name: 'CampusConnect',
      stack: 'React · Node.js · MongoDB',
      description:
        'A student event discovery platform with role-based dashboards and a lightweight recommendation feed.',
    },
    {
      id: 'project-2',
      name: 'Clarity UI',
      stack: 'React · Tailwind CSS',
      description:
        'An accessible component playground exploring form patterns, focus management and responsive data display.',
    },
  ],
  certifications: [
    { id: 'cert-1', name: 'Meta Front-End Developer Professional Certificate', year: '2025' },
    { id: 'cert-2', name: 'Google UX Design Foundations', year: '2025' },
  ],
  resumes: [
    { id: 'resume-1', name: 'Aarav_Sharma_Frontend.pdf', size: '284 KB', updatedAt: '2026-11-28', primary: true },
    { id: 'resume-2', name: 'Aarav_Sharma_Product.pdf', size: '312 KB', updatedAt: '2026-11-12', primary: false },
  ],
}

export const studentStats = {
  totalApplications: 8,
  shortlisted: 2,
  interviews: 2,
  savedJobs: 5,
  profileViews: 64,
  resumeScore: 82,
}

export const applicationTrend = [
  { week: 'Oct 20', applications: 1, views: 12 },
  { week: 'Oct 27', applications: 2, views: 18 },
  { week: 'Nov 03', applications: 0, views: 9 },
  { week: 'Nov 10', applications: 2, views: 24 },
  { week: 'Nov 17', applications: 1, views: 17 },
  { week: 'Nov 24', applications: 2, views: 31 },
  { week: 'Dec 01', applications: 3, views: 38 },
]

export const upcomingDeadlines = [
  {
    id: 'deadline-1',
    jobId: 'job-10',
    title: 'QA Engineering Intern',
    company: 'NovaLabs',
    color: 'indigo',
    deadline: '2026-12-31',
    saved: true,
  },
  {
    id: 'deadline-2',
    jobId: 'job-16',
    title: 'AI Research Intern',
    company: 'Atlas AI',
    color: 'orange',
    deadline: '2027-01-08',
    saved: false,
  },
  {
    id: 'deadline-3',
    jobId: 'job-24',
    title: 'Customer Success Intern',
    company: 'OrbitPay',
    color: 'violet',
    deadline: '2026-12-29',
    saved: true,
  },
]

export const studentActivity = [
  {
    id: 'activity-1',
    type: 'shortlisted',
    title: 'Your application was shortlisted',
    detail: 'Luminar moved your Frontend Developer application forward.',
    time: '2 hours ago',
  },
  {
    id: 'activity-2',
    type: 'interview',
    title: 'Interview invitation received',
    detail: 'NovaLabs invited you to a 45-minute technical conversation.',
    time: 'Yesterday',
  },
  {
    id: 'activity-3',
    type: 'viewed',
    title: 'Your profile was viewed',
    detail: 'A recruiter from CloudNest viewed your candidate profile.',
    time: '2 days ago',
  },
  {
    id: 'activity-4',
    type: 'applied',
    title: 'Application submitted',
    detail: 'You applied for the UX Research Intern role at PixelForge.',
    time: '4 days ago',
  },
]
