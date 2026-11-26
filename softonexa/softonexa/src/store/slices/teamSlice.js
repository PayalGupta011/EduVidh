import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { teamService } from '../../services/teamService'

export const fetchTeam = createAsyncThunk('team/fetchTeam', async (params = {}) => {
  const res = await teamService.getAll(params)
  return res.data
})

export const createMember = createAsyncThunk('team/createMember', async (data) => {
  const res = await teamService.create(data)
  return res.data
})

export const updateMember = createAsyncThunk('team/updateMember', async ({ id, updates }) => {
  const res = await teamService.update(id, updates)
  return res.data
})

export const deleteMember = createAsyncThunk('team/deleteMember', async (id) => {
  await teamService.delete(id)
  return id
})

export const toggleStatusMember = createAsyncThunk('team/toggleStatusMember', async (id) => {
  const res = await teamService.toggleStatus(id)
  return res.data
})

const teamSlice = createSlice({
  name: 'team',
  initialState: {
    items: [],
    loading: false,
    error: null,
    searchQuery: '',
    departmentFilter: 'all'
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setDepartmentFilter: (state, action) => {
      state.departmentFilter = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeam.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchTeam.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(createMember.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateMember.fulfilled, (state, action) => {
        const idx = state.items.findIndex((m) => m.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })
      .addCase(deleteMember.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m.id !== action.payload)
      })
      .addCase(toggleStatusMember.fulfilled, (state, action) => {
        const idx = state.items.findIndex((m) => m.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })
  }
})

export const { setSearchQuery, setDepartmentFilter } = teamSlice.actions
export default teamSlice.reducer

