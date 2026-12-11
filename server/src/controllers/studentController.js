import { asyncHandler } from '../utils/asyncHandler.js'
import { User } from '../models/User.js'
import { SavedJob } from '../models/SavedJob.js'
import { Job } from '../models/Job.js'
import { ApiError } from '../utils/ApiError.js'

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { student: req.user.toSafeObject() } })
})

export const updateMe = asyncHandler(async (req, res) => {
  const allowed = [
    'name', 'phone', 'location', 'headline', 'about', 'university', 'degree', 'graduationYear',
    'skills', 'links', 'education', 'experience', 'projects', 'certifications', 'resumes', 'avatarColor',
  ]
  for (const key of allowed) {
    if (req.body[key] !== undefined) req.user[key] = req.body[key]
  }
  await req.user.save()
  res.json({ success: true, message: 'Profile updated.', data: { student: req.user.toSafeObject() } })
})

export const listSavedJobs = asyncHandler(async (req, res) => {
  const items = await SavedJob.find({ student: req.user._id })
    .populate({ path: 'job', populate: { path: 'company' } })
    .sort({ createdAt: -1 })
  res.json({ success: true, data: { items: items.map((i) => i.job).filter(Boolean) } })
})

export const saveJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId)
  if (!job) throw new ApiError(404, 'Job not found.')
  await SavedJob.updateOne({ student: req.user._id, job: job._id }, { $setOnInsert: { student: req.user._id, job: job._id } }, { upsert: true })
  res.status(201).json({ success: true, message: 'Job saved.' })
})

export const unsaveJob = asyncHandler(async (req, res) => {
  await SavedJob.deleteOne({ student: req.user._id, job: req.params.jobId })
  res.json({ success: true, message: 'Job removed from saved list.' })
})
