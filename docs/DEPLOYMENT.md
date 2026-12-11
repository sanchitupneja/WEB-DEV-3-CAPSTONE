# Deploying CareerBridge on Render

This guide deploys the **backend API** (`server/`) to Render and connects it to a MongoDB database.

> The frontend is already deployed on Vercel at https://web-dev-3-capstone-jade.vercel.app/.
> This guide covers the API only.

---

## 1. Create a MongoDB database

Render does not host MongoDB, so use a free MongoDB Atlas cluster:

1. Sign up at https://www.mongodb.com/cloud/atlas/register
2. Create a **free M0** cluster (any region close to your Render region).
3. Under **Database Access**, create a user with a strong password.
4. Under **Network Access**, add `0.0.0.0/0` (allow from anywhere) for the demo, or restrict to Render egress IPs later.
5. Click **Connect → Drivers** and copy the connection string. It looks like:

```text
mongodb+srv://<user>:<password>@<cluster>.mongodb.net/careerbridge?retryWrites=true&w=majority
```

Replace `<user>` and `<password>`, and keep the `/careerbridge` database name. This is your `MONGODB_URI`.

---

## 2. Deploy on Render (Blueprint)

The repo contains [`render.yaml`](../render.yaml) at the root.

1. Open https://dashboard.render.com/blueprints
2. Click **New Blueprint Instance**
3. Connect the GitHub repo `sanchitupneja/WEB-DEV-3-CAPSTONE`
4. Render reads `render.yaml` and shows the `careerbridge-api` service
5. When prompted, paste your **MONGODB_URI**
6. Click **Apply / Deploy**

Render will:
- use `rootDir: server`
- run `npm install`
- start with `npm start`
- health-check `GET /api/health`
- auto-generate a strong `JWT_SECRET`
- set `CLIENT_URL` to the Vercel frontend

Deployment usually takes a few minutes. The API URL will look like:

```text
https://careerbridge-api.onrender.com
```

### Seed demo data (optional)

After the first deploy, seed from your machine against the Atlas database:

```bash
cd server
# create server/.env with the same MONGODB_URI and JWT_SECRET
npm run seed
```

Or run it from Render's **Shell** tab:

```bash
npm run seed
```

Demo accounts (password `careerbridge123`):

| Role | Email |
| --- | --- |
| Admin | `admin@careerbridge.example` |
| Recruiter | `riya.menon@novalabs.example` |
| Student | `aarav.sharma@example.com` |

---

## 3. Verify

```bash
curl https://careerbridge-api.onrender.com/api/health
# { "success": true, "message": "CareerBridge API is running.", ... }
```

Then test login:

```bash
curl -X POST https://careerbridge-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"aarav.sharma@example.com\",\"password\":\"careerbridge123\"}"
```

---

## 4. Connect the frontend

The deployed frontend currently uses mock data. To make it call this API:

1. Set `VITE_API_BASE_URL=https://careerbridge-api.onrender.com/api` in Vercel (Project → Settings → Environment Variables), then redeploy.
2. Replace the mock reads in `client/src` with the `apiRequest()` helper in `client/src/services/api.js`, starting with auth, jobs, and applications.
3. For local development, the Vite proxy (`/api` → `http://localhost:5000`) is already configured.

---

## Render notes

- The `free` plan spins down after inactivity; the first request after idle may take ~30–60s.
- Free instances sleep, so avoid using this for time-sensitive production traffic.
- To upgrade, change `plan: free` in `render.yaml` to `starter`.
- If you add a custom frontend domain, update `CLIENT_URL` in Render.
