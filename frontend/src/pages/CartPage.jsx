import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { selectCartItems, selectCartTotal, removeFromCart, increment, decrement, clearCart } from '../slices/cartSlice.js'
import { patchPetStock } from '../slices/petsSlice.js'
import { selectCurrency } from '../slices/currencySlice.js'

export default function CartPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const { selected, rates, symbols } = useSelector(selectCurrency)
  const [checkedOut, setCheckedOut] = useState(false)
  const [buying, setBuying] = useState(false)

  const rate = rates[selected] || 1
  const sym = symbols[selected] || '$'

  const handleBuyNow = async () => {
    setBuying(true)
    try {
      await Promise.all(items.map(item =>
        dispatch(patchPetStock({ id: item.id, stock: item.stock - item.qty }))
      ))
      dispatch(clearCart())
      setCheckedOut(true)
      toast.success('🎉 Purchase complete!', { autoClose: 4000 })
    } catch {
      toast.error('Something went wrong!')
    } finally {
      setBuying(false)
    }
  }

  if (checkedOut) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', flexDirection: 'column', gap: 20 }}>
      <div style={{ fontSize: '5rem', animation: 'none' }}>🎉</div>
      <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: '2.5rem', color: 'var(--g900)', textAlign: 'center' }}>Order Confirmed!</h1>
      <p style={{ color: 'var(--text3)', maxWidth: 380, textAlign: 'center', lineHeight: 1.7 }}>Your new companions are on their way. Thank you for choosing PetShop!</p>
      <button onClick={() => navigate('/')} style={{ padding: '13px 32px', background: 'var(--g700)', color: 'white', borderRadius: 100, fontWeight: 700, fontSize: '1rem', marginTop: 8 }}>
        Continue Shopping →
      </button>
    </div>
  )

  if (!items.length) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', flexDirection: 'column', gap: 16 }}>
      <span style={{ fontSize: '4rem' }}>🛒</span>
      <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.8rem', color: 'var(--g900)' }}>Your cart is empty</h2>
      <Link to="/" style={{ padding: '12px 28px', background: 'var(--g700)', color: 'white', borderRadius: 100, fontWeight: 700, marginTop: 8 }}>Browse Pets</Link>
    </div>
  )

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: '2.5rem', fontWeight: 900, color: 'var(--g900)', letterSpacing: -1, marginBottom: 36 }}>🛒 Your Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: 32, alignItems: 'start' }}>

        {/* Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {items.map(item => (
            <div key={item.id} style={{
              background: 'white', border: '1.5px solid var(--border)', borderRadius: 'var(--r-lg)',
              padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 20
            }}>
              <div style={{ width: 64, height: 64, background: 'var(--g50)', borderRadius: 'var(--r)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem', flexShrink: 0 }}>
                {item.image}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, color: 'var(--g900)', fontSize: '1rem' }}>{item.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 4 }}>{item.type} · {item.breed}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--g500)', fontFamily: 'monospace' }}>{item.stock} left in stock</div>
              </div>

              {/* Qty controls */}
              <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--border)', borderRadius: 100, overflow: 'hidden' }}>
                <button onClick={() => dispatch(decrement(item.id))} style={{ width: 36, height: 36, background: 'white', fontSize: '1.1rem', color: 'var(--g700)', fontWeight: 700, borderRight: '1px solid var(--border)' }}>−</button>
                <span style={{ minWidth: 36, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, color: 'var(--g900)', fontSize: '0.95rem' }}>{item.qty}</span>
                <button onClick={() => dispatch(increment(item.id))} disabled={item.qty >= item.stock} style={{ width: 36, height: 36, background: 'white', fontSize: '1.1rem', color: item.qty >= item.stock ? 'var(--g200)' : 'var(--g700)', fontWeight: 700, borderLeft: '1px solid var(--border)', cursor: item.qty >= item.stock ? 'not-allowed' : 'pointer' }}>+</button>
              </div>

              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'monospace', fontWeight: 800, color: 'var(--g800)', fontSize: '1rem' }}>{sym} {(item.price * item.qty * rate).toFixed(2)}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text3)' }}>{sym} {(item.price * rate).toFixed(2)} each</div>
                <button onClick={() => dispatch(removeFromCart(item.id))} style={{ fontSize: '0.72rem', color: 'var(--red)', background: 'none', marginTop: 6, cursor: 'pointer', fontWeight: 600 }}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: 'white', border: '1.5px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '28px 24px', position: 'sticky', top: 90 }}>
          <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--g900)', marginBottom: 20 }}>Order Summary</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
            {items.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text3)' }}>
                <span>{item.name} ×{item.qty}</span>
                <span>{sym} {(item.price * item.qty * rate).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1.5px solid var(--border)', paddingTop: 14, marginBottom: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.05rem', color: 'var(--g900)' }}>
              <span>Total</span>
              <span style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>{sym} {(total * rate).toFixed(2)}</span>
            </div>
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--g500)', fontFamily: 'monospace', textAlign: 'right', marginBottom: 20 }}>
            {selected !== 'USD' && `≈ $ ${total.toFixed(2)} USD`}
          </div>

          <button onClick={handleBuyNow} disabled={buying} style={{
            width: '100%', padding: '15px', background: 'var(--g600)', color: 'white',
            borderRadius: 100, fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
            transition: 'all 0.2s', boxShadow: '0 4px 20px rgba(26,107,53,0.35)',
            marginBottom: 10
          }}
            onMouseEnter={e => !buying && (e.target.style.background = 'var(--g500)')}
            onMouseLeave={e => !buying && (e.target.style.background = 'var(--g600)')}
          >
            {buying ? '⏳ Processing...' : '🎉 Buy Now'}
          </button>

          <Link to="/" style={{ display: 'block', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text3)' }}>← Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}
