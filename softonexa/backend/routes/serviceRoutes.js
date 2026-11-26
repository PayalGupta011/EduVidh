import { Router } from 'express'
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService
} from '../controllers/serviceController.js'
import { protect } from '../middleware/authMiddleware.js'
import { sanitizeInput } from '../middleware/securityMiddleware.js'

const router = Router()

router.get('/', getServices)
router.get('/:id', getServiceById)
router.post('/', protect, sanitizeInput, createService)
router.put('/:id', protect, sanitizeInput, updateService)
router.delete('/:id', protect, deleteService)

export default router

