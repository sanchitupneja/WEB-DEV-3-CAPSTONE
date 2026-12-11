import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { Job } from '../models/Job.js'
import { Application } from '../models/Application.js'
import { Company } from '../models/Company.js'

export const getMe = asyncHandler(async (req, res) => {
  const company = req.user.company ? await Company.findById(req.user.company) : await Company.findOne({ owner: req.user._id })
  res.json({ success: true, data: { recruiter: req.user.toSafeObject(), company } })
})

export const myJobs = asyncHandler(async (req, res) => {
  const companyId = req.user.company
  const filter = companyId ? { company: companyId } : { createdBy: req.user._id }
  const jobs = await Job.find(filter).populate('company').sort({ createdAt: -1 })
  res.json({ success: true, data: { items: jobs } })
})

export const myApplicants = asyncHandler(async (req, res) => {
  const companyId = req.user.company
  if (!companyId) throw new ApiError(400, 'Recruiter company profile not found.')
  const filter = { company: companyId }
  if (req.query.status) filter.status = req.query.status
  if (req.query.jobId) filter.job = req.query.jobId

  const items = await Application.find(filter)
    .populate({ path: 'job', populate: { path: 'company' } })
    .populate('student', '-password')
    .sort({ createdAt: -1 })

  res.json({ success: true, data: { items } })
})

export const dashboard = asyncHandler(async (req, res) => {
  const companyId = req.user.company
  if (!companyId) throw new ApiError(400, 'Recruiter company profile not found.')

  const [jobs, applications] = await Promise.all([
    Job.find({ company: companyId }),
    Application.find({ company: companyId }).populate('student', 'name email avatarColor').populate('job', 'title'),
  ])

  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1
    return acc
  }, {})

  res.json({
    success: true,
    data: {
      stats: {
        totalJobs: jobs.length,
        activeJobs: jobs.filter((j) => j.status === 'Active').length,
        totalApplicants: applications.length,
        shortlisted: statusCounts.Shortlisted || 0,
        interviews: statusCounts.Interview || 0,
        hires: statusCounts.Selected || 0,
      },
      recentApplications: applications.slice(0, 8),
      jobs: jobs.slice(0, 8),
    },
  })
})
