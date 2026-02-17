import { createSlice } from '@reduxjs/toolkit'

const KEY = 'petshop_wishlist'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
const save = (items) => { try { localStorage.setItem(KEY, JSON.stringify(items)) } catch {} }

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: load() },
  reducers: {
    toggleWishlist(state, action) {
      const pet = action.payload
      const idx = state.items.findIndex(i => i.id === pet.id)
      if (idx !== -1) state.items.splice(idx, 1)
      else state.items.push(pet)
      save(state.items)
    },
    removeFromWishlist(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
      save(state.items)
    },
    clearWishlist(state) { state.items = []; save([]) }
  }
})

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions
export const selectWishlistItems = s => s.wishlist.items
export const selectIsWishlisted = (id) => s => s.wishlist.items.some(i => i.id === id)
export default wishlistSlice.reducer
