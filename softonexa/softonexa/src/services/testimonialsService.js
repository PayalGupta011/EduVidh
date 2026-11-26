/**
 * Testimonials Data Service
 * Implements CRUD, rating filtering, status approval, and client feedback management.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'
import { imageStorage } from './db/indexedDb'

export const testimonialsService = {
  async getAll({ search = '', rating = 'all', status = 'all' } = {}) {
    let items = localDb.get(COLLECTIONS.TESTIMONIALS) || []

    items = await Promise.all(
      items.map(async (t) => {
        if (t.avatarId) {
          const stored = await imageStorage.get(t.avatarId)
          if (stored) return { ...t, avatar: stored }
        }
        return t
      })
    )

    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (t) =>
          t.name?.toLowerCase().includes(q) ||
          t.company?.toLowerCase().includes(q) ||
          t.role?.toLowerCase().includes(q) ||
          t.content?.toLowerCase().includes(q)
      )
    }

    if (rating !== 'all') {
      items = items.filter((t) => Number(t.rating) === Number(rating))
    }

    if (status !== 'all') {
      items = items.filter((t) => t.status === status)
    }

    return { success: true, data: items }
  },

  async getById(id) {
    const item = localDb.getById(COLLECTIONS.TESTIMONIALS, id)
    if (!item) return { success: false, error: 'Testimonial not found' }

    if (item.avatarId) {
      const stored = await imageStorage.get(item.avatarId)
      if (stored) item.avatar = stored
    }

    return { success: true, data: item }
  },

  async create(testimonialData) {
    let avatarId = null

    if (typeof testimonialData.avatar === 'string' && testimonialData.avatar.startsWith('data:')) {
      avatarId = `test_avatar_${Date.now()}`
      await imageStorage.save(avatarId, testimonialData.avatar, testimonialData.name)
    }

    const payload = {
      ...testimonialData,
      avatarId: avatarId || testimonialData.avatarId,
      rating: Number(testimonialData.rating) || 5,
      verified: Boolean(testimonialData.verified),
      status: testimonialData.status || 'approved',
      order: testimonialData.order || 99
    }

    const created = localDb.create(COLLECTIONS.TESTIMONIALS, payload)
    return { success: true, data: created }
  },

  async update(id, updates) {
    let avatarId = updates.avatarId

    if (typeof updates.avatar === 'string' && updates.avatar.startsWith('data:')) {
      avatarId = `test_avatar_${Date.now()}`
      await imageStorage.save(avatarId, updates.avatar, updates.name || 'avatar')
    }

    const payload = {
      ...updates,
      avatarId: avatarId !== undefined ? avatarId : updates.avatarId,
      rating: updates.rating !== undefined ? Number(updates.rating) : undefined
    }

    const updated = localDb.update(COLLECTIONS.TESTIMONIALS, id, payload)
    return { success: true, data: updated }
  },

  async delete(id) {
    const existing = localDb.getById(COLLECTIONS.TESTIMONIALS, id)
    if (existing?.avatarId) {
      await imageStorage.delete(existing.avatarId)
    }
    localDb.delete(COLLECTIONS.TESTIMONIALS, id)
    return { success: true }
  },

  async toggleStatus(id) {
    const item = localDb.getById(COLLECTIONS.TESTIMONIALS, id)
    if (!item) return { success: false, error: 'Testimonial not found' }
    const nextStatus = item.status === 'approved' ? 'pending' : 'approved'
    const updated = localDb.update(COLLECTIONS.TESTIMONIALS, id, { status: nextStatus })
    return { success: true, data: updated }
  }
}

