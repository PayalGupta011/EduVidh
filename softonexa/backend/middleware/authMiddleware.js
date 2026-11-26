/**
 * SOFTONEXA - Authentication & Authorization Middleware
 * Verifies JWT tokens and enforces Role-Based Access Control (RBAC).
 */

import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { sendError } from '../utils/apiResponse.js'

/**
 * Protect routes: Requires valid Bearer JWT in Authorization header
 */
export const protect = async (req, res, next) => {
  let token = null

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1]
  } else if (req.cookies && req.cookies.softonexa_token) {
    token = req.cookies.softonexa_token
  }

  if (!token) {
    return sendError(res, 401, 'Access denied. No authentication token provided.')
  }

  try {
    const secret = process.env.JWT_SECRET || 'softonexa_jwt_default_secret_key_2025'
    const decoded = jwt.verify(token, secret)

    // Find user in DB (if connected)
    try {
      const user = await User.findById(decoded.id).select('-password')
      if (user) {
        if (user.status === 'suspended') {
          return sendError(res, 403, 'Account is suspended. Please contact administrator.')
        }
        req.user = user
        return next()
      }
    } catch (dbErr) {
      // In case DB is not reachable or fallback mode
    }

    // Fallback: Use decoded token payload
    req.user = {
      _id: decoded.id,
      email: decoded.email,
      role: decoded.role || 'admin'
    }

    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return sendError(res, 401, 'Authentication token has expired. Please login again.')
    }
    return sendError(res, 401, 'Invalid authentication token.')
  }
}

/**
 * Authorize roles: e.g. authorize('superadmin', 'admin')
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendError(
        res,
        403,
        `Role '${req.user ? req.user.role : 'guest'}' is not authorized to access this resource.`
      )
    }
    next()
  }
}

