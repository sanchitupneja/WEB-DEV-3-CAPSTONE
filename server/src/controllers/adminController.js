import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { User } from '../models/User.js'
import { Company } from '../models/Company.js'
import { Job } from '../models/Job.js'
import { Application } from '../models/Application.js'
import { Report } from '../models/Report.js'

export const overview = asyncHandler(async (_req, res) => {
  const [users, companies, jobs, applications, reports, hires] = await Promise.all([
    User.countDocuments(),
    Company.countDocuments(),
    Job.countDocuments({ status: 'Active' }),
    Application.countDocuments(),
    Report.countDocuments({ status: { $ne: 'Resolved' } }),
    Application.countDocuments({ status: 'Selected' }),
  ])
  const [students, recruiters] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'recruiter' }),
  ])

  res.json({
    success: true,
    data: {
      stats: {
        totalUsers: users,
        students,
        recruiters,
        companies,
        activeJobs: jobs,
        applications,
        reports,
        hires,
      },
    },
  })
})

export const listUsers = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.role) filter.role = req.query.role
  if (req.query.status) filter.status = req.query.status
  if (req.query.q) {
    filter.$or = [
      { name: { $regex: req.query.q, $options: 'i' } },
      { email: { $regex: req.query.q, $options: 'i' } },
      { companyName: { $regex: req.query.q, $options: 'i' } },
    ]
  }
  const items = await User.find(filter).select('-password').sort({ createdAt: -1 }).limit(200)
  res.json({ success: true, data: { items } })
})

export const updateUserStatus = asyncHandler(async (req, res) => {
  const { status, verified } = req.body
  const user = await User.findById(req.params.id)
  if (!user) throw new ApiError(404, 'User not found.')
  if (user.role === 'admin') throw new ApiError(400, 'Admin accounts cannot be modified here.')

  if (status) {
    if (!['Active', 'Pending', 'Suspended'].includes(status)) throw new ApiError(400, 'Invalid status.')
    user.status = status
  }
  if (typeof verified === 'boolean') user.verified = verified
  await user.save()
  res.json({ success: true, message: 'User updated.', data: { user: user.toSafeObject() } })
})

export const listCompaniesAdmin = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.status) filter.status = req.query.status
  if (req.query.q) filter.name = { $regex: req.query.q, $options: 'i' }
  const items = await Company.find(filter).populate('owner', 'name email').sort({ createdAt: -1 })
  res.json({ success: true, data: { items } })
})

export const updateCompanyStatus = asyncHandler(async (req, res) => {
  const { status, verified } = req.body
  const company = await Company.findById(req.params.id)
  if (!company) throw new ApiError(404, 'Company not found.')
  if (status) {
    if (!['Pending', 'Verified', 'Suspended'].includes(status)) throw new ApiError(400, 'Invalid status.')
    company.status = status
    company.verified = status === 'Verified'
  }
  if (typeof verified === 'boolean') {
    company.verified = verified
    if (verified && company.status === 'Pending') company.status = 'Verified'
  }
  await company.save()
  res.json({ success: true, message: 'Company updated.', data: { company } })
})

export const listJobsAdmin = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.status) filter.status = req.query.status
  if (req.query.q) filter.title = { $regex: req.query.q, $options: 'i' }
  const items = await Job.find(filter).populate('company').sort({ createdAt: -1 }).limit(200)
  res.json({ success: true, data: { items } })
})

export const updateJobStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const job = await Job.findById(req.params.id)
  if (!job) throw new ApiError(404, 'Job not found.')
  if (!['Active', 'Draft', 'Paused', 'Closed'].includes(status)) throw new ApiError(400, 'Invalid status.')
  job.status = status
  await job.save()
  res.json({ success: true, message: 'Job status updated.', data: { job } })
})
