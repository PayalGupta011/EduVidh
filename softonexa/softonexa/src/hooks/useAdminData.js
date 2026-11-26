/**
 * useAdminData Custom Hooks
 * Connects the public website frontend to the admin-managed data layer.
 * Automatically synchronizes whenever an admin update occurs in localStorage/IndexedDB.
 */

import { useState, useEffect } from 'react'
import { localDb, COLLECTIONS } from '../services/db/localStorageDb'
import { imageStorage } from '../services/db/indexedDb'

/**
 * Universal hook to subscribe to a collection's live data
 */
export function useLiveCollection(collectionName, fallback = null) {
  const [data, setData] = useState(() => {
    return localDb.get(collectionName) || fallback
  })

  useEffect(() => {
    const handleUpdate = async () => {
      let raw = localDb.get(collectionName) || fallback
      // If collection contains items with IndexedDB imageIds, hydrate them
      if (Array.isArray(raw)) {
        raw = await Promise.all(
          raw.map(async (item) => {
            if (item.illustrationId) {
              const img = await imageStorage.get(item.illustrationId)
              if (img) return { ...item, illustration: img }
            }
            if (item.imageId) {
              const img = await imageStorage.get(item.imageId)
              if (img) return { ...item, image: img }
            }
            if (item.avatarId) {
              const img = await imageStorage.get(item.avatarId)
              if (img) return { ...item, avatar: img }
            }
            return item
          })
        )
      }
      setData(raw)
    }

    handleUpdate()

    const onStorageChange = (e) => {
      if (!e.detail || e.detail.collection === collectionName) {
        handleUpdate()
      }
    }

    window.addEventListener('softonexa_db_changed', onStorageChange)
    window.addEventListener('storage', handleUpdate)

    return () => {
      window.removeEventListener('softonexa_db_changed', onStorageChange)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [collectionName])

  return data
}

export function useAdminServices() {
  const allServices = useLiveCollection(COLLECTIONS.SERVICES, [])
  // Filter active ones for public display
  return (allServices || []).filter((s) => s.status === 'active')
}

export function useAdminProjects() {
  const allProjects = useLiveCollection(COLLECTIONS.PROJECTS, [])
  return (allProjects || []).filter((p) => p.status === 'published')
}

export function useAdminTeam() {
  const allTeam = useLiveCollection(COLLECTIONS.TEAM, [])
  return (allTeam || []).filter((m) => m.status === 'active')
}

export function useAdminTestimonials() {
  const allTestimonials = useLiveCollection(COLLECTIONS.TESTIMONIALS, [])
  return (allTestimonials || []).filter((t) => t.status === 'approved')
}

export function useAdminHomeContent() {
  return useLiveCollection(COLLECTIONS.HOME_CONTENT, null)
}

export function useAdminAboutContent() {
  return useLiveCollection(COLLECTIONS.ABOUT_CONTENT, null)
}

export function useAdminSettings() {
  return useLiveCollection(COLLECTIONS.SETTINGS, null)
}

