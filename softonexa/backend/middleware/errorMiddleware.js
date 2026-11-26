/**
 * SOFTONEXA - Global Error Handling Middleware
 */

import { sendError } from '../utils/apiResponse.js'

/**
 * 404 Route Not Found Handler
 */
export const notFoundHandler = (req, res, next) => {
  sendError(
    res,
    404,
    `Resource not found: [${req.method}] ${req.originalUrl}`
  )
}

/**
 * Global Exception & Error Handler
 */
export const globalErrorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Internal Server Error'
  let details = null

  // 1. Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    statusCode = 400
    message = `Invalid resource identifier: ${err.value}`
  }

  // 2. Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    statusCode = 409
    const field = Object.keys(err.keyValue || {})[0] || 'field'
    message = `Duplicate entry: A record with that ${field} already exists.`
  }

  // 3. Mongoose Validation Error
  if (err.name === 'ValidationError') {
    statusCode = 422
    message = 'Validation failed on submitted data.'
    details = Object.values(err.errors || {}).map((e) => ({
      field: e.path,
      message: e.message
    }))
  }

  // 4. JWT Errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid authentication token signature.'
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Authentication token expired.'
  }

  // Log server errors in development
  if (process.env.NODE_ENV !== 'production' && statusCode === 500) {
    console.error('💥 [Server Uncaught Error]:', err)
  }

  return sendError(
    res,
    statusCode,
    message,
    process.env.NODE_ENV === 'development' ? details || err.stack : details
  )
}

