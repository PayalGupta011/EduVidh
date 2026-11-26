import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { settingsService } from '../../services/settingsService'

export const fetchSettings = createAsyncThunk('settings/fetchSettings', async () => {
  const res = await settingsService.getSettings()
  return res.data
})

export const updateSettingsThunk = createAsyncThunk(
  'settings/updateSettings',
  async (updates) => {
    const res = await settingsService.updateSettings(updates)
    return res.data
  }
)

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateSettingsThunk.fulfilled, (state, action) => {
        state.data = action.payload
      })
  }
})

export default settingsSlice.reducer

