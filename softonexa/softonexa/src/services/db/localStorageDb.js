/**
 * LocalStorage Database Engine
 * Generic, resilient entity store with automatic initial seed data,
 * immutable updates, and cross-tab/cross-component synchronization events.
 */

import {
  INITIAL_SERVICES,
  INITIAL_PROJECTS,
  INITIAL_TEAM,
  INITIAL_TESTIMONIALS,
  INITIAL_INQUIRIES,
  INITIAL_HOME_CONTENT,
  INITIAL_ABOUT_CONTENT,
  INITIAL_SETTINGS
} from './initialData'

const STORAGE_PREFIX = 'eduvidh_admin_'

export const COLLECTIONS = {
  SERVICES: 'services',
  PROJECTS: 'projects',
  TEAM: 'team',
  TESTIMONIALS: 'testimonials',
  INQUIRIES: 'inquiries',
  HOME_CONTENT: 'home_content',
  ABOUT_CONTENT: 'about_content',
  SETTINGS: 'settings'
}

const DEFAULT_MAP = {
  [COLLECTIONS.SERVICES]: INITIAL_SERVICES,
  [COLLECTIONS.PROJECTS]: INITIAL_PROJECTS,
  [COLLECTIONS.TEAM]: INITIAL_TEAM,
  [COLLECTIONS.TESTIMONIALS]: INITIAL_TESTIMONIALS,
  [COLLECTIONS.INQUIRIES]: INITIAL_INQUIRIES,
  [COLLECTIONS.HOME_CONTENT]: INITIAL_HOME_CONTENT,
  [COLLECTIONS.ABOUT_CONTENT]: INITIAL_ABOUT_CONTENT,
  [COLLECTIONS.SETTINGS]: INITIAL_SETTINGS
}

function getKey(collection) {
  return `${STORAGE_PREFIX}${collection}`
}

function notifyChange(collection, action, payload) {
  if (typeof window !== 'undefined') {
    const event = new CustomEvent('softonexa_db_changed', {
      detail: { collection, action, payload, timestamp: Date.now() }
    })
    window.dispatchEvent(event)
  }
}

/**
 * Initializes all collections with initial seed data if not yet present.
 */
export function initializeDb() {
  if (typeof window === 'undefined') return

  try {
    const validTeamNames = ['Aman Virurkar', 'Saniya Khan', 'Payal Gupta', 'Mousam Bhamure']
    const dummyInquiryIds = new Set(['inq-1', 'inq-2', 'inq-3', 'inq-4'])

    Object.entries(DEFAULT_MAP).forEach(([collection, defaultData]) => {
      const key = getKey(collection)
      const existing = localStorage.getItem(key)

      if (!existing) {
        localStorage.setItem(key, JSON.stringify(defaultData))
      } else if (collection === COLLECTIONS.TEAM) {
        try {
          const parsed = JSON.parse(existing)
          if (Array.isArray(parsed)) {
            // Strictly retain only the 4 authentic Softonexa team members
            const cleanedTeam = parsed.filter(m => validTeamNames.includes(m.name))
            if (cleanedTeam.length === 0) {
              localStorage.setItem(key, JSON.stringify(INITIAL_TEAM))
            } else if (cleanedTeam.length !== parsed.length) {
              localStorage.setItem(key, JSON.stringify(cleanedTeam))
            }
          }
        } catch (e) {
          localStorage.setItem(key, JSON.stringify(INITIAL_TEAM))
        }
      } else if (collection === COLLECTIONS.INQUIRIES) {
        try {
          const parsed = JSON.parse(existing)
          if (Array.isArray(parsed)) {
            // Permanently purge dummy inquiries from browser storage
            const cleanedInquiries = parsed.filter(
              inq => !dummyInquiryIds.has(inq.id) && 
                     !['Vikram Mehta', 'Sarah Jenkins', 'David Thorne', 'Neha Kapoor'].includes(inq.fullName)
            )
            if (cleanedInquiries.length !== parsed.length) {
              localStorage.setItem(key, JSON.stringify(cleanedInquiries))
            }
          }
        } catch (e) {
          localStorage.setItem(key, JSON.stringify([]))
        }
      }
    })
  } catch (err) {
    console.error('Failed to initialize local database:', err)
  }
}

// Ensure DB is initialized immediately
initializeDb()

export const localDb = {
  /**
   * Get all items from a collection
   * @param {string} collection 
   * @returns {Array|Object}
   */
  get(collection) {
    initializeDb()
    try {
      const raw = localStorage.getItem(getKey(collection))
      if (!raw) return DEFAULT_MAP[collection]
      return JSON.parse(raw)
    } catch (e) {
      console.warn(`Error reading collection "${collection}", using defaults:`, e)
      return DEFAULT_MAP[collection]
    }
  },

  /**
   * Set entire collection content
   * @param {string} collection 
   * @param {any} data 
   */
  set(collection, data) {
    try {
      localStorage.setItem(getKey(collection), JSON.stringify(data))
      notifyChange(collection, 'set', data)
      return true
    } catch (e) {
      console.error(`Error writing collection "${collection}":`, e)
      return false
    }
  },

  /**
   * Find item by ID in a collection
   * @param {string} collection 
   * @param {string|number} id 
   */
  getById(collection, id) {
    const list = this.get(collection)
    if (!Array.isArray(list)) return null
    return list.find((item) => String(item.id) === String(id)) || null
  },

  /**
   * Create a new item in a list collection
   * @param {string} collection 
   * @param {Object} item 
   */
  create(collection, item) {
    const list = this.get(collection)
    if (!Array.isArray(list)) {
      throw new Error(`Collection "${collection}" is not a list.`)
    }

    const newItem = {
      ...item,
      id: item.id || `item_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    const updated = [newItem, ...list]
    this.set(collection, updated)
    notifyChange(collection, 'create', newItem)
    return newItem
  },

  /**
   * Update an existing item by ID
   * @param {string} collection 
   * @param {string|number} id 
   * @param {Object} updates 
   */
  update(collection, id, updates) {
    const list = this.get(collection)
    if (!Array.isArray(list)) {
      throw new Error(`Collection "${collection}" is not a list.`)
    }

    let found = false
    const updated = list.map((item) => {
      if (String(item.id) === String(id)) {
        found = true
        return {
          ...item,
          ...updates,
          updatedAt: new Date().toISOString()
        }
      }
      return item
    })

    if (!found) {
      throw new Error(`Item with id "${id}" not found in "${collection}".`)
    }

    this.set(collection, updated)
    const updatedItem = updated.find((i) => String(i.id) === String(id))
    notifyChange(collection, 'update', updatedItem)
    return updatedItem
  },

  /**
   * Delete an item by ID
   * @param {string} collection 
   * @param {string|number} id 
   */
  delete(collection, id) {
    const list = this.get(collection)
    if (!Array.isArray(list)) {
      throw new Error(`Collection "${collection}" is not a list.`)
    }

    const filtered = list.filter((item) => String(item.id) !== String(id))
    this.set(collection, filtered)
    notifyChange(collection, 'delete', { id })
    return true
  },

  /**
   * Reset collection to original factory seed data
   * @param {string} collection 
   */
  reset(collection) {
    const initial = DEFAULT_MAP[collection]
    if (initial) {
      this.set(collection, initial)
      notifyChange(collection, 'reset', initial)
      return initial
    }
  }
}

/**
 * Resets all collections back to initial factory demo dataset
 */
export function resetAllData() {
  if (typeof window === 'undefined') return
  Object.entries(DEFAULT_MAP).forEach(([collection, defaultData]) => {
    const key = getKey(collection)
    localStorage.setItem(key, JSON.stringify(defaultData))
    notifyChange(collection, 'reset', defaultData)
  })
}
