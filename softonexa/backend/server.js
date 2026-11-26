/**
 * SOFTONEXA — Enterprise Backend Server (Express & MVC)
 * Built for high performance, reliability, and HTTPS security.
 */

import express from 'express'
import http from 'http'
import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'

import { connectDB } from './config/db.js'
import {
  corsOptions,
  helmetOptions,
  globalLimiter
} from './config/security.js'
import { enforceHttps } from './middleware/securityMiddleware.js'
import {
  notFoundHandler,
  globalErrorHandler
} from './middleware/errorMiddleware.js'
import apiRouter from './routes/index.js'

// 1. Load Environment Configuration
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Prioritize backend/.env, fallback to root .env
const localEnvPath = path.resolve(__dirname, '.env')
const rootEnvPath = path.resolve(__dirname, '../.env')

if (fs.existsSync(localEnvPath)) {
  dotenv.config({ path: localEnvPath })
} else if (fs.existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath })
} else {
  dotenv.config()
}

const PORT = parseInt(process.env.PORT, 10) || 5000
const NODE_ENV = process.env.NODE_ENV || 'development'

// 2. Initialize Express Application
const app = express()

// Trust reverse proxy (for rate limiting, IP detection, and HTTPS redirects)
app.set('trust proxy', 1)

// 3. Connect to Database (Resilient)
connectDB()

// 4. Global Security & Performance Middleware
// 4a. HTTPS Enforcement in production
app.use(enforceHttps)

// 4b. Security Headers via Helmet (HSTS, CSP, X-Frame-Options, XSS protection)
app.use(helmet(helmetOptions))

// 4c. CORS Protection
app.use(cors(corsOptions))

// 4d. Response Compression (Gzip / Brotli)
app.use(compression())

// 4e. Body Parsers with payload size limits to prevent memory exhaustion
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(cookieParser())

// 4f. HTTP Request Logging
if (NODE_ENV === 'development') {
  app.use(morgan('dev'))
} else {
  app.use(morgan('combined'))
}

// 4g. Rate Limiting (Brute-Force & DDoS mitigation)
app.use('/api', globalLimiter)

// 5. Root Welcome & Health Check
app.get('/', (req, res) => {
  res.json({
    name: 'Eduvidh Software & IT Services API',
    status: 'ONLINE',
    version: '1.0.0',
    documentation: '/api/health',
    security: {
      httpsEnforced: NODE_ENV === 'production',
      hstsEnabled: true,
      rateLimited: true
    },
    timestamp: new Date().toISOString()
  })
})

// 6. Mount API Modular Routes
app.use('/api', apiRouter)

// 7. Error Handling Pipeline
app.use(notFoundHandler)
app.use(globalErrorHandler)

// 8. Server Protocol (HTTPS with local SSL certs or HTTP for Cloud/Reverse Proxy)
let server = null
const sslKeyPath = process.env.SSL_KEY_PATH
const sslCertPath = process.env.SSL_CERT_PATH

if (sslKeyPath && sslCertPath && fs.existsSync(sslKeyPath) && fs.existsSync(sslCertPath)) {
  try {
    const sslOptions = {
      key: fs.readFileSync(sslKeyPath),
      cert: fs.readFileSync(sslCertPath)
    }
    server = https.createServer(sslOptions, app)
    console.log('🔒 [Security] Native HTTPS SSL certificates loaded.')
  } catch (err) {
    console.warn('⚠️  [Security Warning] Failed to load SSL files. Falling back to HTTP:', err.message)
    server = http.createServer(app)
  }
} else {
  // Standard server: TLS is typically terminated by Reverse Proxy (Cloudflare / Netlify / Nginx / AWS)
  server = http.createServer(app)
}

// 9. Start Server Listener with Automatic Port Fallback
let currentPort = PORT

const startListener = (p) => {
  server.listen(p, () => {
    const protocol = server instanceof https.Server ? 'https' : 'http'
    console.log(`
╔══════════════════════════════════════════════════════════════════╗
║              🚀 SOFTONEXA ENTERPRISE BACKEND ONLINE              ║
╠══════════════════════════════════════════════════════════════════╣
║  • Protocol    : ${protocol.toUpperCase().padEnd(46)}║
║  • Port        : ${String(p).padEnd(46)}║
║  • Environment : ${NODE_ENV.padEnd(46)}║
║  • Health Check: ${`${protocol}://localhost:${p}/api/health`.padEnd(46)}║
║  • API Base    : ${`${protocol}://localhost:${p}/api`.padEnd(46)}║
║  • Security    : Helmet (HSTS), CORS, Rate Limit, Sanitized Body ║
╚══════════════════════════════════════════════════════════════════╝
    `)
  })
}

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.warn(`⚠️  Port ${currentPort} is currently occupied. Automatically retrying on port ${currentPort + 1}...`)
    currentPort += 1
    startListener(currentPort)
  } else {
    console.error('❌ Server startup error:', err)
  }
})

startListener(currentPort)

// 10. Graceful Shutdown Handlers
const handleGracefulShutdown = (signal) => {
  console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`)
  server.close(() => {
    console.log('🚪 HTTP/S server closed.')
    process.exit(0)
  })

  // Force shutdown after 10 seconds if hanging
  setTimeout(() => {
    console.error('⚠️  Forced shutdown after timeout.')
    process.exit(1)
  }, 10000)
}

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'))
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'))

export default app
