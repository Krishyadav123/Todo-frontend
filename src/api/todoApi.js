import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api/todos',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const msg = err.response?.data?.error || err.response?.data?.message || err.message
    throw new Error(msg)
  }
)

export const todoApi = {
  getAll: ({ page = 1, limit = 5, search = '' } = {}) =>
    api.get('/', { params: { page, limit, search } }),

  getOne: (id) => api.get(`/${id}`),

  create: (title) => api.post('/', { title }),

  update: (id, data) => api.put(`/${id}`, data),

  delete: (id) => api.delete(`/${id}`).then(() => id),
}
