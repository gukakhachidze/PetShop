import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { addToCart, selectCartItems } from '../slices/cartSlice.js'
import { toggleWishlist, selectIsWishlisted } from '../slices/wishlistSlice.js'
import { selectCurrency } from '../slices/currencySlice.js'

export default function PetCard({ pet }) {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const isWishlisted = useSelector(selectIsWishlisted(pet.id))
  const { selected, rates, symbols } = useSelector(selectCurrency)

  const cartItem = cartItems.find(i => i.id === pet.id)
  const outOfStock = pet.stock === 0
  const rate = rates[selected] || 1
  const symbol = symbols[selected] || '$'
  const convertedPrice = (pet.price * rate).toFixed(2)

  const handleCart = () => {
    if (outOfStock) { toast.error('Out of stock!'); return }
    if (cartItem && cartItem.qty >= pet.stock) { toast.warn('Max stock reached!'); return }
    dispatch(addToCart(pet))
    toast.success(`${pet.name} added to cart! 🛒`)
  }

  const handleWishlist = () => {
    dispatch(toggleWishlist(pet))
    if (isWishlisted) toast.info(`Removed from wishlist`)
    else toast.success(`${pet.name} saved to wishlist ♥`)
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: 'var(--r-lg)',
      border: '1.5px solid var(--border)',
      overflow: 'hidden',
      transition: 'all 0.25s ease',
      display: 'flex', flexDirection: 'column',
      boxShadow: 'var(--shadow)',
      position: 'relative'
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.borderColor = 'var(--g300)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow)'; e.currentTarget.style.borderColor = 'var(--border)' }}
    >
      {/* Image area */}
      <div style={{
        height: 160, background: 'linear-gradient(135deg, var(--g100) 0%, var(--g50) 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'
      }}>
        <span style={{ fontSize: '5rem', userSelect: 'none' }}>{pet.image}</span>

        {/* Badges */}
        {pet.isPopular && !outOfStock && (
          <span style={{
            position: 'absolute', top: 10, left: 10,
            background: 'var(--gold)', color: 'var(--g900)',
            fontSize: '0.65rem', fontWeight: 800, padding: '3px 10px',
            borderRadius: 100, letterSpacing: 0.5
          }}>★ Popular</span>
        )}
        {outOfStock && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(10,46,26,0.45)', backdropFilter: 'blur(2px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: 0
          }}>
            <span style={{ background: 'rgba(10,46,26,0.8)', color: 'white', fontSize: '0.8rem', fontWeight: 700, padding: '6px 16px', borderRadius: 100 }}>Out of Stock</span>
          </div>
        )}

        {/* Wishlist btn */}
        <button onClick={handleWishlist} style={{
          position: 'absolute', top: 10, right: 10,
          width: 32, height: 32, borderRadius: '50%',
          background: isWishlisted ? 'var(--g500)' : 'white',
          border: '1.5px solid var(--border)',
          fontSize: '1rem', color: isWishlisted ? 'white' : 'var(--text3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', cursor: 'pointer'
        }}>
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--g900)', marginBottom: 2 }}>
              {pet.name}
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text3)', fontWeight: 600 }}>{pet.type} · {pet.breed}</span>
          </div>
          <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '1.05rem', color: 'var(--g700)', whiteSpace: 'nowrap', marginLeft: 8 }}>
            {symbol} {convertedPrice}
          </span>
        </div>

        <p style={{ fontSize: '0.8rem', color: 'var(--text3)', lineHeight: 1.5, flex: 1,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {pet.description}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
          <span style={{
            fontSize: '0.7rem', fontWeight: 600, fontFamily: 'monospace',
            color: outOfStock ? 'var(--red)' : pet.stock <= 2 ? 'var(--gold)' : 'var(--g500)'
          }}>
            {outOfStock ? '✗ Sold out' : `✓ ${pet.stock} left`}
          </span>
        </div>

        <button onClick={handleCart} disabled={outOfStock} style={{
          width: '100%', padding: '10px',
          background: outOfStock ? 'var(--g100)' : 'var(--g700)',
          color: outOfStock ? 'var(--text3)' : 'white',
          borderRadius: 'var(--r)', fontWeight: 700, fontSize: '0.875rem',
          cursor: outOfStock ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s', marginTop: 4
        }}
          onMouseEnter={e => !outOfStock && (e.target.style.background = 'var(--g600)')}
          onMouseLeave={e => !outOfStock && (e.target.style.background = 'var(--g700)')}
        >
          {cartItem ? '✓ In Cart · Add More' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  )
}
