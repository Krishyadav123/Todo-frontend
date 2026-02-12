import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from './store/store'
import ThemeProvider from './components/ThemeProvider'
import './index.css'
import App from './App.jsx'

// Apply saved theme before first paint to avoid flash
const saved = localStorage.getItem('theme')
const isDark = saved !== 'light'
document.documentElement.classList.toggle('dark', isDark)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#1e293b', color: '#e2e8f0', border: '1px solid #475569' },
          }}
        />
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
