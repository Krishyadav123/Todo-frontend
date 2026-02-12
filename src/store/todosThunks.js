import { createAsyncThunk } from '@reduxjs/toolkit'
import { todoApi } from '../api/todoApi'

export const fetchTodos = createAsyncThunk(
  'todos/fetchAll',
  ({ page = 1, limit = 5, search = '' } = {}) =>
    todoApi.getAll({ page, limit, search })
)

export const addTodo = createAsyncThunk('todos/add', (title) =>
  todoApi.create(title)
)

export const updateTodo = createAsyncThunk(
  'todos/update',
  ({ id, data }) => todoApi.update(id, data)
)

export const deleteTodo = createAsyncThunk('todos/delete', (id) =>
  todoApi.delete(id).then(() => id)
)
