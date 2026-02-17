import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { createCategory, updateCategory, deleteCategory } from '../slices/categoriesSlice.js'
import Modal, { FormGroup, inputStyle, BtnPrimary, BtnSecondary, BtnDanger } from '../components/Modal.jsx'

const EMPTY = { name: '', icon: '🐾', description: '' }
const ICONS = ['🐕', '🐱', '🦜', '🐠', '🐹', '🐰', '🦩', '🐾', '🐶', '😺', '🦚', '🐦']

export default function CategoriesPage() {
  const dispatch = useDispatch()
  const { items: categories, loading } = useSelector(s => s.categories)
  const { items: pets } = useSelector(s => s.pets)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const openAdd = () => { setForm(EMPTY); setModal('add') }
  const openEdit = (cat) => { setForm({ ...cat }); setModal(cat) }
  const close = () => setModal(null)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSave = async () => {
    if (!form.name) { toast.error('Name is required'); return }
    if (modal === 'add') {
      await dispatch(createCategory(form))
      toast.success('Category created!')
    } else {
      await dispatch(updateCategory({ id: modal.id, data: form }))
      toast.success('Category updated!')
    }
    close()
  }

  const handleDelete = async (cat) => {
    const usedBy = pets.filter(p => Number(p.categoryId) === cat.id).length
    if (usedBy > 0 && !confirm(`${cat.name} is used by ${usedBy} pet(s). Delete anyway?`)) return
    if (!confirm(`Delete "${cat.name}"?`)) return
    await dispatch(deleteCategory(cat.id))
    toast.success('Category deleted')
  }

  const getPetCount = (catId) => pets.filter(p => Number(p.categoryId) === catId).length

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-900)' }}>Categories</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginTop: 3 }}>{categories.length} categories</p>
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
          ➕ Add Category
        </button>
      </div>

      {/* Table */}
      <div style={{ background: 'white', border: '1px solid var(--gray-200)', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 2fr 100px 160px', gap: 0 }}>
          {/* Header */}
          {['', 'Name', 'Description', 'Pets', 'Actions'].map((h, i) => (
            <div key={i} style={{
              padding: '12px 16px', background: 'var(--gray-50)',
              borderBottom: '1.5px solid var(--gray-200)',
              fontSize: '0.7rem', fontWeight: 700, color: 'var(--gray-400)',
              textTransform: 'uppercase', letterSpacing: 1,
              ...(i === 4 ? { textAlign: 'right' } : {})
            }}>{h}</div>
          ))}

          {loading ? (
            <div style={{ gridColumn: '1 / -1', padding: 40, textAlign: 'center', color: 'var(--gray-400)' }}>Loading...</div>
          ) : categories.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', padding: 40, textAlign: 'center', color: 'var(--gray-400)' }}>No categories yet.</div>
          ) : categories.map((cat, idx) => (
            <React.Fragment key={cat.id}>
              <div style={{ padding: '14px 16px', borderBottom: idx < categories.length - 1 ? '1px solid var(--gray-100)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                {cat.icon}
              </div>
              <div style={{ padding: '14px 16px', borderBottom: idx < categories.length - 1 ? '1px solid var(--gray-100)' : 'none', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--gray-900)' }}>{cat.name}</span>
              </div>
              <div style={{ padding: '14px 16px', borderBottom: idx < categories.length - 1 ? '1px solid var(--gray-100)' : 'none', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--gray-600)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{cat.description || '—'}</span>
              </div>
              <div style={{ padding: '14px 16px', borderBottom: idx < categories.length - 1 ? '1px solid var(--gray-100)' : 'none', display: 'flex', alignItems: 'center' }}>
                <span style={{ background: 'var(--blue-light)', color: 'var(--blue)', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 100 }}>
                  {getPetCount(cat.id)} pets
                </span>
              </div>
              <div style={{ padding: '14px 16px', borderBottom: idx < categories.length - 1 ? '1px solid var(--gray-100)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
                <button onClick={() => openEdit(cat)} style={{
                  padding: '6px 12px', background: 'var(--blue-light)', color: 'var(--blue)',
                  borderRadius: 8, fontWeight: 600, fontSize: '0.75rem', cursor: 'pointer'
                }}>✏️ Edit</button>
                <BtnDanger onClick={() => handleDelete(cat)}>🗑️</BtnDanger>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <Modal title={modal === 'add' ? '➕ Add Category' : `✏️ Edit ${form.name}`} onClose={close} size={440}>
          <FormGroup label="Category Name" required>
            <input style={inputStyle} name="name" value={form.name} onChange={handleChange} placeholder="e.g. Dogs"
              onFocus={e => e.target.style.borderColor = 'var(--blue)'}
              onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
          </FormGroup>
          <FormGroup label="Icon">
            <select style={inputStyle} name="icon" value={form.icon} onChange={handleChange}>
              {ICONS.map(ic => <option key={ic} value={ic}>{ic} {ic}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Description">
            <textarea style={{ ...inputStyle, minHeight: 70, resize: 'vertical' }} name="description" value={form.description} onChange={handleChange} placeholder="Describe this category..."
              onFocus={e => e.target.style.borderColor = 'var(--blue)'}
              onBlur={e => e.target.style.borderColor = 'var(--gray-200)'} />
          </FormGroup>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--gray-100)' }}>
            <BtnSecondary onClick={close}>Cancel</BtnSecondary>
            <BtnPrimary onClick={handleSave}>{modal === 'add' ? 'Create' : 'Save'}</BtnPrimary>
          </div>
        </Modal>
      )}
    </div>
  )
}
