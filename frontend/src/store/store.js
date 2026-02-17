import { configureStore } from '@reduxjs/toolkit'
import petsReducer from '../slices/petsSlice.js'
import cartReducer from '../slices/cartSlice.js'
import wishlistReducer from '../slices/wishlistSlice.js'
import currencyReducer from '../slices/currencySlice.js'

export const store = configureStore({
  reducer: {
    pets: petsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    currency: currencyReducer,
  }
})
