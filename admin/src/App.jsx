import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { fetchPets } from './slices/petsSlice.js'
import { fetchCategories } from './slices/categoriesSlice.js'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import PetsPage from './pages/PetsPage.jsx'
import CategoriesPage from './pages/CategoriesPage.jsx'

export default function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchPets())
    dispatch(fetchCategories())
  }, [dispatch])

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header />
        <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/pets" replace />} />
            <Route path="/pets" element={<PetsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
          </Routes>
        </main>
      </div>
      <ToastContainer position="bottom-right" autoClose={2500} theme="light" />
    </div>
  )
}
