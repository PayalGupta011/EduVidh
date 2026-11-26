import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { projectsService } from '../../services/projectsService'

export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (params = {}) => {
    const res = await projectsService.getAll(params)
    return res.data
  }
)

export const createProject = createAsyncThunk(
  'projects/createProject',
  async (projectData) => {
    const res = await projectsService.create(projectData)
    return res.data
  }
)

export const updateProject = createAsyncThunk(
  'projects/updateProject',
  async ({ id, updates }) => {
    const res = await projectsService.update(id, updates)
    return res.data
  }
)

export const deleteProject = createAsyncThunk(
  'projects/deleteProject',
  async (id) => {
    await projectsService.delete(id)
    return id
  }
)

export const toggleFeaturedProject = createAsyncThunk(
  'projects/toggleFeaturedProject',
  async (id) => {
    const res = await projectsService.toggleFeatured(id)
    return res.data
  }
)

export const toggleStatusProject = createAsyncThunk(
  'projects/toggleStatusProject',
  async (id) => {
    const res = await projectsService.toggleStatus(id)
    return res.data
  }
)

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    items: [],
    loading: false,
    error: null,
    searchQuery: '',
    categoryFilter: 'all',
    statusFilter: 'all'
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload)
      })
      .addCase(toggleFeaturedProject.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(toggleStatusProject.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
  }
})

export const { setSearchQuery, setCategoryFilter, setStatusFilter } = projectsSlice.actions
export default projectsSlice.reducer

