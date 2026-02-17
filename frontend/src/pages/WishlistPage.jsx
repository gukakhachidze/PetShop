import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { selectWishlistItems, removeFromWishlist, clearWishlist } from '../slices/wishlistSlice.js'
import { addToCart, selectCartItems } from '../slices/cartSlice.js'
import { selectCurrency } from '../slices/currencySlice.js'

export default function WishlistPage() {
  const dispatch = useDispatch()
  const items = useSelector(selectWishlistItems)
  const cartItems = useSelector(selectCartItems)
  const { selected, rates, symbols } = useSelector(selectCurrency)

  const moveToCart = (pet) => {
    if (pet.stock === 0) { toast.error(`${pet.name} is out of stock!`); return }
    const ci = cartItems.find(i => i.id === pet.id)
    if (ci && ci.qty >= pet.stock) { toast.warn('Max stock reached!'); return }
    dispatch(addToCart(pet))
    dispatch(removeFromWishlist(pet.id))
    toast.success(`${pet.name} moved to cart!`)
  }

  const moveAll = () => {
    let ok = 0, fail = 0
    items.forEach(pet => {
      if (pet.stock === 0) { fail++; return }
      const ci = cartItems.find(i => i.id === pet.id)
      if (ci && ci.qty >= pet.stock) { fail++; return }
      dispatch(addToCart(pet))
      dispatch(removeFromWishlist(pet.id))
      ok++
    })
    if (ok) toast.success(`${ok} pet${ok > 1 ? 's' : ''} moved to cart!`)
    if (fail) toast.error(`${fail} could not be added (out of stock)`)
  }

  if (!items.length) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', flexDirection: 'column', gap: 16 }}>
      <span style={{ fontSize: '4rem' }}>♡</span>
      <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.8rem', color: 'var(--g900)' }}>Your wishlist is empty</h2>
      <p style={{ color: 'var(--text3)' }}>Save pets you love!</p>
      <Link to="/" style={{ padding: '12px 28px', background: 'var(--g700)', color: 'white', borderRadius: 100, fontWeight: 700, marginTop: 8 }}>Browse Pets</Link>
    </div>
  )

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: '2.5rem', fontWeight: 900, color: 'var(--g900)', letterSpacing: -1 }}>♡ Wishlist</h1>
          <p style={{ color: 'var(--text3)', marginTop: 4 }}>{items.length} saved pet{items.length !== 1 ? 's' : ''}</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={moveAll} style={{ padding: '10px 20px', background: 'var(--g700)', color: 'white', borderRadius: 100, fontWeight: 700, fontSize: '0.875rem' }}>
            🛒 Move All to Cart
          </button>
          <button onClick={() => dispatch(clearWishlist())} style={{ padding: '10px 16px', border: '1.5px solid var(--border)', background: 'white', color: 'var(--text3)', borderRadius: 100, fontWeight: 600, fontSize: '0.8rem' }}>
            Clear All
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {items.map(pet => {
          const rate = rates[selected] || 1
          const sym = symbols[selected] || '$'
          const price = (pet.price * rate).toFixed(2)
          return (
            <div key={pet.id} style={{ background: 'white', border: '1.5px solid var(--border)', borderRadius: 'var(--r-lg)', padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 70, height: 70, background: 'var(--g50)', borderRadius: 'var(--r)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', flexShrink: 0 }}>
                {pet.image}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, color: 'var(--g900)', fontSize: '1rem' }}>{pet.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text3)', marginBottom: 8 }}>{pet.type} · {pet.breed}</div>
                <div style={{ fontFamily: 'monospace', fontWeight: 800, color: 'var(--g700)', fontSize: '0.95rem', marginBottom: 10 }}>{sym} {price}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => moveToCart(pet)} disabled={pet.stock === 0} style={{
                    flex: 1, padding: '7px 12px', background: pet.stock === 0 ? 'var(--g100)' : 'var(--g700)',
                    color: pet.stock === 0 ? 'var(--text3)' : 'white',
                    borderRadius: 'var(--r)', fontSize: '0.78rem', fontWeight: 700, cursor: pet.stock === 0 ? 'not-allowed' : 'pointer'
                  }}>
                    🛒 {pet.stock === 0 ? 'Out of Stock' : 'Move to Cart'}
                  </button>
                  <button onClick={() => { dispatch(removeFromWishlist(pet.id)); toast.info('Removed') }} style={{
                    width: 32, height: 32, borderRadius: 'var(--r)', background: 'rgba(229,62,62,0.1)',
                    color: 'var(--red)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>✕</button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
