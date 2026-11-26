/**
 * SOFTONEXA - Health & Diagnostics Controller
 */

import { getDbStatus } from '../config/db.js'
import { sendResponse } from '../utils/apiResponse.js'

export const getHealth = (req, res) => {
  const dbStatus = getDbStatus()

  return sendResponse(res, 200, {
    status: 'ONLINE',
    service: 'SOFTONEXA Enterprise Backend API',
    version: '1.0.0',
    protocol: req.protocol,
    secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
    uptime: `${process.uptime().toFixed(1)} seconds`,
    environment: process.env.NODE_ENV || 'development',
    database: {
      connected: dbStatus.connected,
      state: ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'][dbStatus.readyState] || 'Unknown',
      name: dbStatus.dbName
    },
    system: {
      platform: process.platform,
      nodeVersion: process.version,
      memoryUsage: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`
    }
  })
}

