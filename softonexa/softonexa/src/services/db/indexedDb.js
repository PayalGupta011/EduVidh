/**
 * IndexedDB Utility for Browser-Side Image & Asset Storage
 * Stores user-uploaded images as Blobs or Data URLs safely
 * without hitting the strict 5MB localStorage quota limit.
 */

const DB_NAME = 'softonexa_admin_assets_db'
const DB_VERSION = 1
const STORE_NAME = 'uploaded_images'

let dbPromise = null

function getDB() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        return resolve(null) // Fallback gracefully if SSR or no IndexedDB
      }

      const request = window.indexedDB.open(DB_NAME, DB_VERSION)

      request.onupgradeneeded = (event) => {
        const db = event.target.result
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' })
        }
      }

      request.onsuccess = (event) => {
        resolve(event.target.result)
      }

      request.onerror = (event) => {
        console.error('IndexedDB open error:', event.target.error)
        resolve(null)
      }
    })
  }
  return dbPromise
}

export const imageStorage = {
  /**
   * Save an uploaded image with a unique ID
   * @param {string} id Unique identifier
   * @param {string|Blob} data Base64 data URL or Blob
   * @param {string} name Original filename
   * @returns {Promise<string>} Returns image ID or data URL
   */
  async save(id, data, name = 'uploaded-image.png') {
    const db = await getDB()
    if (!db) {
      return data // Fallback to raw data URL if IndexedDB is unavailable
    }

    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite')
        const store = tx.objectStore(STORE_NAME)
        store.put({
          id,
          data,
          name,
          updatedAt: new Date().toISOString()
        })

        tx.oncomplete = () => resolve(id)
        tx.onerror = () => resolve(data) // Fallback on transaction error
      } catch (err) {
        console.warn('IndexedDB put error, falling back:', err)
        resolve(data)
      }
    })
  },

  /**
   * Retrieve an image by its ID
   * @param {string} id 
   * @returns {Promise<string|null>}
   */
  async get(id) {
    if (!id) return null
    if (typeof id === 'string' && (id.startsWith('data:') || id.startsWith('http') || id.startsWith('/'))) {
      return id // Already a valid URL or data URL
    }

    const db = await getDB()
    if (!db) return null

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly')
        const store = tx.objectStore(STORE_NAME)
        const req = store.get(id)

        req.onsuccess = () => {
          resolve(req.result ? req.result.data : null)
        }
        req.onerror = () => resolve(null)
      } catch (err) {
        resolve(null)
      }
    })
  },

  /**
   * Delete an image from IndexedDB
   * @param {string} id 
   */
  async delete(id) {
    const db = await getDB()
    if (!db) return

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite')
        const store = tx.objectStore(STORE_NAME)
        store.delete(id)
        tx.oncomplete = () => resolve(true)
        tx.onerror = () => resolve(false)
      } catch (err) {
        resolve(false)
      }
    })
  }
}

