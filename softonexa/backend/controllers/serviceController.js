/**
 * SOFTONEXA - Services Controller
 */

import Service from '../models/Service.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

export const getServices = async (req, res, next) => {
  try {
    const { category, featured, status } = req.query
    const query = {}

    if (category && category !== 'all') query.category = category
    if (featured === 'true') query.isFeatured = true
    if (status) query.status = status
    else if (!req.user) query.status = 'active'

    const services = await Service.find(query).sort({ order: 1, createdAt: 1 })
    return sendResponse(res, 200, { data: services })
  } catch (error) {
    next(error)
  }
}

export const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id)
    if (!service) return sendError(res, 404, 'Service not found.')
    return sendResponse(res, 200, { data: service })
  } catch (error) {
    next(error)
  }
}

export const createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body)
    return sendResponse(res, 201, {
      message: 'Service created successfully.',
      data: service
    })
  } catch (error) {
    next(error)
  }
}

export const updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
    if (!service) return sendError(res, 404, 'Service not found.')
    return sendResponse(res, 200, {
      message: 'Service updated successfully.',
      data: service
    })
  } catch (error) {
    next(error)
  }
}

export const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id)
    if (!service) return sendError(res, 404, 'Service not found.')
    return sendResponse(res, 200, { message: 'Service deleted successfully.' })
  } catch (error) {
    next(error)
  }
}

