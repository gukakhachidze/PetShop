import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE = 'http://localhost:3001'

export const fetchPets = createAsyncThunk('pets/fetchAll', async () => (await axios.get(`${BASE}/pets`)).data)
export const createPet = createAsyncThunk('pets/create', async (data) => (await axios.post(`${BASE}/pets`, data)).data)
export const updatePet = createAsyncThunk('pets/update', async ({ id, data }) => (await axios.put(`${BASE}/pets/${id}`, data)).data)
export const deletePet = createAsyncThunk('pets/delete', async (id) => { await axios.delete(`${BASE}/pets/${id}`); return id })

const petsSlice = createSlice({
  name: 'pets',
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (b) => {
    b
      .addCase(fetchPets.pending, (s) => { s.loading = true })
      .addCase(fetchPets.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
      .addCase(fetchPets.rejected, (s) => { s.loading = false })
      .addCase(createPet.fulfilled, (s, a) => { s.items.push(a.payload) })
      .addCase(updatePet.fulfilled, (s, a) => { const i = s.items.findIndex(p => p.id === a.payload.id); if (i !== -1) s.items[i] = a.payload })
      .addCase(deletePet.fulfilled, (s, a) => { s.items = s.items.filter(p => p.id !== a.payload) })
  }
})
export default petsSlice.reducer
