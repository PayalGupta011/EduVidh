/**
 * SOFTONEXA - Projects Controller
 * Handles CRUD and retrieval for case studies & portfolio showcases.
 */

import Project from '../models/Project.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

export const getProjects = async (req, res, next) => {
  try {
    const { category, featured, status } = req.query
    const query = {}

    if (category && category !== 'all') query.category = category
    if (featured === 'true') query.isFeatured = true
    if (status) query.status = status
    else if (!req.user) query.status = 'published' // Public visitors only see published

    const projects = await Project.find(query).sort({ order: 1, createdAt: -1 })
    return sendResponse(res, 200, { data: projects })
  } catch (error) {
    next(error)
  }
}

export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return sendError(res, 404, 'Project not found.')
    return sendResponse(res, 200, { data: project })
  } catch (error) {
    next(error)
  }
}

export const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body)
    return sendResponse(res, 201, {
      message: 'Project created successfully.',
      data: project
    })
  } catch (error) {
    next(error)
  }
}

export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
    if (!project) return sendError(res, 404, 'Project not found.')
    return sendResponse(res, 200, {
      message: 'Project updated successfully.',
      data: project
    })
  } catch (error) {
    next(error)
  }
}

export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) return sendError(res, 404, 'Project not found.')
    return sendResponse(res, 200, { message: 'Project deleted successfully.' })
  } catch (error) {
    next(error)
  }
}

