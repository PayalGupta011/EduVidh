/**
 * Content Management Service
 * Manages Home Page Hero & About Page dynamic copy.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'

export const contentService = {
  async getHomeContent() {
    const data = localDb.get(COLLECTIONS.HOME_CONTENT)
    return { success: true, data }
  },

  async updateHomeContent(updates) {
    const current = localDb.get(COLLECTIONS.HOME_CONTENT) || {}
    const updated = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    localDb.set(COLLECTIONS.HOME_CONTENT, updated)
    return { success: true, data: updated }
  },

  async getAboutContent() {
    const data = localDb.get(COLLECTIONS.ABOUT_CONTENT)
    return { success: true, data }
  },

  async updateAboutContent(updates) {
    const current = localDb.get(COLLECTIONS.ABOUT_CONTENT) || {}
    const updated = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    localDb.set(COLLECTIONS.ABOUT_CONTENT, updated)
    return { success: true, data: updated }
  }
}

