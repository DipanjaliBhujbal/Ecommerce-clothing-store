import React from 'react';

// Enhanced image components with better styling and fallbacks
export const EnhancedHeroImage = ({ src, alt, className }) => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transition: 'all 0.5s ease',
          filter: 'brightness(0.9)'
        }}
        onError={(e) => {
          // Fallback to gradient if image fails
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      <div
        style={{
          display: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '3rem',
          fontWeight: 'bold'
        }}
      >
        Formal Wear
      </div>
    </div>
  );
};

export const EnhancedCategoryImage = ({ src, alt, categoryIcon, className }) => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transition: 'all 0.5s ease',
          filter: 'brightness(0.9)'
        }}
        onError={(e) => {
          // Enhanced fallback with category icon
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      <div
        style={{
          display: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `linear-gradient(135deg, #667eea20, #764ba220)`,
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '4rem',
          border: '2px dashed #667eea',
          borderRadius: '8px'
        }}
      >
        {categoryIcon}
      </div>
    </div>
  );
};

export const EnhancedProductImage = ({ src, alt, className }) => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transition: 'all 0.3s ease'
        }}
        onError={(e) => {
          // Product fallback with placeholder
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      <div
        style={{
          display: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '1rem'
        }}
      >
        <div style={{
          width: '60px',
          height: '60px',
          background: '#667eea',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '1.5rem'
        }}>
          👔
        </div>
        <span style={{ color: '#64748b', fontSize: '0.875rem' }}>Product Image</span>
      </div>
    </div>
  );
};

// Image optimization utilities
export const optimizeImage = (src, width = 800, height = 600, quality = 80) => {
  // This would typically use an image CDN or service
  // For now, return the original src
  return src;
};

export const generatePlaceholder = (width, height, text = 'Placeholder') => {
  return `data:image/svg+xml,%3Csvg width='${width}' height='${height}' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23f8fafc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%2364748b'%3E${text}%3C/text%3E%3C/svg%3E`;
};
