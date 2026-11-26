/**
 * Services Data Service
 * Implements full CRUD, search, category filtering, and status management.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'
import { imageStorage } from './db/indexedDb'

export const servicesService = {
  async getAll({ search = '', category = 'all', status = 'all' } = {}) {
    let items = localDb.get(COLLECTIONS.SERVICES) || []

    // Hydrate any IndexedDB image assets
    items = await Promise.all(
      items.map(async (item) => {
        if (item.illustrationId) {
          const stored = await imageStorage.get(item.illustrationId)
          if (stored) return { ...item, illustration: stored }
        }
        return item
      })
    )

    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (i) =>
          i.title?.toLowerCase().includes(q) ||
          i.description?.toLowerCase().includes(q) ||
          i.category?.toLowerCase().includes(q)
      )
    }

    if (category !== 'all') {
      items = items.filter((i) => i.category?.toLowerCase() === category.toLowerCase())
    }

    if (status !== 'all') {
      items = items.filter((i) => i.status === status)
    }

    return { success: true, data: items }
  },

  async getById(id) {
    const item = localDb.getById(COLLECTIONS.SERVICES, id)
    if (!item) return { success: false, error: 'Service not found' }

    if (item.illustrationId) {
      const stored = await imageStorage.get(item.illustrationId)
      if (stored) item.illustration = stored
    }

    return { success: true, data: item }
  },

  async create(serviceData) {
    let illustrationId = null
    let illustrationData = serviceData.illustration

    // If uploaded as Base64 or Blob, store in IndexedDB
    if (typeof illustrationData === 'string' && illustrationData.startsWith('data:')) {
      illustrationId = `asset_${Date.now()}`
      await imageStorage.save(illustrationId, illustrationData, serviceData.title)
    }

    const payload = {
      ...serviceData,
      illustrationId: illustrationId || serviceData.illustrationId,
      status: serviceData.status || 'active',
      featured: Boolean(serviceData.featured),
      order: serviceData.order || 99
    }

    const created = localDb.create(COLLECTIONS.SERVICES, payload)
    return { success: true, data: created }
  },

  async update(id, updates) {
    let illustrationId = updates.illustrationId

    if (typeof updates.illustration === 'string' && updates.illustration.startsWith('data:')) {
      illustrationId = `asset_${Date.now()}`
      await imageStorage.save(illustrationId, updates.illustration, updates.title || 'service')
    }

    const payload = {
      ...updates,
      illustrationId: illustrationId !== undefined ? illustrationId : updates.illustrationId
    }

    const updated = localDb.update(COLLECTIONS.SERVICES, id, payload)
    return { success: true, data: updated }
  },

  async delete(id) {
    const existing = localDb.getById(COLLECTIONS.SERVICES, id)
    if (existing?.illustrationId) {
      await imageStorage.delete(existing.illustrationId)
    }
    localDb.delete(COLLECTIONS.SERVICES, id)
    return { success: true }
  },

  async toggleFeatured(id) {
    const item = localDb.getById(COLLECTIONS.SERVICES, id)
    if (!item) return { success: false, error: 'Service not found' }
    const updated = localDb.update(COLLECTIONS.SERVICES, id, { featured: !item.featured })
    return { success: true, data: updated }
  },

  async toggleStatus(id) {
    const item = localDb.getById(COLLECTIONS.SERVICES, id)
    if (!item) return { success: false, error: 'Service not found' }
    const nextStatus = item.status === 'active' ? 'draft' : 'active'
    const updated = localDb.update(COLLECTIONS.SERVICES, id, { status: nextStatus })
    return { success: true, data: updated }
  }
}

