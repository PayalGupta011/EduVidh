import { Router } from 'express'
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js'
import { protect } from '../middleware/authMiddleware.js'
import { sanitizeInput } from '../middleware/securityMiddleware.js'

const router = Router()

router.get('/', getProjects)
router.get('/:id', getProjectById)
router.post('/', protect, sanitizeInput, createProject)
router.put('/:id', protect, sanitizeInput, updateProject)
router.delete('/:id', protect, deleteProject)

export default router

