import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { contentService } from '../../services/contentService'

export const fetchAllContent = createAsyncThunk('content/fetchAllContent', async () => {
  const [homeRes, aboutRes] = await Promise.all([
    contentService.getHomeContent(),
    contentService.getAboutContent()
  ])
  return {
    home: homeRes.data,
    about: aboutRes.data
  }
})

export const fetchHomeContent = fetchAllContent
export const fetchAboutContent = fetchAllContent

export const updateHomeContentThunk = createAsyncThunk(
  'content/updateHomeContent',
  async (updates) => {
    const res = await contentService.updateHomeContent(updates)
    return res.data
  }
)

export const updateAboutContentThunk = createAsyncThunk(
  'content/updateAboutContent',
  async (updates) => {
    const res = await contentService.updateAboutContent(updates)
    return res.data
  }
)

const contentSlice = createSlice({
  name: 'content',
  initialState: {
    home: null,
    about: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllContent.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchAllContent.fulfilled, (state, action) => {
        state.loading = false
        state.home = action.payload.home
        state.about = action.payload.about
      })
      .addCase(fetchAllContent.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateHomeContentThunk.fulfilled, (state, action) => {
        state.home = action.payload
      })
      .addCase(updateAboutContentThunk.fulfilled, (state, action) => {
        state.about = action.payload
      })
  }
})

export default contentSlice.reducer
