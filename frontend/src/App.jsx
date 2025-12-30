import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { CartProvider } from './contexts/CartContext'
import Dashboard from './components/Dashboard'
import LandingPage from './components/LandingPage'
import Login from './components/Login'
import Register from './components/Register'
import CategoryPage from './components/CategoryPage'
import MenFormalShirts from './components/pages/MenFormalShirts'
import WomenFormalTops from './components/pages/WomenFormalTops'
import WomenCollection from './components/pages/WomenCollection'
import ShoesCollection from './components/pages/ShoesCollection'
import AccessoriesCollection from './components/pages/AccessoriesCollection'
import BusinessCollection from './components/pages/BusinessCollection'
import PremiumCollection from './components/pages/PremiumCollection'
import CartTest from './components/CartTest'

function App() {
  return (
    <CartProvider>
      <div>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/men" element={<MenFormalShirts />} />
          <Route path="/women" element={<WomenCollection />} />
          <Route path="/shoes" element={<ShoesCollection />} />
          <Route path="/accessories" element={<AccessoriesCollection />} />
          <Route path="/business" element={<BusinessCollection />} />
          <Route path="/premium" element={<PremiumCollection />} />
          <Route path="/test-cart" element={<CartTest />} />
        </Routes>
      </div>
    </CartProvider>
  )
}

export default App
