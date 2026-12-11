import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { Report } from '../models/Report.js'
import { Job } from '../models/Job.js'

export const createReport = asyncHandler(async (req, res) => {
  const { jobId, reason, details, evidence, severity } = req.body
  if (!reason) throw new ApiError(400, 'Reason is required.')

  let job = null
  if (jobId) {
    job = await Job.findById(jobId).populate('company')
  }

  const report = await Report.create({
    job: job?._id,
    listingTitle: job?.title || req.body.listingTitle || '',
    company: job?.company?._id || req.body.companyId,
    companyName: job?.company?.name || req.body.companyName || '',
    reporter: req.user?._id,
    reporterName: req.user?.name || req.body.reporterName || 'Anonymous',
    reporterEmail: req.user?.email || req.body.reporterEmail || '',
    reason,
    details: details || '',
    evidence: evidence || '',
    severity: severity || 'Medium',
  })

  res.status(201).json({ success: true, message: 'Report submitted.', data: { report } })
})

export const listReports = asyncHandler(async (_req, res) => {
  const items = await Report.find().populate('company', 'name').populate('job', 'title status').sort({ createdAt: -1 })
  res.json({ success: true, data: { items } })
})

export const getReport = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id).populate('company').populate('job')
  if (!report) throw new ApiError(404, 'Report not found.')
  res.json({ success: true, data: { report } })
})

export const updateReport = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id)
  if (!report) throw new ApiError(404, 'Report not found.')

  const allowed = ['status', 'notes', 'severity']
  for (const key of allowed) {
    if (req.body[key] !== undefined) report[key] = req.body[key]
  }
  if (report.status && !['Open', 'In Review', 'Resolved'].includes(report.status)) {
    throw new ApiError(400, 'Invalid report status.')
  }
  await report.save()
  res.json({ success: true, message: 'Report updated.', data: { report } })
})
