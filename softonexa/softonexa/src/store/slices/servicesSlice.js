import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { servicesService } from '../../services/servicesService'

export const fetchServices = createAsyncThunk(
  'services/fetchServices',
  async (params = {}) => {
    const res = await servicesService.getAll(params)
    return res.data
  }
)

export const createService = createAsyncThunk(
  'services/createService',
  async (serviceData) => {
    const res = await servicesService.create(serviceData)
    return res.data
  }
)

export const updateService = createAsyncThunk(
  'services/updateService',
  async ({ id, updates }) => {
    const res = await servicesService.update(id, updates)
    return res.data
  }
)

export const deleteService = createAsyncThunk(
  'services/deleteService',
  async (id) => {
    await servicesService.delete(id)
    return id
  }
)

export const toggleFeaturedService = createAsyncThunk(
  'services/toggleFeaturedService',
  async (id) => {
    const res = await servicesService.toggleFeatured(id)
    return res.data
  }
)

export const toggleStatusService = createAsyncThunk(
  'services/toggleStatusService',
  async (id) => {
    const res = await servicesService.toggleStatus(id)
    return res.data
  }
)

const servicesSlice = createSlice({
  name: 'services',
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
      .addCase(fetchServices.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateService.fulfilled, (state, action) => {
        const index = state.items.findIndex((s) => s.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(deleteService.fulfilled, (state, action) => {
        state.items = state.items.filter((s) => s.id !== action.payload)
      })
      .addCase(toggleFeaturedService.fulfilled, (state, action) => {
        const index = state.items.findIndex((s) => s.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(toggleStatusService.fulfilled, (state, action) => {
        const index = state.items.findIndex((s) => s.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
  }
})

export const { setSearchQuery, setCategoryFilter, setStatusFilter } = servicesSlice.actions
export default servicesSlice.reducer

