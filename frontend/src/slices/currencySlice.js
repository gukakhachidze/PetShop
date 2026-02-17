import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Fallback static rates (in case API unavailable)
const FALLBACK_RATES = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, AUD: 1.53 }

export const fetchRates = createAsyncThunk('currency/fetchRates', async () => {
  try {
    const res = await axios.get('https://open.er-api.com/v6/latest/USD')
    return { USD: 1, EUR: res.data.rates.EUR, GBP: res.data.rates.GBP, JPY: res.data.rates.JPY, AUD: res.data.rates.AUD }
  } catch {
    return FALLBACK_RATES
  }
})

const currencySlice = createSlice({
  name: 'currency',
  initialState: {
    selected: 'USD',
    rates: FALLBACK_RATES,
    symbols: { USD: '$', EUR: '€', GBP: '£', JPY: '¥', AUD: 'A$' }
  },
  reducers: {
    setCurrency(state, action) { state.selected = action.payload }
  },
  extraReducers: (b) => {
    b.addCase(fetchRates.fulfilled, (s, a) => { s.rates = a.payload })
  }
})

export const { setCurrency } = currencySlice.actions
export const selectCurrency = s => s.currency
export default currencySlice.reducer
