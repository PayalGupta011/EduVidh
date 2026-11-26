import { createSlice } from '@reduxjs/toolkit'

const initialSidebar = (() => {
  try {
    return localStorage.getItem('softonexa_admin_sidebar_collapsed') === 'true'
  } catch (e) {
    return false
  }
})()

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarCollapsed: initialSidebar,
    mobileSidebarOpen: false,
    toasts: []
  },
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed
      try {
        localStorage.setItem(
          'softonexa_admin_sidebar_collapsed',
          state.sidebarCollapsed ? 'true' : 'false'
        )
      } catch (e) {}
    },
    setSidebarCollapsed: (state, action) => {
      state.sidebarCollapsed = action.payload
    },
    toggleMobileSidebar: (state) => {
      state.mobileSidebarOpen = !state.mobileSidebarOpen
    },
    setMobileSidebarOpen: (state, action) => {
      state.mobileSidebarOpen = action.payload
    },
    addToast: (state, action) => {
      const id = action.payload.id || `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`
      state.toasts.push({
        id,
        title: action.payload.title || '',
        message: action.payload.message || '',
        type: action.payload.type || 'info', // success, error, info, warning
        duration: action.payload.duration || 4000
      })
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    }
  }
})

export const {
  toggleSidebar,
  setSidebarCollapsed,
  toggleMobileSidebar,
  setMobileSidebarOpen,
  addToast,
  removeToast
} = uiSlice.actions
export default uiSlice.reducer

