import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE = 'http://localhost:3001'

export const fetchCategories = createAsyncThunk('cats/fetchAll', async () => (await axios.get(`${BASE}/categories`)).data)
export const createCategory = createAsyncThunk('cats/create', async (data) => (await axios.post(`${BASE}/categories`, data)).data)
export const updateCategory = createAsyncThunk('cats/update', async ({ id, data }) => (await axios.put(`${BASE}/categories/${id}`, data)).data)
export const deleteCategory = createAsyncThunk('cats/delete', async (id) => { await axios.delete(`${BASE}/categories/${id}`); return id })

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (b) => {
    b
      .addCase(fetchCategories.pending, (s) => { s.loading = true })
      .addCase(fetchCategories.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
      .addCase(fetchCategories.rejected, (s) => { s.loading = false })
      .addCase(createCategory.fulfilled, (s, a) => { s.items.push(a.payload) })
      .addCase(updateCategory.fulfilled, (s, a) => { const i = s.items.findIndex(c => c.id === a.payload.id); if (i !== -1) s.items[i] = a.payload })
      .addCase(deleteCategory.fulfilled, (s, a) => { s.items = s.items.filter(c => c.id !== a.payload) })
  }
})
export default categoriesSlice.reducer
