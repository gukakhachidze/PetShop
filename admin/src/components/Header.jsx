import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {
  const btnStyle = (isActive) => ({
    padding: '8px 20px', borderRadius: 'var(--r)',
    fontWeight: 700, fontSize: '0.875rem',
    background: isActive ? 'var(--blue)' : 'white',
    color: isActive ? 'white' : 'var(--blue)',
    border: '1.5px solid',
    borderColor: isActive ? 'var(--blue)' : 'var(--gray-200)',
    transition: 'all 0.15s', cursor: 'pointer'
  })

  return (
    <header style={{
      background: 'white', borderBottom: '1px solid var(--gray-200)',
      padding: '0 32px', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      boxShadow: 'var(--shadow-sm)', position: 'sticky', top: 0, zIndex: 10
    }}>
      <div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', fontWeight: 900, color: 'var(--gray-900)', letterSpacing: -0.5 }}>
          🐾 Pet Shop Admin Panel
        </h1>
        <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: 1 }}>Manage your pets and categories with elegance</p>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <NavLink to="/pets">
          {({ isActive }) => <button style={btnStyle(isActive)}>Pets</button>}
        </NavLink>
        <NavLink to="/categories">
          {({ isActive }) => <button style={btnStyle(isActive)}>Categories</button>}
        </NavLink>
      </div>
    </header>
  )
}
