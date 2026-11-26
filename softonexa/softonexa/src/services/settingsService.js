/**
 * Website Settings Service
 * Manages company identity, contact numbers, emails, addresses, social channels, and SEO tags.
 */

import { localDb, COLLECTIONS } from './db/localStorageDb'

export const settingsService = {
  async getSettings() {
    const data = localDb.get(COLLECTIONS.SETTINGS)
    return { success: true, data }
  },

  async updateSettings(updates) {
    const current = localDb.get(COLLECTIONS.SETTINGS) || {}
    const updated = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    localDb.set(COLLECTIONS.SETTINGS, updated)
    return { success: true, data: updated }
  }
}

