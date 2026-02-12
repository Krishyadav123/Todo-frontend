import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import TodosPage from './pages/TodosPage'
import ThemeToggle from './components/ThemeToggle'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-800 py-12 px-4 transition-colors">
        <div className="fixed top-4 right-4 z-10">
          <ThemeToggle />
        </div>
        <Routes>
          <Route path="/" element={<TodosPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
