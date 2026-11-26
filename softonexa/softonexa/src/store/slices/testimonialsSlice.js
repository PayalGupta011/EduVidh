import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { testimonialsService } from '../../services/testimonialsService'

export const fetchTestimonials = createAsyncThunk('testimonials/fetchTestimonials', async (params = {}) => {
  const res = await testimonialsService.getAll(params)
  return res.data
})

export const createTestimonial = createAsyncThunk('testimonials/createTestimonial', async (data) => {
  const res = await testimonialsService.create(data)
  return res.data
})

export const updateTestimonial = createAsyncThunk('testimonials/updateTestimonial', async ({ id, updates }) => {
  const res = await testimonialsService.update(id, updates)
  return res.data
})

export const deleteTestimonial = createAsyncThunk('testimonials/deleteTestimonial', async (id) => {
  await testimonialsService.delete(id)
  return id
})

export const toggleStatusTestimonial = createAsyncThunk('testimonials/toggleStatusTestimonial', async (id) => {
  const res = await testimonialsService.toggleStatus(id)
  return res.data
})

const testimonialsSlice = createSlice({
  name: 'testimonials',
  initialState: {
    items: [],
    loading: false,
    error: null,
    searchQuery: '',
    ratingFilter: 'all'
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setRatingFilter: (state, action) => {
      state.ratingFilter = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestimonials.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(createTestimonial.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateTestimonial.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })
      .addCase(deleteTestimonial.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload)
      })
      .addCase(toggleStatusTestimonial.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })
  }
})

export const { setSearchQuery, setRatingFilter } = testimonialsSlice.actions
export default testimonialsSlice.reducer

