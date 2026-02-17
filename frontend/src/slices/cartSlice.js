import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const pet = action.payload
      const existing = state.items.find(i => i.id === pet.id)
      if (existing) {
        if (existing.qty < pet.stock) existing.qty++
      } else if (pet.stock > 0) {
        state.items.push({ ...pet, qty: 1 })
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    increment(state, action) {
      const item = state.items.find(i => i.id === action.payload)
      if (item && item.qty < item.stock) item.qty++
    },
    decrement(state, action) {
      const item = state.items.find(i => i.id === action.payload)
      if (item) {
        if (item.qty > 1) item.qty--
        else state.items = state.items.filter(i => i.id !== action.payload)
      }
    },
    clearCart(state) { state.items = [] }
  }
})

export const { addToCart, removeFromCart, increment, decrement, clearCart } = cartSlice.actions
export const selectCartItems = s => s.cart.items
export const selectCartTotal = s => s.cart.items.reduce((acc, i) => acc + i.price * i.qty, 0)
export const selectCartCount = s => s.cart.items.reduce((acc, i) => acc + i.qty, 0)
export default cartSlice.reducer
