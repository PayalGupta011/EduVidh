import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../../services/authService'

export const loginAdmin = createAsyncThunk(
  'auth/loginAdmin',
  async ({ email, password, rememberMe }, { rejectWithValue }) => {
    const res = await authService.login({ email, password, rememberMe })
    if (!res.success) {
      return rejectWithValue(res.error)
    }
    return res
  }
)

export const logoutAdmin = createAsyncThunk('auth/logoutAdmin', async () => {
  await authService.logout()
  return true
})

const initialUser = authService.getCurrentUser()
const initialToken = authService.getToken()

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: initialUser,
    token: initialToken,
    isAuthenticated: Boolean(initialUser && initialToken),
    loading: false,
    error: null
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null
    },
    checkAuthSession: (state) => {
      const user = authService.getCurrentUser()
      const token = authService.getToken()
      state.user = user
      state.token = token
      state.isAuthenticated = Boolean(user && token)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false
        state.isAuthenticated = false
        state.error = action.payload || 'Login failed'
      })
      .addCase(logoutAdmin.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.loading = false
        state.error = null
      })
  }
})

export const { clearAuthError, checkAuthSession } = authSlice.actions
export default authSlice.reducer

