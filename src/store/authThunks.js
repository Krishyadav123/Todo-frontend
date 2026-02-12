import { createAsyncThunk } from '@reduxjs/toolkit'
import { authApi } from '../api/authApi'

export const register = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }) => authApi.register(name, email, password)
)

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }) => authApi.login(email, password)
)
