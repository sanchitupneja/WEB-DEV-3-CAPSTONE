import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { signToken } from '../utils/jwt.js'
import { User } from '../models/User.js'
import { Company } from '../models/Company.js'
import { slugify } from '../utils/format.js'

function tokenResponse(user) {
  const token = signToken({ sub: user._id.toString(), role: user.role })
  return { token, user: user.toSafeObject() }
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'student', companyName, phone, location } = req.body

  if (!name || !email || !password) throw new ApiError(400, 'Name, email and password are required.')
  if (!['student', 'recruiter'].includes(role)) {
    throw new ApiError(400, 'Public registration is only available for students and recruiters.')
  }
  if (password.length < 8) throw new ApiError(400, 'Password must be at least 8 characters.')

  const exists = await User.findOne({ email: email.toLowerCase() })
  if (exists) throw new ApiError(409, 'An account with this email already exists.')

  let company
  if (role === 'recruiter') {
    if (!companyName) throw new ApiError(400, 'Company name is required for recruiter accounts.')
    const baseSlug = slugify(companyName) || `company-${Date.now()}`
    let slug = baseSlug
    let n = 1
    while (await Company.findOne({ slug })) {
      slug = `${baseSlug}-${n++}`
    }
    company = await Company.create({
      name: companyName,
      slug,
      initials: companyName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join(''),
      status: 'Pending',
      verified: false,
    })
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    phone: phone || '',
    location: location || '',
    company: company?._id,
    companyName: company?.name || '',
    status: role === 'recruiter' ? 'Pending' : 'Active',
    verified: role !== 'recruiter',
  })

  if (company) {
    company.owner = user._id
    company.members = [user._id]
    await company.save()
  }

  res.status(201).json({ success: true, message: 'Account created.', data: tokenResponse(user) })
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) throw new ApiError(400, 'Email and password are required.')

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
  if (!user) throw new ApiError(401, 'Invalid email or password.')

  const ok = await user.comparePassword(password)
  if (!ok) throw new ApiError(401, 'Invalid email or password.')
  if (user.status === 'Suspended') throw new ApiError(403, 'This account is suspended.')

  user.lastActiveAt = new Date()
  await user.save({ validateBeforeSave: false })

  res.json({ success: true, message: 'Signed in.', data: tokenResponse(user) })
})

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('company')
  res.json({ success: true, data: { user: user.toSafeObject() } })
})

export const logout = asyncHandler(async (_req, res) => {
  res.json({ success: true, message: 'Signed out.' })
})
