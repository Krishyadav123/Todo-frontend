import { createSlice } from '@reduxjs/toolkit'
import { register, login } from './authThunks'

export { register, login } from './authThunks'

const loadFromStorage = () => {
  try {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    if (token && user) return { token, user: JSON.parse(user) }
  } catch (_) {}
  return null
}

const saved = loadFromStorage()

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: saved?.user ?? null,
    token: saved?.token ?? null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.error = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false
        state.error = null
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        const { token, user } = action.payload || {}
        state.user = user ?? null
        state.token = token ?? null
        if (token) localStorage.setItem('token', token)
        if (user) localStorage.setItem('user', JSON.stringify(user))
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
