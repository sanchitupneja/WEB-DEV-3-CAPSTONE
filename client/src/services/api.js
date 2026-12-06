// Frontend integration placeholders.
// The real authentication, jobs, applications and moderation logic belongs in
// the student's independently developed Node/Express/MongoDB backend.
//
// Configure VITE_API_BASE_URL in a local .env file when the backend is ready.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const backendStatus = {
  connected: false,
  message: 'Frontend demonstration — using labelled mock data.',
}

/**
 * Thin fetch wrapper for future backend integration.
 * Throws a readable error and expects JSON responses.
 */
export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return response.json()
}

// Suggested endpoints for the student's backend:
// POST /auth/login
// POST /auth/register
// GET  /jobs
// GET  /jobs/:id
// POST /jobs/:id/apply
// GET  /students/me
// PUT  /students/me
// GET  /recruiters/jobs
// PATCH /applications/:id/status
// GET  /admin/analytics
// GET  /admin/reports
// PATCH /admin/reports/:id
