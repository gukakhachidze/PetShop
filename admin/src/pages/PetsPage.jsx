import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { createPet, updatePet, deletePet } from '../slices/petsSlice.js'
import Modal, { FormGroup, inputStyle, BtnPrimary, BtnSecondary, BtnDanger } from '../components/Modal.jsx'

const EMPTY = { name: '', type: 'Dog', breed: '', price: '', description: '', image: '🐕', isPopular: false, stock: 1, categoryId: 1 }
const TYPES = ['Dog', 'Cat', 'Bird', 'Fish', 'Small Pet']
const EMOJIS = ['🐕', '🐱', '🦜', '🦚', '🐶', '😺', '🦩', '🐠', '🐹', '🐰', '🐕‍🦺', '🐦']

export default function PetsPage() {
  const dispatch = useDispatch()
  const { items: pets, loading } = useSelector(s => s.pets)
  const { items: categories } = useSelector(s => s.categories)
  const [modal, setModal] = useState(null) // null | 'add' | { ...pet }
  const [form, setForm] = useState(EMPTY)
  const [filter, setFilter] = useState('all')

  const openAdd = () => { setForm(EMPTY); setModal('add') }
  const openEdit = (pet) => { setForm({ ...pet }); setModal(pet) }
  const close = () => setModal(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error('Name and price are required'); return }
    const data = { ...form, price: Number(form.price), stock: Number(form.stock), categoryId: Number(form.categoryId) }
    if (modal === 'add') {
      await dispatch(createPet(data))
      toast.success(`${data.name} added!`)
    } else {
      await dispatch(updatePet({ id: modal.id, data }))
      toast.success(`${data.name} updated!`)
    }
    close()
  }

  const handleDelete = async (pet) => {
    if (!confirm(`Delete ${pet.name}?`)) return
    await dispatch(deletePet(pet.id))
    toast.success('Pet deleted')
  }

  const getCatName = (id) => categories.find(c => c.id === Number(id))?.name || '—'

  const filtered = pets.filter(p => {
    if (filter === 'popular') return p.isPopular
    if (filter === 'outOfStock') return p.stock === 0
    return true
  })

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)' }}>All Pets</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginTop: 3 }}>{pets.length} pets in total</p>
        </div>
        <button onClick={openAdd} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 20px', background: 'var(--blue)', color: 'white',
          borderRadius: 'var(--r)', fontWeight: 700, fontSize: '0.875rem',
          boxShadow: '0 2px 8px rgba(29,111,232,0.35)', transition: 'all 0.15s'
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--blue-dark)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--blue)'}
        >
          ➕ Add New Pet
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
        {[['all', 'All'], ['popular', '⭐ Popular'], ['outOfStock', '⚠️ Out of Stock']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)} style={{
            padding: '6px 14px', borderRadius: 100,
            background: filter === val ? 'var(--blue-light)' : 'var(--gray-100)',
            color: filter === val ? 'var(--blue)' : 'var(--gray-600)',
            border: `1.5px solid ${filter === val ? 'var(--blue)' : 'transparent'}`,
            fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer'
          }}>{label}</button>
        ))}
      </div>

      {/* Cards grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--gray-400)' }}>Loading...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 18 }}>
          {filtered.map(pet => (
            <PetAdminCard key={pet.id} pet={pet} catName={getCatName(pet.categoryId)}
              onEdit={() => openEdit(pet)} onDelete={() => handleDelete(pet)} />
          ))}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <Modal title={modal === 'add' ? '➕ Add New Pet' : `✏️ Edit ${form.name}`} onClose={close}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <FormGroup label="Name" required>
                <input style={inputStyle} name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rex"
                  onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
              </FormGroup>
            </div>
            <FormGroup label="Type">
              <select style={inputStyle} name="type" value={form.type} onChange={handleChange}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Breed">
              <input style={inputStyle} name="breed" value={form.breed} onChange={handleChange} placeholder="e.g. Corgi"
                onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
            </FormGroup>
            <FormGroup label="Price (USD)" required>
              <input style={inputStyle} type="number" name="price" value={form.price} onChange={handleChange} placeholder="0"
                onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
            </FormGroup>
            <FormGroup label="Stock">
              <input style={inputStyle} type="number" name="stock" value={form.stock} onChange={handleChange} min="0"
                onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
            </FormGroup>
            <FormGroup label="Category">
              <select style={inputStyle} name="categoryId" value={form.categoryId} onChange={handleChange}>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Emoji Icon">
              <select style={inputStyle} name="image" value={form.image} onChange={handleChange}>
                {EMOJIS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </FormGroup>
            <div style={{ gridColumn: '1 / -1' }}>
              <FormGroup label="Description">
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} name="description" value={form.description} onChange={handleChange} placeholder="Describe this pet..."
                  onFocus={e => e.target.style.borderColor = 'var(--blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
              </FormGroup>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: '0.875rem', color: 'var(--gray-700)', fontWeight: 500 }}>
                <input type="checkbox" name="isPopular" checked={form.isPopular} onChange={handleChange} style={{ width: 16, height: 16, accentColor: 'var(--blue)' }} />
                Mark as Popular (shown in featured section)
              </label>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--gray-100)' }}>
            <BtnSecondary onClick={close}>Cancel</BtnSecondary>
            <BtnPrimary onClick={handleSave}>{modal === 'add' ? 'Create Pet' : 'Save Changes'}</BtnPrimary>
          </div>
        </Modal>
      )}
    </div>
  )
}

function PetAdminCard({ pet, catName, onEdit, onDelete }) {
  return (
    <div style={{
      background: 'white', border: '1px solid var(--gray-200)', borderRadius: 'var(--r-lg)',
      padding: 20, transition: 'all 0.2s',
      boxShadow: 'var(--shadow-sm)'
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow)'; e.currentTarget.style.borderColor = 'var(--blue)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--gray-200)' }}
    >
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{ width: 52, height: 52, background: 'var(--blue-light)', borderRadius: 'var(--r)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>
          {pet.image}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-900)', marginBottom: 2 }}>{pet.name}</h3>
              <span style={{ fontSize: '0.72rem', background: 'var(--blue-light)', color: 'var(--blue)', fontWeight: 600, padding: '2px 8px', borderRadius: 100 }}>{catName}</span>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '0.95rem', color: 'var(--gray-900)' }}>${pet.price}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>₾{Math.round(pet.price * 2.63)}</div>
            </div>
          </div>
        </div>
      </div>

      <p style={{ fontSize: '0.78rem', color: 'var(--gray-600)', lineHeight: 1.5, marginBottom: 14,
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {pet.description}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {pet.isPopular && (
            <span style={{ fontSize: '0.68rem', fontWeight: 700, background: 'var(--gold-bg)', color: 'var(--gold)', padding: '3px 8px', borderRadius: 100 }}>★ Popular</span>
          )}
          <span style={{
            fontSize: '0.68rem', fontWeight: 700, padding: '3px 8px', borderRadius: 100,
            background: pet.stock === 0 ? 'var(--danger-bg)' : pet.stock <= 2 ? 'var(--gold-bg)' : 'var(--success-bg)',
            color: pet.stock === 0 ? 'var(--danger)' : pet.stock <= 2 ? 'var(--gold)' : 'var(--success)'
          }}>
            Stock: {pet.stock}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onEdit} style={{
          flex: 1, padding: '8px', background: 'var(--blue-light)', color: 'var(--blue)',
          borderRadius: 'var(--r)', fontWeight: 700, fontSize: '0.8rem', transition: 'all 0.15s'
        }}
          onMouseEnter={e => e.target.style.background = '#d1e3fd'}
          onMouseLeave={e => e.target.style.background = 'var(--blue-light)'}
        >✏️ Edit</button>
        <BtnDanger onClick={onDelete}>🗑️ Delete</BtnDanger>
      </div>
    </div>
  )
}
