import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import todosReducer from './todosSlice'
import themeReducer from './themeSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    todos: todosReducer,
    theme: themeReducer,
  },
})
