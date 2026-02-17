import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { fetchPets } from './slices/petsSlice.js'
import { fetchRates } from './slices/currencySlice.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import CartPage from './pages/CartPage.jsx'

export default function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchPets())
    dispatch(fetchRates())
  }, [dispatch])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2500} theme="light" />
    </div>
  )
}
