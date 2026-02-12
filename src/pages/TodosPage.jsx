import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  clearError,
} from '../store/todosSlice'
import { logout } from '../store/authSlice'
import ProtectedRoute from '../components/ProtectedRoute'

const LIMIT = 5

function TodosPageContent() {
  const { items: todos, loading, error, page, totalPages, total } = useSelector((state) => state.todos)
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    dispatch(fetchTodos({ page: 1, limit: LIMIT, search: '' }))
  }, [dispatch])

  const handleSearch = (e) => {
    e?.preventDefault?.()
    setSearch(searchInput)
    dispatch(fetchTodos({ page: 1, limit: LIMIT, search: searchInput }))
  }

  const goToPage = (p) => {
    if (p < 1 || p > totalPages) return
    dispatch(fetchTodos({ page: p, limit: LIMIT, search }))
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    const result = await dispatch(addTodo(title))
    setNewTitle('')
    if (addTodo.fulfilled.match(result)) {
      dispatch(fetchTodos({ page: 1, limit: LIMIT, search }))
    }
  }

  const startEdit = (todo) => {
    setEditingId(todo._id)
    setEditTitle(todo.title)
  }

  const handleUpdate = () => {
    if (!editingId) return
    dispatch(updateTodo({ id: editingId, data: { title: editTitle.trim() } }))
    setEditingId(null)
    setEditTitle('')
  }

  const handleDelete = (id) => {
    dispatch(deleteTodo(id))
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login', { replace: true })
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Todo App</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Hi, {user?.name}</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
        >
          Logout
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 dark:bg-red-900/50 border border-red-300 dark:border-red-600 rounded-lg flex justify-between items-center">
          <span className="text-red-800 dark:text-red-200">{error}</span>
          <button
            onClick={() => dispatch(clearError())}
            className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-white"
          >
            ×
          </button>
        </div>
      )}

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search todos..."
          className="flex-1 px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-slate-600 dark:bg-slate-700 hover:bg-slate-500 dark:hover:bg-slate-600 text-white font-medium rounded-lg transition-colors"
        >
          Search
        </button>
      </form>

      <form onSubmit={handleAdd} className="flex gap-2 mb-8">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors"
        >
          Add
        </button>
      </form>

      {loading ? (
        <p className="text-slate-600 dark:text-slate-400 text-center">Loading todos...</p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none"
            >
              {editingId === todo._id ? (
                <>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
                    className="flex-1 px-3 py-2 rounded bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    autoFocus
                  />
                  <button
                    onClick={handleUpdate}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(null)
                      setEditTitle('')
                    }}
                    className="px-4 py-2 bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 text-slate-800 dark:text-white rounded-lg text-sm"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1 text-slate-800 dark:text-slate-200">{todo.title}</span>
                  <button
                    onClick={() => startEdit(todo)}
                    className="px-3 py-1.5 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/30 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(todo._id)}
                    className="px-3 py-1.5 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-sm"
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
          {todos.length === 0 && !loading && (
            <p className="text-slate-500 text-center py-8">
              {search ? 'No todos match your search.' : 'No todos yet. Add one above!'}
            </p>
          )}
        </ul>
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Page {page} of {totalPages} ({total} total)
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page <= 1}
              className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
            >
              Prev
            </button>
            <button
              onClick={() => goToPage(page + 1)}
              disabled={page >= totalPages}
              className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function TodosPage() {
  return (
    <ProtectedRoute>
      <TodosPageContent />
    </ProtectedRoute>
  )
}
