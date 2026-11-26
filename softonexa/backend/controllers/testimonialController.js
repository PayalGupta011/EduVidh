/**
 * SOFTONEXA - Testimonials Controller
 */

import Testimonial from '../models/Testimonial.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

export const getTestimonials = async (req, res, next) => {
  try {
    const { status } = req.query
    const query = {}
    if (status) query.status = status
    else if (!req.user) query.status = 'active'

    const testimonials = await Testimonial.find(query).sort({ order: 1, createdAt: -1 })
    return sendResponse(res, 200, { data: testimonials })
  } catch (error) {
    next(error)
  }
}

export const getTestimonialById = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id)
    if (!testimonial) return sendError(res, 404, 'Testimonial not found.')
    return sendResponse(res, 200, { data: testimonial })
  } catch (error) {
    next(error)
  }
}

export const createTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.create(req.body)
    return sendResponse(res, 201, {
      message: 'Testimonial created successfully.',
      data: testimonial
    })
  } catch (error) {
    next(error)
  }
}

export const updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
    if (!testimonial) return sendError(res, 404, 'Testimonial not found.')
    return sendResponse(res, 200, {
      message: 'Testimonial updated successfully.',
      data: testimonial
    })
  } catch (error) {
    next(error)
  }
}

export const deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id)
    if (!testimonial) return sendError(res, 404, 'Testimonial not found.')
    return sendResponse(res, 200, { message: 'Testimonial deleted successfully.' })
  } catch (error) {
    next(error)
  }
}

