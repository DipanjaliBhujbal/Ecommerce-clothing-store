import React from 'react';
import { useLocation } from 'react-router-dom';

// Simple test component
const TestComponent = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h1>Test Component Working!</h1>
      <p>If you see this, the routing is working correctly.</p>
    </div>
  );
};

const CategoryPage = () => {
  const location = useLocation();
  
  console.log('CategoryPage rendered, pathname:', location.pathname);
  
  // Test with a simple component first
  if (location.pathname === '/men') {
    console.log('Loading TestComponent for /men');
    return <TestComponent />;
  }
  
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h1>Category Page Working</h1>
      <p>Current path: {location.pathname}</p>
    </div>
  );
};

export default CategoryPage;
