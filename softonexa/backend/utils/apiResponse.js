/**
 * SOFTONEXA - Unified API Response Formatter
 * Ensures predictable JSON structure across all API endpoints.
 */

export const sendResponse = (res, statusCode = 200, payload = {}) => {
  return res.status(statusCode).json({
    success: true,
    statusCode,
    timestamp: new Date().toISOString(),
    ...payload
  })
}

export const sendError = (res, statusCode = 500, message = 'Internal Server Error', details = null) => {
  return res.status(statusCode).json({
    success: false,
    statusCode,
    timestamp: new Date().toISOString(),
    error: {
      message,
      ...(details ? { details } : {})
    }
  })
}

