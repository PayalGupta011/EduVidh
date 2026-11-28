/**
 * Admin Authentication Service (Frontend-Only Architecture)
 * Validates demo credentials and manages session persistence in localStorage.
 * Ready to be swapped with real backend JWT authentication later.
 */

import apiClient from './apiClient'

const AUTH_TOKEN_KEY = 'softonexa_admin_jwt_token'
const AUTH_USER_KEY = 'softonexa_admin_session_user'

// Configurable Demo Admin Credentials
export const DEMO_CREDENTIALS = {
  email: 'admin@softonexa.com',
  password: 'admin123',
  name: 'Aman Patel',
  role: 'Super Administrator',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
}

export const authService = {
  /**
   * Login with email and password
   * @param {Object} credentials 
   * @returns {Promise<{success: boolean, user?: Object, error?: string}>}
   */
  async login({ email, password, rememberMe = true }) {
    const cleanEmail = String(email || '').trim().toLowerCase()
    const cleanPassword = String(password || '').trim()

    // 1. Try Live Express Backend API Login First
    try {
      const res = await apiClient.post('/auth/login', {
        email: cleanEmail,
        password: cleanPassword,
        rememberMe
      })

      if (res && res.token && res.user) {
        try {
          localStorage.setItem(AUTH_TOKEN_KEY, res.token)
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.user))
          if (rememberMe) {
            localStorage.setItem('softonexa_admin_remember', 'true')
          } else {
            localStorage.removeItem('softonexa_admin_remember')
          }
        } catch (e) {}

        return { success: true, user: res.user, token: res.token }
      }
    } catch (apiErr) {
      // Backend offline or invalid credentials
      if (apiErr.message && !apiErr.message.includes('Failed to fetch') && !apiErr.message.includes('API Error')) {
        // Returned specific error like "Invalid credentials"
        if (cleanEmail !== DEMO_CREDENTIALS.email.toLowerCase() || cleanPassword !== DEMO_CREDENTIALS.password) {
          return { success: false, error: apiErr.message }
        }
      }
    }

    // 2. Resilient Fallback to Demo Credentials
    if (
      cleanEmail === DEMO_CREDENTIALS.email.toLowerCase() &&
      cleanPassword === DEMO_CREDENTIALS.password
    ) {
      const user = {
        id: 'usr_admin_01',
        email: DEMO_CREDENTIALS.email,
        name: DEMO_CREDENTIALS.name,
        role: DEMO_CREDENTIALS.role,
        avatar: DEMO_CREDENTIALS.avatar,
        lastLogin: new Date().toISOString()
      }

      const mockToken = `sftnx_jwt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      try {
        localStorage.setItem(AUTH_TOKEN_KEY, mockToken)
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
        if (rememberMe) {
          localStorage.setItem('softonexa_admin_remember', 'true')
        } else {
          localStorage.removeItem('softonexa_admin_remember')
        }
      } catch (e) {
        console.error('Failed to save session:', e)
      }

      return { success: true, user, token: mockToken }
    }

    return {
      success: false,
      error: 'Invalid email or password. Please use demo credentials: admin@softonexa.com / admin123'
    }
  },

  /**
   * Logout current administrator
   */
  async logout() {
    try {
      localStorage.removeItem(AUTH_TOKEN_KEY)
      localStorage.removeItem(AUTH_USER_KEY)
    } catch (e) {}
    return { success: true }
  },

  /**
   * Get current authenticated user profile
   */
  getCurrentUser() {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY)
      return raw ? JSON.parse(raw) : null
    } catch (e) {
      return null
    }
  },

  /**
   * Check if current session is authenticated
   */
  isAuthenticated() {
    try {
      const token = localStorage.getItem(AUTH_TOKEN_KEY)
      const user = localStorage.getItem(AUTH_USER_KEY)
      return Boolean(token && user)
    } catch (e) {
      return false
    }
  },

  /**
   * Get auth token for upcoming backend API requests
   */
  getToken() {
    try {
      return localStorage.getItem(AUTH_TOKEN_KEY)
    } catch (e) {
      return null
    }
  }
}

