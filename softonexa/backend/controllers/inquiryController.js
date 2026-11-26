/**
 * SOFTONEXA - Inquiry Controller
 * Manages public lead submissions and admin inquiries pipeline.
 */

import Inquiry from '../models/Inquiry.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

// In-Memory Fallback Store if MongoDB is connecting or offline
const inMemoryInquiries = []

/**
 * @desc    Submit a new lead capture inquiry
 * @route   POST /api/inquiries
 * @access  Public (Rate limited)
 */
export const createInquiry = async (req, res, next) => {
  try {
    const { fullName, email, phone, service, message, source } = req.body

    // 1. Validate Required Fields
    if (!fullName || !email || !phone) {
      return sendError(res, 400, 'Full name, email, and phone number are required.')
    }

    // 2. Validate Indian Mobile Number (10 digits starting 6-9)
    const cleanPhone = String(phone).replace(/\D/g, '').slice(-10)
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return sendError(
        res,
        400,
        'Please enter a valid 10-digit Indian mobile number.'
      )
    }

    // 3. Validate Email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email.trim())) {
      return sendError(res, 400, 'Please enter a valid email address.')
    }

    const clientIp =
      req.headers['x-forwarded-for']?.split(',')[0] || req.socket?.remoteAddress || ''

    const inquiryPayload = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: cleanPhone,
      service: service || 'Website Development',
      message: message ? message.trim() : '',
      source: source || 'lead_popup',
      status: 'new',
      ipAddress: clientIp
    }

    let createdInquiry = null

    try {
      createdInquiry = await Inquiry.create(inquiryPayload)
    } catch (dbErr) {
      // Fallback: Save to in-memory store so no lead is lost!
      const fallbackItem = {
        _id: `inq_mem_${Date.now()}`,
        ...inquiryPayload,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      inMemoryInquiries.unshift(fallbackItem)
      createdInquiry = fallbackItem
    }

    console.log(
      `🔔 [New Lead Inquiry] ${inquiryPayload.fullName} (${inquiryPayload.phone}) interested in: ${inquiryPayload.service}`
    )

    return sendResponse(res, 201, {
      message: 'Thank You! Your inquiry has been received. Our team will contact you shortly.',
      data: createdInquiry
    })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Get all inquiries with filtering & search
 * @route   GET /api/inquiries
 * @access  Private (Admin)
 */
export const getInquiries = async (req, res, next) => {
  try {
    const { search = '', status = 'all', page = 1, limit = 50 } = req.query

    const query = {}
    if (status !== 'all') {
      query.status = status
    }

    if (search.trim()) {
      const q = search.trim()
      query.$or = [
        { fullName: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { phone: { $regex: q, $options: 'i' } },
        { service: { $regex: q, $options: 'i' } }
      ]
    }

    let items = []
    let total = 0

    try {
      total = await Inquiry.countDocuments(query)
      items = await Inquiry.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit))
    } catch (dbErr) {
      // Return in-memory fallback
      items = inMemoryInquiries
      total = inMemoryInquiries.length
    }

    return sendResponse(res, 200, {
      data: items,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit)
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Get single inquiry by ID
 * @route   GET /api/inquiries/:id
 * @access  Private (Admin)
 */
export const getInquiryById = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id)
    if (!inquiry) {
      return sendError(res, 404, 'Inquiry not found.')
    }
    return sendResponse(res, 200, { data: inquiry })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Update inquiry status & reply note
 * @route   PUT /api/inquiries/:id/status
 * @access  Private (Admin)
 */
export const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status, replyNote } = req.body

    const updates = {}
    if (status) updates.status = status
    if (replyNote !== undefined) updates.replyNote = replyNote

    const updated = await Inquiry.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    })

    if (!updated) {
      return sendError(res, 404, 'Inquiry not found.')
    }

    return sendResponse(res, 200, {
      message: 'Inquiry updated successfully.',
      data: updated
    })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Delete inquiry
 * @route   DELETE /api/inquiries/:id
 * @access  Private (Admin)
 */
export const deleteInquiry = async (req, res, next) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id)
    if (!deleted) {
      return sendError(res, 404, 'Inquiry not found.')
    }

    return sendResponse(res, 200, {
      message: 'Inquiry deleted successfully.'
    })
  } catch (error) {
    next(error)
  }
}

/**
 * @desc    Get inquiry analytics & summary counts
 * @route   GET /api/inquiries/stats
 * @access  Private (Admin)
 */
export const getInquiryStats = async (req, res, next) => {
  try {
    let total = 0,
      newCount = 0,
      readCount = 0,
      repliedCount = 0

    try {
      total = await Inquiry.countDocuments()
      newCount = await Inquiry.countDocuments({ status: 'new' })
      readCount = await Inquiry.countDocuments({ status: 'read' })
      repliedCount = await Inquiry.countDocuments({ status: 'replied' })
    } catch (dbErr) {
      total = inMemoryInquiries.length
      newCount = inMemoryInquiries.filter((i) => i.status === 'new').length
      readCount = inMemoryInquiries.filter((i) => i.status === 'read').length
      repliedCount = inMemoryInquiries.filter((i) => i.status === 'replied').length
    }

    return sendResponse(res, 200, {
      data: {
        total,
        new: newCount,
        read: readCount,
        replied: repliedCount
      }
    })
  } catch (error) {
    next(error)
  }
}

