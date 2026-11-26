import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { inquiriesService } from '../../services/inquiriesService'

export const fetchInquiries = createAsyncThunk('inquiries/fetchInquiries', async (params = {}) => {
  const res = await inquiriesService.getAll(params)
  const stats = await inquiriesService.getStats()
  return { items: res.data, stats }
})

export const updateInquiryStatus = createAsyncThunk(
  'inquiries/updateInquiryStatus',
  async ({ id, status, replyNote }) => {
    const res = await inquiriesService.updateStatus(id, status, replyNote)
    const stats = await inquiriesService.getStats()
    return { item: res.data, stats }
  }
)

export const markInquiryRead = createAsyncThunk('inquiries/markInquiryRead', async (id) => {
  const res = await inquiriesService.markAsRead(id)
  const stats = await inquiriesService.getStats()
  return { item: res.data, stats }
})

export const deleteInquiry = createAsyncThunk('inquiries/deleteInquiry', async (id) => {
  await inquiriesService.delete(id)
  const stats = await inquiriesService.getStats()
  return { id, stats }
})

export const submitPublicInquiry = createAsyncThunk('inquiries/submitPublicInquiry', async (data) => {
  const res = await inquiriesService.create(data)
  return res.data
})

const inquiriesSlice = createSlice({
  name: 'inquiries',
  initialState: {
    items: [],
    stats: { total: 0, new: 0, read: 0, replied: 0 },
    loading: false,
    error: null,
    searchQuery: '',
    statusFilter: 'all'
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInquiries.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchInquiries.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.stats = action.payload.stats
      })
      .addCase(fetchInquiries.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateInquiryStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.id === action.payload.item.id)
        if (idx !== -1) state.items[idx] = action.payload.item
        state.stats = action.payload.stats
      })
      .addCase(markInquiryRead.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.id === action.payload.item.id)
        if (idx !== -1) state.items[idx] = action.payload.item
        state.stats = action.payload.stats
      })
      .addCase(deleteInquiry.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload.id)
        state.stats = action.payload.stats
      })
      .addCase(submitPublicInquiry.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
        state.stats.total += 1
        state.stats.new += 1
      })
  }
})

export const { setSearchQuery, setStatusFilter } = inquiriesSlice.actions
export default inquiriesSlice.reducer

