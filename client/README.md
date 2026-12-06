# CareerBridge — Frontend

**Connecting Talent with Opportunity**

**Live demo:** https://web-dev-3-capstone-jade.vercel.app/

A premium, fully responsive job & internship portal frontend built for the CareerBridge MERN capstone. It covers the complete public, authentication, student, recruiter, and administrator experiences with realistic demo data, dashboard analytics, and end-to-end UI flows.

> **Important:** This is a **frontend-only** deliverable. There is no Express server, MongoDB connection, real authentication, or server business logic in this repository. Every account, job, application, metric, and moderation action is powered by clearly separated mock data in `src/mocks/`. See [Backend integration checklist](#backend-integration-checklist) for how to connect a real API.

---

## Table of contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Demo access](#demo-access)
- [Route map](#route-map)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Demo data & behaviour](#demo-data--behaviour)
- [Feature highlights](#feature-highlights)
- [Backend integration checklist](#backend-integration-checklist)
- [Scripts](#scripts)
- [Known limitations](#known-limitations)

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | React 19 + Vite 8 |
| Language | JavaScript (JSX) |
| Styling | Tailwind CSS 3 with a custom component layer |
| Routing | React Router DOM 7 |
| Icons | Lucide React |
| Charts | Recharts |
| Animation | Framer Motion |
| Forms & validation | React Hook Form |
| Notifications | React Hot Toast |
| Linting | Oxlint |

---

## Getting started

### Prerequisites

- Node.js 20+ (Node 22 LTS recommended)
- npm 10+

### Install & run

```bash
cd client
npm install
npm run dev
```

Vite prints a local URL (typically `http://localhost:5173`). Open it in your browser.

### Production build

```bash
npm run build     # outputs to client/dist
npm run preview   # serves the production build locally
```

### Lint

```bash
npm run lint
```

The build passes cleanly. Lint reports only non-blocking React-compiler style hints (effects that sync URL/query state, and `react-hook-form` interoperability notes) — there are no errors.

---

## Demo access

Authentication is a **UI preview only** — it never creates a real session and stores no credentials. To explore quickly, either:

- Use the prefilled login form (any valid-looking email + 8+ character password works), or
- Click a role tile on the login screen, or
- Visit a dashboard URL directly — role workspaces are intentionally open for demonstration.

| Role | Direct entry | Demo identity |
| --- | --- | --- |
| Student | `/student/dashboard` | Aarav Sharma — `aarav.sharma@example.com` |
| Recruiter | `/recruiter/dashboard` | Riya Menon — Nova Labs — `riya.menon@novalabs.example` |
| Admin | `/admin/dashboard` | Nisha Kapoor — `nisha.kapoor@careerbridge.example` |

Prefilled demo password: `careerbridge`

---

## Route map

### Public — `PublicLayout`

| Path | Page |
| --- | --- |
| `/` | Landing page (hero search, featured roles, categories, companies, FAQs) |
| `/jobs` | Job & internship discovery with filters, sorting, pagination |
| `/jobs/:jobId` | Job details, apply flow, similar roles |
| `/companies` | Company directory |
| `/companies/:companyId` | Company profile with open roles |
| `/about` | About CareerBridge |
| `/contact` | Contact / support form |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |
| `*` | 404 not found |

### Authentication — `AuthLayout`

| Path | Page |
| --- | --- |
| `/auth/login` | Sign in (prefilled demo credentials) |
| `/auth/register` | Create account with role selection |
| `/auth/forgot-password` | Request reset link |
| `/auth/reset-password` | Set new password |
| `/auth/role` | Choose a workspace after sign-in |

Aliases: `/login` → `/auth/login`, `/register` → `/auth/register`, `/dashboard` → `/student/dashboard`.

### Student — `DashboardLayout role="student"`

| Path | Page |
| --- | --- |
| `/student/dashboard` | Overview, recommended roles, application snapshot, activity |
| `/student/jobs` | Explore all opportunities |
| `/student/jobs/:jobId` | Job details inside the dashboard shell |
| `/student/internships` | Internships only |
| `/student/applications` | Application tracker with status tabs, timeline, withdraw |
| `/student/saved` | Saved jobs |
| `/student/resume` | Resume upload, versions, primary selection, score checklist |
| `/student/profile` | Editable profile, skills, experience, projects, education, links |
| `/student/notifications` | Role-specific notifications |
| `/student/settings` | Account, appearance, notification/privacy preferences, password |

### Recruiter — `DashboardLayout role="recruiter"`

| Path | Page |
| --- | --- |
| `/recruiter/dashboard` | KPIs, trend/distribution/funnel charts, top candidates, interviews |
| `/recruiter/company` | Employer profile, verification checklist, team, brand assets |
| `/recruiter/post-job` | Four-step validated job posting flow |
| `/recruiter/jobs` | Manage listings — edit, duplicate, pause, close, delete |
| `/recruiter/applicants` | Applicants in table or kanban view, filters, detail modal |
| `/recruiter/applicants/:candidateId` | Full candidate profile and application review |
| `/recruiter/shortlisted` | Shortlisted pipeline (same page, filtered by stage) |
| `/recruiter/interviews` | Interview scheduling, rescheduling, completion, panels |
| `/recruiter/notifications` | Recruiter notifications |
| `/recruiter/settings` | Recruiter account & preferences |

### Admin — `DashboardLayout role="admin"`

| Path | Page |
| --- | --- |
| `/admin/dashboard` | Platform KPIs, growth, moderation snapshot, quick actions |
| `/admin/analytics` | Date-range analytics, acquisition, opportunity mix, platform health |
| `/admin/users` | User management with detail modal, verify, suspend/restore |
| `/admin/recruiters` | Recruiter verification queue and review workflow |
| `/admin/companies` | Company directory with verification and moderation |
| `/admin/jobs` | Job listing moderation with linked reports |
| `/admin/reports` | Reported-listing case queue and resolution workflow |
| `/admin/notifications` | Admin notifications |
| `/admin/settings` | Admin account & preferences |

---

## Project structure

```
client/
├── public/                     # favicon and static assets
├── src/
│   ├── App.jsx                 # routes, providers, toast configuration
│   ├── main.jsx                # React entry point
│   ├── index.css               # Tailwind layers + design-system classes
│   ├── assets/
│   ├── components/
│   │   ├── cards/              # JobCard, CompanyCard, CategoryCard, ApplicationTimeline
│   │   ├── charts/             # Recharts wrappers (trend, distribution, bar, funnel)
│   │   ├── common/             # Logo, Avatar, badges, modal, pagination, skeletons, etc.
│   │   ├── forms/              # FormField, ApplicationModal
│   │   └── layout/             # Public/Auth/Dashboard layouts, navbar, sidebar, topbar, search
│   ├── context/
│   │   ├── ThemeContext.jsx    # dark mode (persists preference only)
│   │   ├── SavedJobsContext.jsx
│   │   └── ApplicationsContext.jsx
│   ├── hooks/
│   │   └── useDemoLoading.js   # simulated async loading for skeletons
│   ├── mocks/                  # clearly-labelled demo data (the only data source)
│   │   ├── jobs.js             # 24 roles + companies hydration
│   │   ├── companies.js
│   │   ├── student.js
│   │   ├── applications.js
│   │   ├── recruiter.js
│   │   ├── admin.js
│   │   └── notifications.js
│   ├── pages/
│   │   ├── public/  auth/  student/  recruiter/  admin/  shared/
│   ├── services/
│   │   └── api.js              # fetch wrapper + suggested endpoint list (placeholder)
│   └── utils/
│       ├── cn.js  format.js  constants.js  navigation.js
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── index.html
└── package.json
```

---

## Design system

- **Brand:** CareerBridge — *Connecting Talent with Opportunity*
- **Primary:** Indigo `#4F46E5` · **Secondary:** Blue `#2563EB`
- **Light surface:** `#F8FAFC` · **Dark surface (night):** `#0F172A`
- **Typography:** Inter for body, Plus Jakarta Sans for headings/display
- **Dark mode:** class-based (`dark` on `<html>`), toggled by `ThemeContext`
- **Reusable classes** defined in `src/index.css`: `card`, `btn-primary`, `btn-secondary`, `btn-ghost`, `btn-sm`, `input`, `label`, `error-text`, `eyebrow`, `chip`, `table-*`, etc.

Every page composes `PageHeader`, `card`, `btn-*` primitives, and the shared chart/card components so spacing, radii, and colour remain consistent across roles.

### Responsiveness & UX

- Mobile-first layouts; public nav collapses to a drawer, dashboard sidebar slides over on small screens.
- Skeleton loaders via `useDemoLoading`, empty states, error states, and confirmation dialogs throughout.
- Accessible focus styles, `aria-label`s on icon-only controls, keyboard-dismissible modals, and reduced-motion-friendly transitions.
- Toast feedback for every demo action.

---

## Demo data & behaviour

- **All data is mock data**, isolated in `src/mocks/` and labelled wherever it appears (`DemoNotice`).
- **Theme preference** is the only thing persisted — in `localStorage` under `careerbridge-theme`.
- **Saved jobs** and **applications** live in React context for the session only. They are never written to `localStorage` and reset on reload.
- **Role workspaces are directly accessible** for demonstration; there is no route guard because there is no real auth.
- Recruiter/admin workflows (status changes, verification, moderation, notes) mutate page-local or provider state to demonstrate interactions — these are not persisted.
- Demo dates cluster around **December 2026** to keep deadlines and interviews realistic.
- All companies, people, and records are original and fictional. No real secrets, tokens, or personal data are included.

---

## Feature highlights

- **Public hero search** that hands off keyword + location to the discovery page.
- **Rich filtering** on discovery: keyword, location, company, job type, work mode, experience, salary/stipend, skills, plus active filter chips and sorting.
- **Four-step job posting** with per-step validation and draft/publish success states.
- **Applicant management** in both table and kanban views, with candidate detail modals and a standalone candidate route.
- **Analytics** built with Recharts: trend lines, distributions, bars, and a hiring funnel.
- **Global search** in the dashboard topbar that deep-links into admin users/companies/jobs with `?q=` query sync.
- **CSV export** for applications, users, and analytics.
- **Dark mode**, 404 page, scroll restoration, and page transitions.

---

## Backend integration checklist

The frontend is structured so the mock layer can be swapped for a real API with minimal churn.

1. **Configure the API base URL.** Create `client/.env`:
   ```bash
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
   `src/services/api.js` reads it via `import.meta.env.VITE_API_BASE_URL` (defaults to `/api`).

2. **Replace mock imports with API calls.** Each `src/mocks/*` module maps cleanly to a resource. Use the `apiRequest` helper in `src/services/api.js`.

3. **Suggested endpoints** (also listed in `services/api.js`):
   ```
   POST   /auth/login
   POST   /auth/register
   GET    /jobs
   GET    /jobs/:id
   POST   /jobs/:id/apply
   GET    /students/me
   PUT    /students/me
   GET    /recruiters/jobs
   PATCH  /applications/:id/status
   GET    /admin/analytics
   GET    /admin/reports
   PATCH  /admin/reports/:id
   ```

4. **Authentication.** Replace the simulated submit handlers in `pages/auth/*` with real calls, store a token via an http-only-cookie or your preferred secure strategy, and add route guards around the role layouts in `App.jsx`.

5. **Persistence.** Move saved jobs and applications out of `context/*` and into the API. Keep `ThemeContext` local — UI preference is fine in `localStorage`.

6. **File uploads.** `ResumePage` and `PostJobPage` simulate progress. Wire them to a storage service and send the returned URL to the API.

7. **Authorisation.** Add role checks server-side; the current `DashboardLayout role="..."` prop is a UI concept only.

8. **Validation.** Keep the existing React Hook Form rules as client-side validation, and mirror them on the server.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build to `client/dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

---

## Known limitations

- No backend, database, or real authentication — every flow is a frontend demonstration.
- Bundled into a single production chunk; add route-level `React.lazy` code-splitting if bundle size matters for deployment.
- Saved jobs/applications and all recruiter/admin mutations reset on page reload by design.
- Social sign-in (Google/LinkedIn) buttons are integration placeholders.
