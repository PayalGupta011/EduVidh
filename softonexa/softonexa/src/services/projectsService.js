/**
 * Projects Data Service
 * Implements CRUD, search, category filtering, featured status, and image management.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'
import { imageStorage } from './db/indexedDb'

export const projectsService = {
  async getAll({ search = '', category = 'all', status = 'all' } = {}) {
    let items = localDb.get(COLLECTIONS.PROJECTS) || []

    items = await Promise.all(
      items.map(async (item) => {
        if (item.imageId) {
          const stored = await imageStorage.get(item.imageId)
          if (stored) return { ...item, image: stored }
        }
        return item
      })
    )

    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.client?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.tags?.some((t) => (typeof t === 'string' ? t : t.name).toLowerCase().includes(q))
      )
    }

    if (category !== 'all') {
      items = items.filter((p) => p.category?.toLowerCase() === category.toLowerCase())
    }

    if (status !== 'all') {
      items = items.filter((p) => p.status === status)
    }

    return { success: true, data: items }
  },

  async getById(id) {
    const item = localDb.getById(COLLECTIONS.PROJECTS, id)
    if (!item) return { success: false, error: 'Project not found' }

    if (item.imageId) {
      const stored = await imageStorage.get(item.imageId)
      if (stored) item.image = stored
    }

    return { success: true, data: item }
  },

  async create(projectData) {
    let imageId = null

    if (typeof projectData.image === 'string' && projectData.image.startsWith('data:')) {
      imageId = `proj_img_${Date.now()}`
      await imageStorage.save(imageId, projectData.image, projectData.title)
    }

    const payload = {
      ...projectData,
      imageId: imageId || projectData.imageId,
      tags: Array.isArray(projectData.tags) ? projectData.tags : [],
      status: projectData.status || 'published',
      isFeatured: Boolean(projectData.isFeatured),
      order: projectData.order || 99
    }

    const created = localDb.create(COLLECTIONS.PROJECTS, payload)
    return { success: true, data: created }
  },

  async update(id, updates) {
    let imageId = updates.imageId

    if (typeof updates.image === 'string' && updates.image.startsWith('data:')) {
      imageId = `proj_img_${Date.now()}`
      await imageStorage.save(imageId, updates.image, updates.title || 'project')
    }

    const payload = {
      ...updates,
      imageId: imageId !== undefined ? imageId : updates.imageId
    }

    const updated = localDb.update(COLLECTIONS.PROJECTS, id, payload)
    return { success: true, data: updated }
  },

  async delete(id) {
    const existing = localDb.getById(COLLECTIONS.PROJECTS, id)
    if (existing?.imageId) {
      await imageStorage.delete(existing.imageId)
    }
    localDb.delete(COLLECTIONS.PROJECTS, id)
    return { success: true }
  },

  async toggleFeatured(id) {
    const item = localDb.getById(COLLECTIONS.PROJECTS, id)
    if (!item) return { success: false, error: 'Project not found' }
    const updated = localDb.update(COLLECTIONS.PROJECTS, id, { isFeatured: !item.isFeatured })
    return { success: true, data: updated }
  },

  async toggleStatus(id) {
    const item = localDb.getById(COLLECTIONS.PROJECTS, id)
    if (!item) return { success: false, error: 'Project not found' }
    const nextStatus = item.status === 'published' ? 'draft' : 'published'
    const updated = localDb.update(COLLECTIONS.PROJECTS, id, { status: nextStatus })
    return { success: true, data: updated }
  }
}

