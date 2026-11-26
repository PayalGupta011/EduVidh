/**
 * Contact Inquiries Service
 * Manages lead generation, customer contact inquiries, status pipelines, and replies.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'
import apiClient from './apiClient'

export const inquiriesService = {
  async getAll({ search = '', status = 'all' } = {}) {
    try {
      const res = await apiClient.get('/inquiries', { params: { search, status } })
      if (res && res.data && Array.isArray(res.data)) {
        return { success: true, data: res.data }
      }
    } catch (err) {
      // Local fallback if token not present or backend offline
    }

    let items = localDb.get(COLLECTIONS.INQUIRIES) || []

    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (i) =>
          i.fullName?.toLowerCase().includes(q) ||
          i.email?.toLowerCase().includes(q) ||
          i.phone?.toLowerCase().includes(q) ||
          i.service?.toLowerCase().includes(q) ||
          i.message?.toLowerCase().includes(q)
      )
    }

    if (status !== 'all') {
      items = items.filter((i) => i.status === status)
    }

    return { success: true, data: items }
  },

  async getById(id) {
    const item = localDb.getById(COLLECTIONS.INQUIRIES, id)
    if (!item) return { success: false, error: 'Inquiry not found' }
    return { success: true, data: item }
  },

  /**
   * Called by the public website Contact form or Admin Panel
   */
  async create(inquiryData) {
    const payload = {
      ...inquiryData,
      status: 'new',
      replyNote: '',
      createdAt: new Date().toISOString()
    }

    // Try posting to Express Backend API first
    try {
      const res = await apiClient.post('/inquiries', payload)
      if (res && res.data) {
        localDb.create(COLLECTIONS.INQUIRIES, res.data)
        return { success: true, data: res.data }
      }
    } catch (apiErr) {
      // Backend offline or local fallback
    }

    const created = localDb.create(COLLECTIONS.INQUIRIES, payload)
    return { success: true, data: created }
  },

  async updateStatus(id, status, replyNote = '') {
    const updates = { status }
    if (replyNote) updates.replyNote = replyNote
    const updated = localDb.update(COLLECTIONS.INQUIRIES, id, updates)
    return { success: true, data: updated }
  },

  async markAsRead(id) {
    const item = localDb.getById(COLLECTIONS.INQUIRIES, id)
    if (item && item.status === 'new') {
      const updated = localDb.update(COLLECTIONS.INQUIRIES, id, { status: 'read' })
      return { success: true, data: updated }
    }
    return { success: true, data: item }
  },

  async delete(id) {
    localDb.delete(COLLECTIONS.INQUIRIES, id)
    return { success: true }
  },

  async getStats() {
    const items = localDb.get(COLLECTIONS.INQUIRIES) || []
    return {
      total: items.length,
      new: items.filter((i) => i.status === 'new').length,
      read: items.filter((i) => i.status === 'read').length,
      replied: items.filter((i) => i.status === 'replied').length
    }
  }
}

