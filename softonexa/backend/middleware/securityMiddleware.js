/**
 * SOFTONEXA - HTTPS & Request Sanitization Middleware
 */

/**
 * Enforces HTTPS in production environments.
 * Checks native TLS (req.secure) as well as reverse proxy headers (x-forwarded-proto).
 */
export const enforceHttps = (req, res, next) => {
  // Only enforce in production when not on localhost
  const isProd = process.env.NODE_ENV === 'production'
  const isLocalhost =
    req.hostname === 'localhost' ||
    req.hostname === '127.0.0.1' ||
    req.hostname.startsWith('192.168.')

  if (isProd && !isLocalhost) {
    const isHttps =
      req.secure ||
      req.headers['x-forwarded-proto'] === 'https' ||
      req.headers['x-forwarded-ssl'] === 'on'

    if (!isHttps) {
      const httpsUrl = `https://${req.headers.host}${req.url}`
      return res.redirect(301, httpsUrl)
    }
  }

  // Set HSTS Header explicitly for defense-in-depth
  if (isProd) {
    res.setHeader(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains; preload'
    )
  }

  next()
}

/**
 * Sanitizes input body to prevent NoSQL injection and strip forbidden characters
 */
export const sanitizeInput = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    const sanitize = (obj) => {
      for (const key of Object.keys(obj)) {
        // Prevent NoSQL injection keys like $gt, $where, etc.
        if (key.startsWith('$')) {
          delete obj[key]
          continue
        }
        if (typeof obj[key] === 'string') {
          // Trim whitespace
          obj[key] = obj[key].trim()
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          sanitize(obj[key])
        }
      }
    }
    sanitize(req.body)
  }
  next()
}

