import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import servicesReducer from './slices/servicesSlice'
import projectsReducer from './slices/projectsSlice'
import teamReducer from './slices/teamSlice'
import testimonialsReducer from './slices/testimonialsSlice'
import inquiriesReducer from './slices/inquiriesSlice'
import contentReducer from './slices/contentSlice'
import settingsReducer from './slices/settingsSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    services: servicesReducer,
    projects: projectsReducer,
    team: teamReducer,
    testimonials: testimonialsReducer,
    inquiries: inquiriesReducer,
    content: contentReducer,
    settings: settingsReducer,
    ui: uiReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
})

export default store

