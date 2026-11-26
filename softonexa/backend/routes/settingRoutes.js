import { Router } from 'express'
import { getSettings, updateSetting } from '../controllers/settingController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'
import { sanitizeInput } from '../middleware/securityMiddleware.js'

const router = Router()

router.get('/', getSettings)
router.put('/:key', protect, authorize('superadmin', 'admin'), sanitizeInput, updateSetting)

export default router

