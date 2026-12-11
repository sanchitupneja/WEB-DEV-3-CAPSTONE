import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { Application, APPLICATION_STATUSES, buildTimeline } from '../models/Application.js'
import { Job } from '../models/Job.js'

export const applyToJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate('company')
  if (!job) throw new ApiError(404, 'Job not found.')
  if (job.status !== 'Active') throw new ApiError(400, 'This job is not accepting applications.')

  const existing = await Application.findOne({ job: job._id, student: req.user._id })
  if (existing) throw new ApiError(409, 'You have already applied to this job.')

  const application = await Application.create({
    job: job._id,
    student: req.user._id,
    company: job.company._id || job.company,
    status: 'Applied',
    appliedAt: new Date(),
    note: 'Your application was submitted successfully.',
    coverLetter: req.body.coverLetter || '',
    resumeName: req.body.resumeName || '',
    timeline: buildTimeline('Applied', new Date()),
  })

  job.applicantsCount = (job.applicantsCount || 0) + 1
  await job.save({ validateBeforeSave: false })

  const populated = await Application.findById(application._id)
    .populate({ path: 'job', populate: { path: 'company' } })
    .populate('student', '-password')

  res.status(201).json({ success: true, message: 'Application submitted.', data: { application: populated } })
})

export const myApplications = asyncHandler(async (req, res) => {
  const items = await Application.find({ student: req.user._id })
    .populate({ path: 'job', populate: { path: 'company' } })
    .sort({ createdAt: -1 })
  res.json({ success: true, data: { items } })
})

export const listApplications = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.user.role === 'student') filter.student = req.user._id
  if (req.user.role === 'recruiter') filter.company = req.user.company
  if (req.query.status) filter.status = req.query.status
  if (req.query.jobId) filter.job = req.query.jobId

  const items = await Application.find(filter)
    .populate({ path: 'job', populate: { path: 'company' } })
    .populate('student', '-password')
    .sort({ createdAt: -1 })

  res.json({ success: true, data: { items } })
})

export const getApplication = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id)
    .populate({ path: 'job', populate: { path: 'company' } })
    .populate('student', '-password')
  if (!app) throw new ApiError(404, 'Application not found.')

  const isOwner = app.student._id.toString() === req.user._id.toString()
  const isRecruiter = req.user.role === 'recruiter' && app.company.toString() === req.user.company?.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isRecruiter && !isAdmin) throw new ApiError(403, 'Not allowed.')

  res.json({ success: true, data: { application: app } })
})

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, note, interview, recruiterNotes, rating } = req.body
  if (status && !APPLICATION_STATUSES.includes(status)) {
    throw new ApiError(400, `Invalid status. Allowed: ${APPLICATION_STATUSES.join(', ')}`)
  }

  const app = await Application.findById(req.params.id)
  if (!app) throw new ApiError(404, 'Application not found.')

  const isRecruiter = req.user.role === 'recruiter' && app.company.toString() === req.user.company?.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isRecruiter && !isAdmin) throw new ApiError(403, 'Not allowed.')

  if (status) {
    app.status = status
    app.timeline = buildTimeline(status, app.appliedAt)
  }
  if (note !== undefined) app.note = note
  if (interview !== undefined) app.interview = interview
  if (recruiterNotes !== undefined) app.recruiterNotes = recruiterNotes
  if (rating !== undefined) app.rating = rating

  await app.save()
  const populated = await Application.findById(app._id)
    .populate({ path: 'job', populate: { path: 'company' } })
    .populate('student', '-password')

  res.json({ success: true, message: 'Application updated.', data: { application: populated } })
})
