import { configureStore } from '@reduxjs/toolkit'
import petsReducer from '../slices/petsSlice.js'
import categoriesReducer from '../slices/categoriesSlice.js'

export const store = configureStore({
  reducer: {
    pets: petsReducer,
    categories: categoriesReducer
  }
})
