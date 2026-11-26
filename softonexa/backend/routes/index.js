/**
 * SOFTONEXA - Primary API Router
 * Aggregates all modular sub-routers with clean API versioning.
 */

import { Router } from 'express'
import authRoutes from './authRoutes.js'
import inquiryRoutes from './inquiryRoutes.js'
import projectRoutes from './projectRoutes.js'
import serviceRoutes from './serviceRoutes.js'
import teamRoutes from './teamRoutes.js'
import testimonialRoutes from './testimonialRoutes.js'
import settingRoutes from './settingRoutes.js'
import healthRoutes from './healthRoutes.js'

const apiRouter = Router()

// Health check endpoint (/api/health)
apiRouter.use('/health', healthRoutes)

// Core entity endpoints
apiRouter.use('/auth', authRoutes)
apiRouter.use('/inquiries', inquiryRoutes)
apiRouter.use('/projects', projectRoutes)
apiRouter.use('/services', serviceRoutes)
apiRouter.use('/team', teamRoutes)
apiRouter.use('/testimonials', testimonialRoutes)
apiRouter.use('/settings', settingRoutes)

export default apiRouter

