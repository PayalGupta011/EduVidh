import { Router } from 'express'
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} from '../controllers/testimonialController.js'
import { protect } from '../middleware/authMiddleware.js'
import { sanitizeInput } from '../middleware/securityMiddleware.js'

const router = Router()

router.get('/', getTestimonials)
router.get('/:id', getTestimonialById)
router.post('/', protect, sanitizeInput, createTestimonial)
router.put('/:id', protect, sanitizeInput, updateTestimonial)
router.delete('/:id', protect, deleteTestimonial)

export default router

