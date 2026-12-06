# CareerBridge — Capstone Frontend

**Connecting Talent with Opportunity**

**Live demo:** https://web-dev-3-capstone-jade.vercel.app/

A premium, fully responsive React frontend for a modern job & internship portal. It delivers complete public, authentication, student, recruiter, and administrator experiences with realistic demo data, dashboard analytics, and polished UI flows.

> This repository contains the **frontend only**. There is no Express API, MongoDB database, or real authentication. Every record is clearly-labelled mock data. See the full guide in [`client/README.md`](client/README.md).

## Quick start

```bash
cd client
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`).

## Demo workspaces

| Role | URL |
| --- | --- |
| Student | `/student/dashboard` |
| Recruiter | `/recruiter/dashboard` |
| Admin | `/admin/dashboard` |

Role dashboards are open for demonstration. The login screen is prefilled with demo credentials (`aarav.sharma@example.com` / `careerbridge`) and links to each workspace.

## Stack

React 19 · Vite 8 · Tailwind CSS 3 · React Router 7 · Lucide · Recharts · Framer Motion · React Hook Form · React Hot Toast

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview build
npm run lint     # Oxlint
```

For routes, structure, design tokens, demo behaviour, and the backend integration checklist, read [`client/README.md`](client/README.md).
