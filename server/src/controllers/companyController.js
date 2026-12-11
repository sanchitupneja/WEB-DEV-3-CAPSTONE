import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { Company } from '../models/Company.js'
import { Job } from '../models/Job.js'
import { slugify } from '../utils/format.js'

export const listCompanies = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.verified === 'true') filter.verified = true
  if (req.query.status) filter.status = req.query.status
  if (req.query.q) {
    filter.$or = [
      { name: { $regex: req.query.q, $options: 'i' } },
      { industry: { $regex: req.query.q, $options: 'i' } },
      { location: { $regex: req.query.q, $options: 'i' } },
    ]
  }

  const items = await Company.find(filter).sort({ createdAt: -1 }).populate('openRoles')
  res.json({ success: true, data: { items } })
})

export const getCompany = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params
  const company = await Company.findOne({ $or: [{ slug: idOrSlug }, ...(idOrSlug.match(/^[a-f0-9]{24}$/i) ? [{ _id: idOrSlug }] : [])] }).populate('openRoles')
  if (!company) throw new ApiError(404, 'Company not found.')

  const jobs = await Job.find({ company: company._id, status: 'Active' }).sort({ createdAt: -1 }).limit(20)
  res.json({ success: true, data: { company, jobs } })
})

export const updateCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id)
  if (!company) throw new ApiError(404, 'Company not found.')

  const isOwner = company.owner?.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'Not allowed.')

  const allowed = ['name', 'tagline', 'industry', 'location', 'size', 'founded', 'website', 'email', 'about', 'mission', 'values', 'benefits', 'color']
  for (const key of allowed) {
    if (req.body[key] !== undefined) company[key] = req.body[key]
  }
  if (req.body.name && !company.slug) company.slug = slugify(req.body.name)
  if (req.body.name) {
    company.initials = req.body.name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')
  }

  await company.save()
  res.json({ success: true, message: 'Company updated.', data: { company } })
})
