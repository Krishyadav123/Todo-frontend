import { createSlice } from '@reduxjs/toolkit'
import { fetchTodos, addTodo, updateTodo, deleteTodo } from './todosThunks'

export { fetchTodos, addTodo, updateTodo, deleteTodo } from './todosThunks'

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: false,
    error: null,
    page: 1,
    totalPages: 1,
    total: 0,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.todos
        state.page = action.payload.page
        state.totalPages = action.payload.totalPages
        state.total = action.payload.total
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.error = action.error.message
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t._id === action.payload._id)
        if (idx !== -1) state.items[idx] = action.payload
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.error = action.error.message
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload)
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.error = action.error.message
      })
  },
})

export const { clearError } = todosSlice.actions
export default todosSlice.reducer
