import { createSlice } from '@reduxjs/toolkit'

const stored = localStorage.getItem('theme')
const initialState = stored === 'light' || stored === 'dark' ? stored : 'dark'

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggle: (state) => {
      const next = state === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', next)
      return next
    },
    setTheme: (_, action) => {
      const theme = action.payload === 'light' ? 'light' : 'dark'
      localStorage.setItem('theme', theme)
      return theme
    },
  },
})

export const { toggle, setTheme } = themeSlice.actions
export default themeSlice.reducer
