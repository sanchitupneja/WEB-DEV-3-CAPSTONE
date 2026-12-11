import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { Job } from '../models/Job.js'
import { Company } from '../models/Company.js'
import { Application } from '../models/Application.js'

function buildJobFilter(query) {
  const filter = { status: query.includeAll === 'true' ? { $in: ['Active', 'Paused', 'Closed', 'Draft'] } : 'Active' }
  if (query.type) filter.type = query.type
  if (query.workMode) filter.workMode = query.workMode
  if (query.experience) filter.experience = query.experience
  if (query.location) filter.location = { $regex: query.location, $options: 'i' }
  if (query.company) filter.company = query.company
  if (query.featured === 'true') filter.featured = true
  if (query.q) {
    filter.$or = [
      { title: { $regex: query.q, $options: 'i' } },
      { summary: { $regex: query.q, $options: 'i' } },
      { location: { $regex: query.q, $options: 'i' } },
      { skills: { $elemMatch: { $regex: query.q, $options: 'i' } } },
    ]
  }
  return filter
}

export const listJobs = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12))
  const skip = (page - 1) * limit
  const filter = buildJobFilter(req.query)

  const sortMap = {
    recent: { createdAt: -1 },
    deadline: { deadline: 1 },
    salary: { salaryMax: -1, salaryMin: -1 },
    applicants: { applicantsCount: -1 },
  }
  const sort = sortMap[req.query.sort] || sortMap.recent

  const [items, total] = await Promise.all([
    Job.find(filter).populate('company').sort(sort).skip(skip).limit(limit),
    Job.countDocuments(filter),
  ])

  res.json({
    success: true,
    data: { items, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
  })
})

export const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate('company')
  if (!job) throw new ApiError(404, 'Job not found.')
  res.json({ success: true, data: { job } })
})

export const createJob = asyncHandler(async (req, res) => {
  const recruiter = req.user
  let companyId = recruiter.company
  if (!companyId) {
    const owned = await Company.findOne({ owner: recruiter._id })
    if (!owned) throw new ApiError(400, 'Recruiter company profile not found.')
    companyId = owned._id
  }

  const payload = {
    ...req.body,
    company: companyId,
    createdBy: recruiter._id,
    status: req.body.status || 'Active',
  }
  const job = await Job.create(payload)
  const populated = await job.populate('company')
  res.status(201).json({ success: true, message: 'Job created.', data: { job: populated } })
})

export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
  if (!job) throw new ApiError(404, 'Job not found.')

  const isOwner = job.createdBy.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'You cannot edit this job.')

  const allowed = [
    'title', 'type', 'workMode', 'location', 'salaryMin', 'salaryMax', 'salaryPeriod', 'salaryLabel',
    'experience', 'skills', 'summary', 'description', 'responsibilities', 'eligibility', 'perks',
    'openings', 'deadline', 'status', 'featured',
  ]
  for (const key of allowed) {
    if (req.body[key] !== undefined) job[key] = req.body[key]
  }
  await job.save()
  await job.populate('company')
  res.json({ success: true, message: 'Job updated.', data: { job } })
})

export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
  if (!job) throw new ApiError(404, 'Job not found.')
  const isOwner = job.createdBy.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'You cannot delete this job.')
  await Application.deleteMany({ job: job._id })
  await job.deleteOne()
  res.json({ success: true, message: 'Job deleted.' })
})

export const getJobApplicants = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
  if (!job) throw new ApiError(404, 'Job not found.')
  const isOwner = job.createdBy.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'Not allowed.')

  const applications = await Application.find({ job: job._id })
    .populate('student', '-password')
    .populate('job')
    .sort({ createdAt: -1 })

  res.json({ success: true, data: { items: applications } })
})
