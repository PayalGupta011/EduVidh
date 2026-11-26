import { Router } from 'express'
import {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  deleteInquiry,
  getInquiryStats
} from '../controllers/inquiryController.js'
import { protect } from '../middleware/authMiddleware.js'
import { inquiryLimiter } from '../config/security.js'
import { sanitizeInput } from '../middleware/securityMiddleware.js'

const router = Router()

// Public route: submit inquiry with strict rate limiting & sanitization
router.post('/', inquiryLimiter, sanitizeInput, createInquiry)

// Protected Admin routes
router.get('/', protect, getInquiries)
router.get('/stats', protect, getInquiryStats)
router.get('/:id', protect, getInquiryById)
router.put('/:id/status', protect, sanitizeInput, updateInquiryStatus)
router.delete('/:id', protect, deleteInquiry)

export default router

