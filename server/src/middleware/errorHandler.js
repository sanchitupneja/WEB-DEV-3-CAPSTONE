import { ApiError } from '../utils/ApiError.js'
import { isProd } from '../config/env.js'

export function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}

export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Something went wrong.'
  let details = err.details

  if (err.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation failed.'
    details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }))
  }

  if (err.name === 'CastError') {
    statusCode = 400
    message = `Invalid ${err.path}: ${err.value}`
  }

  if (err.code === 11000) {
    statusCode = 409
    const field = Object.keys(err.keyValue || {})[0]
    message = field ? `${field} already exists.` : 'Duplicate value.'
    details = err.keyValue
  }

  if (!isProd && statusCode >= 500) {
    console.error(err)
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
    ...(!isProd && statusCode >= 500 ? { stack: err.stack } : {}),
  })
}
