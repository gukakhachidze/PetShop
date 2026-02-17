import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE = 'http://localhost:3001'

export const fetchPets = createAsyncThunk('pets/fetchAll', async () => {
  const res = await axios.get(`${BASE}/pets`)
  return res.data
})

export const createPet = createAsyncThunk('pets/create', async (data) => {
  const res = await axios.post(`${BASE}/pets`, data)
  return res.data
})

export const updatePet = createAsyncThunk('pets/update', async ({ id, data }) => {
  const res = await axios.put(`${BASE}/pets/${id}`, data)
  return res.data
})

export const deletePet = createAsyncThunk('pets/delete', async (id) => {
  await axios.delete(`${BASE}/pets/${id}`)
  return id
})

export const patchPetStock = createAsyncThunk('pets/patchStock', async ({ id, stock }) => {
  const res = await axios.patch(`${BASE}/pets/${id}`, { stock })
  return res.data
})

const petsSlice = createSlice({
  name: 'pets',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b
      .addCase(fetchPets.pending, (s) => { s.loading = true })
      .addCase(fetchPets.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
      .addCase(fetchPets.rejected, (s, a) => { s.loading = false; s.error = a.error.message })
      .addCase(createPet.fulfilled, (s, a) => { s.items.push(a.payload) })
      .addCase(updatePet.fulfilled, (s, a) => {
        const i = s.items.findIndex(p => p.id === a.payload.id)
        if (i !== -1) s.items[i] = a.payload
      })
      .addCase(deletePet.fulfilled, (s, a) => { s.items = s.items.filter(p => p.id !== a.payload) })
      .addCase(patchPetStock.fulfilled, (s, a) => {
        const i = s.items.findIndex(p => p.id === a.payload.id)
        if (i !== -1) s.items[i] = a.payload
      })
  }
})

export default petsSlice.reducer
