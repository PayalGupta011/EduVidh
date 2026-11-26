import { Router } from 'express'
import { login, getMe, register, logout } from '../controllers/authController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'
import { authLimiter } from '../config/security.js'

const router = Router()

router.post('/login', authLimiter, login)
router.get('/me', protect, getMe)
router.post('/register', protect, authorize('superadmin'), register)
router.post('/logout', protect, logout)

export default router

