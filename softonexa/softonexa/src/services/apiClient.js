/**
 * SOFTONEXA - Unified API Client
 * Connects frontend React components to Express backend with
 * automatic JWT Bearer token injection, timeout handling,
 * and graceful fallback.
 */

import { ENV } from '../config/env'

const AUTH_TOKEN_KEY = 'softonexa_admin_jwt_token'

export const apiClient = {
  /**
   * Generic Fetch Wrapper
   */
  async request(endpoint, options = {}) {
    const url = endpoint.startsWith('http') ? endpoint : `${ENV.API_URL}${endpoint}`

    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers
    }

    // Attach JWT token if authenticated
    try {
      const token = localStorage.getItem(AUTH_TOKEN_KEY)
      if (token && !headers.Authorization) {
        headers.Authorization = `Bearer ${token}`
      }
    } catch (e) {}

    const config = {
      ...options,
      headers
    }

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), options.timeout || 10000)

      const response = await fetch(url, {
        ...config,
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data?.error?.message || `API Error (${response.status})`)
      }

      return data
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please check your network connection.')
      }
      throw error
    }
  },

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' })
  },

  post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body)
    })
  },

  put(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body)
    })
  },

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' })
  }
}

export default apiClient

