/**
 * SOFTONEXA - HTTPS & Application Security Configuration
 * Configures enterprise-grade security headers, TLS options,
 * CORS white-listing, and brute-force rate limiters.
 */

import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

// 1. Allowed CORS Origins
export const getAllowedOrigins = () => {
  const defaultOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://localhost:5000',
    'https://softonexa.netlify.app',
    'https://softonexa.com',
    'https://www.softonexa.com'
  ]

  if (process.env.CLIENT_URL) {
    const custom = process.env.CLIENT_URL.split(',').map((url) => url.trim())
    custom.forEach((origin) => {
      if (!defaultOrigins.includes(origin)) defaultOrigins.push(origin)
    })
  }

  return defaultOrigins
}

// 2. CORS Options
export const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser requests or matching origins
    const allowed = getAllowedOrigins()
    if (!origin || allowed.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error(`CORS blocked request from origin: ${origin}`))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'Origin',
    'x-client-timestamp'
  ],
  exposedHeaders: ['Authorization', 'x-request-id', 'Content-Range'],
  maxAge: 86400 // 24 hours pre-flight caching
}

// 3. Helmet Security Headers (HSTS, CSP, Frameguard, XSS filter)
export const helmetOptions = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      imgSrc: ["'self'", 'data:', 'https:', 'blob:'],
      connectSrc: ["'self'", ...getAllowedOrigins()],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: process.env.NODE_ENV === 'production' ? [] : null
    }
  },
  // HTTP Strict Transport Security (HSTS)
  hsts: {
    maxAge: 31536000, // 1 year in seconds
    includeSubDomains: true,
    preload: true
  },
  dnsPrefetchControl: { allow: false },
  frameguard: { action: 'sameorigin' },
  hidePoweredBy: true,
  noSniff: true,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  xssFilter: true
}

// 4. Rate Limiting Configurations
export const createRateLimiter = (options = {}) => {
  return rateLimit({
    windowMs: options.windowMs || 15 * 60 * 1000, // Default 15 minutes
    max: options.max || 100, // Default 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: options.message || 'Too many requests from this IP, please try again later.'
      }
    },
    ...options
  })
}

// Global General API Limiter (300 requests / 15 minutes)
export const globalLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: 'General API request limit exceeded. Please wait a few minutes before trying again.'
})

// Strict Auth / Login Limiter (10 attempts / 15 minutes to prevent brute-force)
export const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many authentication attempts. Please try again after 15 minutes.'
})

// Strict Lead / Inquiry Submission Limiter (15 submissions / hour per IP)
export const inquiryLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  max: 15,
  message: 'Inquiry limit reached. Please wait an hour before submitting another inquiry.'
})

