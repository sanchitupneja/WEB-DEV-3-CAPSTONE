import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { verifyToken } from '../utils/jwt.js'
import { User } from '../models/User.js'

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || ''
  const bearer = header.startsWith('Bearer ') ? header.slice(7) : null
  const token = bearer || req.cookies?.token

  if (!token) throw new ApiError(401, 'Authentication required.')

  let decoded
  try {
    decoded = verifyToken(token)
  } catch {
    throw new ApiError(401, 'Invalid or expired session.')
  }

  const user = await User.findById(decoded.sub).select('-password')
  if (!user) throw new ApiError(401, 'Account not found.')
  if (user.status === 'Suspended') throw new ApiError(403, 'This account is suspended.')

  req.user = user
  next()
})

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(new ApiError(401, 'Authentication required.'))
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, 'You do not have permission to perform this action.'))
    }
    next()
  }
}
