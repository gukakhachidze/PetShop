import React from 'react'

export default function Modal({ title, onClose, children, size = 500 }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: 20
    }} onClick={onClose}>
      <div style={{
        background: 'white', borderRadius: 'var(--r-lg)',
        width: '100%', maxWidth: size, maxHeight: '90vh', overflowY: 'auto',
        boxShadow: 'var(--shadow-lg)', border: '1px solid var(--gray-200)'
      }} onClick={e => e.stopPropagation()}>
        <div style={{
          padding: '20px 24px 16px',
          borderBottom: '1px solid var(--gray-100)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gray-900)' }}>{title}</h2>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--gray-100)', color: 'var(--gray-600)',
            fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>✕</button>
        </div>
        <div style={{ padding: '20px 24px 24px' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

export function FormGroup({ label, children, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  )
}

export const inputStyle = {
  width: '100%', padding: '9px 12px',
  border: '1.5px solid var(--gray-200)',
  borderRadius: 'var(--r)', fontSize: '0.875rem',
  color: 'var(--gray-900)', background: 'white',
  transition: 'border-color 0.15s', outline: 'none',
  fontFamily: 'inherit'
}

export function BtnPrimary({ children, onClick, type = 'button', disabled }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      padding: '9px 20px', background: 'var(--blue)', color: 'white',
      borderRadius: 'var(--r)', fontWeight: 700, fontSize: '0.875rem',
      transition: 'all 0.15s', opacity: disabled ? 0.7 : 1,
      cursor: disabled ? 'not-allowed' : 'pointer'
    }}
      onMouseEnter={e => !disabled && (e.target.style.background = 'var(--blue-dark)')}
      onMouseLeave={e => !disabled && (e.target.style.background = 'var(--blue)')}
    >{children}</button>
  )
}

export function BtnSecondary({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '9px 20px', background: 'var(--gray-100)', color: 'var(--gray-700)',
      borderRadius: 'var(--r)', fontWeight: 600, fontSize: '0.875rem',
      transition: 'all 0.15s'
    }}
      onMouseEnter={e => (e.target.style.background = 'var(--gray-200)')}
      onMouseLeave={e => (e.target.style.background = 'var(--gray-100)')}
    >{children}</button>
  )
}

export function BtnDanger({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '7px 14px', background: 'var(--danger-bg)', color: 'var(--danger)',
      borderRadius: 'var(--r)', fontWeight: 600, fontSize: '0.8rem',
      transition: 'all 0.15s'
    }}
      onMouseEnter={e => (e.target.style.background = '#fecaca')}
      onMouseLeave={e => (e.target.style.background = 'var(--danger-bg)')}
    >{children}</button>
  )
}
