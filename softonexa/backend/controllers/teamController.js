/**
 * SOFTONEXA - Team Controller
 */

import Team from '../models/Team.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

export const getTeamMembers = async (req, res, next) => {
  try {
    const { department, status } = req.query
    const query = {}

    if (department && department !== 'all') query.department = department
    if (status) query.status = status
    else if (!req.user) query.status = 'active'

    const members = await Team.find(query).sort({ order: 1, createdAt: 1 })
    return sendResponse(res, 200, { data: members })
  } catch (error) {
    next(error)
  }
}

export const getTeamMemberById = async (req, res, next) => {
  try {
    const member = await Team.findById(req.params.id)
    if (!member) return sendError(res, 404, 'Team member not found.')
    return sendResponse(res, 200, { data: member })
  } catch (error) {
    next(error)
  }
}

export const createTeamMember = async (req, res, next) => {
  try {
    const member = await Team.create(req.body)
    return sendResponse(res, 201, {
      message: 'Team member added successfully.',
      data: member
    })
  } catch (error) {
    next(error)
  }
}

export const updateTeamMember = async (req, res, next) => {
  try {
    const member = await Team.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
    if (!member) return sendError(res, 404, 'Team member not found.')
    return sendResponse(res, 200, {
      message: 'Team member updated successfully.',
      data: member
    })
  } catch (error) {
    next(error)
  }
}

export const deleteTeamMember = async (req, res, next) => {
  try {
    const member = await Team.findByIdAndDelete(req.params.id)
    if (!member) return sendError(res, 404, 'Team member not found.')
    return sendResponse(res, 200, { message: 'Team member deleted successfully.' })
  } catch (error) {
    next(error)
  }
}

