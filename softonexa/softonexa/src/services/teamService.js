/**
 * Team Members Data Service
 * Implements CRUD, search, department filtering, and avatar management.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'
import { imageStorage } from './db/indexedDb'
import apiClient from './apiClient'

export const teamService = {
  async getAll({ search = '', department = 'all', status = 'all' } = {}) {
    try {
      const res = await apiClient.get('/team', { params: { search, department, status } })
      if (res && res.data && Array.isArray(res.data) && res.data.length > 0) {
        return { success: true, data: res.data }
      }
    } catch (err) {
      // Backend offline or local fallback
    }

    let items = localDb.get(COLLECTIONS.TEAM) || []

    items = await Promise.all(
      items.map(async (m) => {
        if (m.avatarId) {
          const stored = await imageStorage.get(m.avatarId)
          if (stored) return { ...m, avatar: stored }
        }
        return m
      })
    )

    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (m) =>
          m.name?.toLowerCase().includes(q) ||
          m.role?.toLowerCase().includes(q) ||
          m.department?.toLowerCase().includes(q) ||
          m.bio?.toLowerCase().includes(q)
      )
    }

    if (department !== 'all') {
      items = items.filter((m) => m.department?.toLowerCase() === department.toLowerCase())
    }

    if (status !== 'all') {
      items = items.filter((m) => m.status === status)
    }

    return { success: true, data: items }
  },

  async getById(id) {
    const item = localDb.getById(COLLECTIONS.TEAM, id)
    if (!item) return { success: false, error: 'Team member not found' }

    if (item.avatarId) {
      const stored = await imageStorage.get(item.avatarId)
      if (stored) item.avatar = stored
    }

    return { success: true, data: item }
  },

  async create(memberData) {
    let avatarId = null

    if (typeof memberData.avatar === 'string' && memberData.avatar.startsWith('data:')) {
      avatarId = `team_avatar_${Date.now()}`
      await imageStorage.save(avatarId, memberData.avatar, memberData.name)
    }

    const payload = {
      ...memberData,
      avatarId: avatarId || memberData.avatarId,
      status: memberData.status || 'active',
      order: memberData.order || 99
    }

    const created = localDb.create(COLLECTIONS.TEAM, payload)
    return { success: true, data: created }
  },

  async update(id, updates) {
    let avatarId = updates.avatarId

    if (typeof updates.avatar === 'string' && updates.avatar.startsWith('data:')) {
      avatarId = `team_avatar_${Date.now()}`
      await imageStorage.save(avatarId, updates.avatar, updates.name || 'avatar')
    }

    const payload = {
      ...updates,
      avatarId: avatarId !== undefined ? avatarId : updates.avatarId
    }

    const updated = localDb.update(COLLECTIONS.TEAM, id, payload)
    return { success: true, data: updated }
  },

  async delete(id) {
    const existing = localDb.getById(COLLECTIONS.TEAM, id)
    if (existing?.avatarId) {
      await imageStorage.delete(existing.avatarId)
    }
    localDb.delete(COLLECTIONS.TEAM, id)
    return { success: true }
  },

  async toggleStatus(id) {
    const item = localDb.getById(COLLECTIONS.TEAM, id)
    if (!item) return { success: false, error: 'Member not found' }
    const nextStatus = item.status === 'active' ? 'inactive' : 'active'
    const updated = localDb.update(COLLECTIONS.TEAM, id, { status: nextStatus })
    return { success: true, data: updated }
  }
}

