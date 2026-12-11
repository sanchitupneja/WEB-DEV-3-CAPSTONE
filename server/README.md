# CareerBridge API (Backend)

Node.js + Express + MongoDB backend for the CareerBridge capstone.

## Stack

- Node.js (ES modules)
- Express
- MongoDB + Mongoose
- JWT authentication (`Authorization: Bearer <token>`)
- bcryptjs, helmet, cors, morgan, express-rate-limit

## Setup

```bash
cd server
npm install
cp .env.example .env
```

Update `.env` with your MongoDB URI and a strong `JWT_SECRET`.

## Run

```bash
# development (Node --watch)
npm run dev

# production
npm start
```

API base URL: `http://localhost:5000/api`  
Health check: `GET /api/health`

## Seed demo data

Creates demo users, companies, jobs, an application, and a report:

```bash
npm run seed
```

Demo accounts (password: `careerbridge123`):

| Role | Email |
| --- | --- |
| Admin | `admin@careerbridge.example` |
| Recruiter | `riya.menon@novalabs.example` |
| Student | `aarav.sharma@example.com` |

## Auth

- `POST /api/auth/register` — public registration (`student` or `recruiter` only)
- `POST /api/auth/login`
- `GET /api/auth/me` — current user (protected)
- `POST /api/auth/logout`

Send the JWT as `Authorization: Bearer <token>`.

## Main endpoints

### Jobs
- `GET /api/jobs` — list jobs (supports `q`, `type`, `workMode`, `location`, `experience`, `sort`, `page`, `limit`)
- `GET /api/jobs/:id`
- `POST /api/jobs` — create job (recruiter/admin)
- `PATCH /api/jobs/:id` — update job (owner/admin)
- `DELETE /api/jobs/:id` — delete job (owner/admin)
- `POST /api/jobs/:id/apply` — apply to a job (student)
- `GET /api/jobs/:id/applicants` — applicants for a job (owner/admin)

### Applications
- `GET /api/applications/me` — my applications (student)
- `GET /api/applications` — role-scoped list
- `GET /api/applications/:id`
- `PATCH /api/applications/:id/status` — update status/notes/interview (recruiter/admin)

### Students
- `GET /api/students/me`
- `PUT /api/students/me`
- `GET /api/students/saved-jobs`
- `POST /api/students/saved-jobs/:jobId`
- `DELETE /api/students/saved-jobs/:jobId`

### Recruiters
- `GET /api/recruiters/me`
- `GET /api/recruiters/dashboard`
- `GET /api/recruiters/jobs`
- `GET /api/recruiters/applicants`

### Companies
- `GET /api/companies`
- `GET /api/companies/:idOrSlug`
- `PATCH /api/companies/:id` (owner/admin)

### Admin
- `GET /api/admin/analytics`
- `GET /api/admin/users`
- `PATCH /api/admin/users/:id`
- `GET /api/admin/companies`
- `PATCH /api/admin/companies/:id`
- `GET /api/admin/jobs`
- `PATCH /api/admin/jobs/:id`
- `GET /api/admin/reports`
- `PATCH /api/admin/reports/:id`

### Reports
- `POST /api/reports` — submit a listing report (authenticated)
- `GET /api/reports` — admin
- `PATCH /api/reports/:id` — admin

## Connecting the frontend

The frontend already reads `VITE_API_BASE_URL` (defaults to `/api`).

For local dev, run both:

```bash
# terminal 1
cd server && npm run dev

# terminal 2
cd client && npm run dev
```

Vite is configured to proxy `/api` to `http://localhost:5000`, so the frontend can call the backend without CORS issues during development.

## Notes

- Passwords are hashed with bcrypt.
- Admin accounts are not publicly registrable.
- Company/recruiter verification defaults to pending; admins can verify.
- This is a capstone backend: extend with file uploads, email, refresh tokens, and production deployment config as needed.
