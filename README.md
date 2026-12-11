# CareerBridge — MERN Capstone

**Connecting Talent with Opportunity**

**Live demo (frontend):** https://web-dev-3-capstone-jade.vercel.app/

A premium, fully responsive React frontend for a modern job & internship portal, plus an Express/MongoDB backend API. The frontend delivers complete public, authentication, student, recruiter, and administrator experiences with realistic demo data, dashboard analytics, and polished UI flows.

> The deployed link above is the **frontend demo** (mock-data powered for a fully interactive experience). The **backend API** is included in this repo (`server/`) and is ready to run locally or deploy separately; the frontend can be connected through `client/src/services/api.js`. See [`client/README.md`](client/README.md) and [`server/README.md`](server/README.md).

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

## Backend (API)

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

- API: `http://localhost:5000/api`
- Health: `GET /api/health`
- Seed demo data: `npm run seed`

Full endpoint and setup guide: [`server/README.md`](server/README.md).

## Deployment

- **Frontend:** Vercel — https://web-dev-3-capstone-jade.vercel.app/ (already live)
- **Backend:** Render — blueprint config in [`render.yaml`](render.yaml), step-by-step guide in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)

The backend needs a MongoDB connection string (`MONGODB_URI`). Render free instances sleep after inactivity, so the first request may take 30–60 seconds.

## Scripts

Frontend (`client/`):

```bash
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview build
npm run lint     # Oxlint
```

Backend (`server/`):

```bash
npm run dev      # start API with --watch
npm start        # start API
npm run seed     # seed demo data
```

For routes, structure, design tokens, demo behaviour, and the backend integration checklist, read [`client/README.md`](client/README.md).
