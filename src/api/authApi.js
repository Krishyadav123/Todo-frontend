import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api/auth',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const msg = err.response?.data?.message || err.response?.data?.error || err.message
    throw new Error(msg)
  }
)

export const authApi = {
  register: (name, email, password) =>
    api.post('/register', { name, email, password }),

  login: (email, password) =>
    api.post('/login', { email, password }),
}
