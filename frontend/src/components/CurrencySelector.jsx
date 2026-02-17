import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCurrency, selectCurrency } from '../slices/currencySlice.js'

const OPTIONS = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'JPY', label: 'JPY (¥)' },
  { code: 'AUD', label: 'AUD (A$)' },
]

export default function CurrencySelector() {
  const dispatch = useDispatch()
  const { selected } = useSelector(selectCurrency)

  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {OPTIONS.map(opt => (
        <button key={opt.code} onClick={() => dispatch(setCurrency(opt.code))} style={{
          padding: '6px 14px', borderRadius: 100,
          background: selected === opt.code ? 'var(--g700)' : 'white',
          color: selected === opt.code ? 'white' : 'var(--text2)',
          border: '1.5px solid',
          borderColor: selected === opt.code ? 'var(--g700)' : 'var(--border)',
          fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer',
          transition: 'all 0.15s'
        }}>
          {opt.label}
        </button>
      ))}
    </div>
  )
}
