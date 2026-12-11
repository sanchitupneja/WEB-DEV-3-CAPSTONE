import mongoose from 'mongoose'
import { ApiError } from '../utils/ApiError.js'

export function requireFields(fields) {
  return (req, _res, next) => {
    const missing = fields.filter((field) => {
      const value = req.body?.[field]
      return value === undefined || value === null || value === ''
    })
    if (missing.length) {
      return next(new ApiError(400, `Missing required field(s): ${missing.join(', ')}`))
    }
    next()
  }
}

export function validateObjectId(param = 'id') {
  return (req, _res, next) => {
    const value = req.params[param]
    if (!mongoose.isValidObjectId(value)) {
      return next(new ApiError(400, `Invalid ${param}.`))
    }
    next()
  }
}
