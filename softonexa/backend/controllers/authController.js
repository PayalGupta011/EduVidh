/**
 * SOFTONEXA - Auth Controller
 * Handles administrator authentication, token issuance, and profile retrieval.
 */

import User from '../models/User.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

// Built-in Demo Credentials Fallback
const DEFAULT_ADMIN = {
  email: 'admin@softonexa.com',
  password: 'admin123',
  name: 'Aman Patel',
  role: 'superadmin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
}

/**
 * @desc    Authenticate admin & return JWT token
 * @route   POST /api/auth/login
 * @access  Public (Rate limited)
 */
export const login = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body

    if (!email || !password) {
      return sendError(res, 400, 'Please provide both email and password.')
    }

    const cleanEmail = email.trim().toLowerCase()
    const cleanPassword = password.trim()

    // 1. Check if user exists in MongoDB
    let user = null
    try {
      user = await User.findOne({ email: cleanEmail }).select('+password')
    } catch (dbErr) {
      // In case DB is not yet connected
    }

    // 2. Validate Password via Mongoose instance method
    if (user) {
      const isMatch = await user.matchPassword(cleanPassword)
      if (!isMatch) {
        return sendError(res, 401, 'Invalid credentials.')
      }

      user.lastLogin = new Date()
      await user.save({ validateBeforeSave: false })

      const token = user.generateAuthToken()

      return sendResponse(res, 200, {
        message: 'Authentication successful.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          lastLogin: user.lastLogin
        }
      })
    }

    // 3. Fallback: Check default demo credentials if DB user is not yet created
    if (
      cleanEmail === DEFAULT_ADMIN.email.toLowerCase() &&
      cleanPassword === DEFAULT_ADMIN.password
    ) {
      // Create temporary fallback User object for token generation
      const tempUser = new User({
        _id: 'usr_admin_default_01',
        name: DEFAULT_ADMIN.name,
        email: DEFAULT_ADMIN.email,
        role: DEFAULT_ADMIN.role,
        avatar: DEFAULT_ADMIN.avatar
      })

      const token = tempUser.generateAuthToken()

      return sendResponse(res, 200, {
        message: 'Authenticated via Administrator Profile.',
        token,
        user: {
          id: tempUser._id,
          name: tempUser.name,
          email: tempUser.email,
          role: tempUser.role,
          avatar: tempUser.avatar,
          lastLogin: new Date()
        }
      })
    }

    return sendError(
      res,
      401,
      'Invalid email or password. Use: admin@softonexa.com / admin123'
    )
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Get currently logged in admin profile
 * @route   GET /api/auth/me
 * @access  Private (JWT Required)
 */
export const getMe = async (req, res, next) => {
  try {
    const user = req.user
    if (!user) {
      return sendError(res, 404, 'User profile not found.')
    }

    return sendResponse(res, 200, {
      data: user
    })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Register a new admin/editor user
 * @route   POST /api/auth/register
 * @access  Private (Superadmin only)
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body

    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      return sendError(res, 409, 'User with this email already exists.')
    }

    const newUser = await User.create({
      name,
      email,
      password,
      role: role || 'admin'
    })

    return sendResponse(res, 201, {
      message: 'New user registered successfully.',
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Logout admin
 * @route   POST /api/auth/logout
 * @access  Private
 */
export const logout = async (req, res) => {
  res.clearCookie('softonexa_token')
  return sendResponse(res, 200, {
    message: 'Logged out successfully.'
  })
}

