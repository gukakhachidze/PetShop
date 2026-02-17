import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartCount } from '../slices/cartSlice.js'
import { selectWishlistItems } from '../slices/wishlistSlice.js'

export default function Navbar() {
  const cartCount = useSelector(selectCartCount)
  const wishlistItems = useSelector(selectWishlistItems)

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--g800)',
      borderBottom: '1px solid var(--g700)',
      boxShadow: '0 2px 16px rgba(10,46,26,0.3)'
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        height: 68, display: 'flex', alignItems: 'center', gap: 32
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <span style={{ fontSize: '1.8rem' }}>🐾</span>
          <span style={{
            fontFamily: 'Fraunces, serif', fontSize: '1.4rem', fontWeight: 900,
            color: 'var(--g200)', letterSpacing: '-0.5px'
          }}>Pet Shop</span>
        </Link>

        <div style={{ flex: 1, display: 'flex', gap: 4 }}>
          {[['/', 'Home'], ['/wishlist', 'Wishlist'], ['/cart', 'Cart']].map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'}
              style={({ isActive }) => ({
                padding: '7px 16px', borderRadius: 100,
                fontSize: '0.875rem', fontWeight: 600,
                color: isActive ? 'var(--g900)' : 'var(--g200)',
                background: isActive ? 'var(--g300)' : 'transparent',
                transition: 'all 0.2s'
              })}>
              {label}
            </NavLink>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/wishlist" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '7px 16px', borderRadius: 100,
            border: '1.5px solid var(--g600)',
            color: 'var(--g200)', fontSize: '0.875rem', fontWeight: 600,
            position: 'relative', transition: 'all 0.2s'
          }}>
            ♡ Wishlist
            {wishlistItems.length > 0 && (
              <span style={{
                position: 'absolute', top: -7, right: -7,
                background: 'var(--gold)', color: 'var(--g900)',
                fontSize: '0.65rem', fontWeight: 800,
                minWidth: 18, height: 18, borderRadius: 100,
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px'
              }}>{wishlistItems.length}</span>
            )}
          </Link>
          <Link to="/cart" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '7px 16px', borderRadius: 100,
            background: 'var(--g400)', color: 'var(--white)',
            fontSize: '0.875rem', fontWeight: 700,
            position: 'relative', transition: 'all 0.2s'
          }}>
            🛒 Cart
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: -7, right: -7,
                background: 'var(--red)', color: 'white',
                fontSize: '0.65rem', fontWeight: 800,
                minWidth: 18, height: 18, borderRadius: 100,
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px'
              }}>{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}
