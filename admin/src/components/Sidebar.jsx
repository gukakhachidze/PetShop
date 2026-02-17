import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Sidebar() {
  const petsCount = useSelector(s => s.pets.items.length)
  const catsCount = useSelector(s => s.categories.items.length)

  const linkStyle = (isActive) => ({
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '10px 16px', borderRadius: 'var(--r)',
    color: isActive ? 'white' : 'rgba(148,163,184,1)',
    background: isActive ? 'var(--blue)' : 'transparent',
    fontWeight: isActive ? 700 : 500,
    fontSize: '0.875rem',
    transition: 'all 0.15s',
    marginBottom: 2
  })

  return (
    <aside style={{
      width: 240, minHeight: '100vh',
      background: 'var(--sidebar-bg)',
      borderRight: '1px solid var(--sidebar-border)',
      display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, height: '100vh', overflowY: 'auto'
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid var(--sidebar-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <span style={{ fontSize: '1.6rem' }}>🐾</span>
          <span style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', fontWeight: 900, color: 'white' }}>Pet Shop</span>
        </div>
        <span style={{ fontSize: '0.65rem', letterSpacing: 2, textTransform: 'uppercase', color: 'var(--blue-mid)', fontWeight: 700 }}>Admin Panel</span>
      </div>

      {/* Nav */}
      <nav style={{ padding: '16px 12px', flex: 1 }}>
        <div style={{ fontSize: '0.62rem', color: 'rgba(100,116,139,1)', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, padding: '0 4px', marginBottom: 8 }}>Management</div>

        <NavLink to="/pets" style={({ isActive }) => linkStyle(isActive)}
          onMouseEnter={e => !e.currentTarget.classList.contains('active') && (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
          onMouseLeave={e => !e.currentTarget.classList.contains('active') && (e.currentTarget.style.background = 'transparent')}
        >
          <span style={{ fontSize: '1.1rem' }}>🐾</span>
          <span style={{ flex: 1 }}>Pets</span>
          <span style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(148,163,184,1)', fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 100 }}>{petsCount}</span>
        </NavLink>

        <NavLink to="/categories" style={({ isActive }) => linkStyle(isActive)}
          onMouseEnter={e => !e.currentTarget.classList.contains('active') && (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
          onMouseLeave={e => !e.currentTarget.classList.contains('active') && (e.currentTarget.style.background = 'transparent')}
        >
          <span style={{ fontSize: '1.1rem' }}>🏷️</span>
          <span style={{ flex: 1 }}>Categories</span>
          <span style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(148,163,184,1)', fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 100 }}>{catsCount}</span>
        </NavLink>
      </nav>

      {/* API status */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--sidebar-border)', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: 'rgba(22,163,74,0.1)', border: '1px solid rgba(22,163,74,0.2)', borderRadius: 8 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: '0.72rem', color: '#4ade80', fontFamily: 'monospace' }}>API :3001</span>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </aside>
  )
}
