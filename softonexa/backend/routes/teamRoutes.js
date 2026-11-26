import { Router } from 'express'
import {
  getTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} from '../controllers/teamController.js'
import { protect } from '../middleware/authMiddleware.js'
import { sanitizeInput } from '../middleware/securityMiddleware.js'

const router = Router()

router.get('/', getTeamMembers)
router.get('/:id', getTeamMemberById)
router.post('/', protect, sanitizeInput, createTeamMember)
router.put('/:id', protect, sanitizeInput, updateTeamMember)
router.delete('/:id', protect, deleteTeamMember)

export default router

