import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--g900)', color: 'var(--g200)', padding: '56px 24px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: '1.6rem' }}>🐾</span>
              <span style={{ fontFamily: 'Fraunces, serif', fontSize: '1.3rem', fontWeight: 900, color: 'var(--g100)' }}>PetShop</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--g300)', lineHeight: 1.7, maxWidth: 240 }}>
              We're dedicated to connecting loving homes with wonderful pets. Our mission is to ensure every pet finds a caring family.
            </p>
          </div>

          <div>
            <h4 style={{ fontWeight: 700, color: 'var(--g100)', marginBottom: 16, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: 1 }}>Quick Links</h4>
            {[['/', 'Home'], ['/wishlist', 'Wishlist'], ['/cart', 'Cart']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', color: 'var(--g300)', fontSize: '0.875rem', marginBottom: 8, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--g100)'}
                onMouseLeave={e => e.target.style.color = 'var(--g300)'}>
                {label}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontWeight: 700, color: 'var(--g100)', marginBottom: 16, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: 1 }}>Contact Us</h4>
            {[
              ['✉️', 'info@petshop.com'],
              ['📞', '(123) 456-7890'],
              ['📍', '123 Pet Street, Animalville']
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', gap: 8, marginBottom: 10, fontSize: '0.875rem', color: 'var(--g300)' }}>
                <span>{icon}</span><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--g800)', paddingTop: 20, textAlign: 'center', fontSize: '0.8rem', color: 'var(--g600)' }}>
          © 2025 PetShop. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
