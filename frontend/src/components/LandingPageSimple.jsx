import React from 'react'
import { Link } from 'react-router-dom'

const LandingPageSimple = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Ecommerce Clothing Store</h1>
      <p>Welcome to our store!</p>
      <div style={{ marginTop: '20px' }}>
        <Link to="/dashboard" style={{ 
          padding: '10px 20px', 
          background: '#667eea', 
          color: 'white', 
          textDecoration: 'none', 
          borderRadius: '5px' 
        }}>
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default LandingPageSimple
