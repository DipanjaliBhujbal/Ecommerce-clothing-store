import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes, FaHeart } from 'react-icons/fa';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const categories = [
    { name: "Men's Wear", link: '/men' },
    { name: "Women's Wear", link: '/women' },
    { name: "Shoes", link: '/shoes' },
    { name: "Accessories", link: '/accessories' },
    { name: "Business", link: '/business' },
    { name: "Premium", link: '/premium' },
  ];

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={{
      background: 'white',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: isMobile ? '12px 16px' : '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <Link 
          to="/"
          style={{
            fontSize: isMobile ? '1.5rem' : '2rem',
            fontWeight: 700,
            color: '#1f2937',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          👔 FormalStore
        </Link>

        {/* Desktop Navigation */}
        {!isMobile && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px'
          }}>
            {/* Categories */}
            <div style={{
              display: 'flex',
              gap: '24px'
            }}>
              {categories.map((category) => (
                <Link
                  key={category.link}
                  to={category.link}
                  style={{
                    color: isActiveLink(category.link) ? '#3b82f6' : '#4b5563',
                    textDecoration: 'none',
                    fontWeight: isActiveLink(category.link) ? 600 : 500,
                    fontSize: '14px',
                    transition: 'color 0.3s ease',
                    borderBottom: isActiveLink(category.link) ? '2px solid #3b82f6' : 'none',
                    paddingBottom: '2px'
                  }}
                >
                  {category.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <button style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                <FaSearch style={{ fontSize: '16px', color: '#4b5563' }} />
              </button>
              
              <button style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                <FaHeart style={{ fontSize: '16px', color: '#4b5563' }} />
              </button>
              
              <button style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                <FaShoppingCart style={{ fontSize: '16px', color: '#4b5563' }} />
                <span style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  background: '#ef4444',
                  color: 'white',
                  fontSize: '10px',
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>0</span>
              </button>
              
              <Link 
                to="/login"
                style={{
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textDecoration: 'none',
                  transition: 'background 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onMouseEnter={(e) => e.target.style.background = '#2563eb'}
                onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
              >
                <FaUser style={{ fontSize: '12px' }} />
                Login
              </Link>
            </div>
          </div>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {isMobileMenuOpen ? (
              <FaTimes style={{ fontSize: '20px', color: '#4b5563' }} />
            ) : (
              <FaBars style={{ fontSize: '20px', color: '#4b5563' }} />
            )}
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && isMobileMenuOpen && (
        <div style={{
          background: 'white',
          borderTop: '1px solid #e5e7eb',
          padding: '16px'
        }}>
          {/* Mobile Categories */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '16px'
          }}>
            {categories.map((category) => (
              <Link
                key={category.link}
                to={category.link}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  color: isActiveLink(category.link) ? '#3b82f6' : '#4b5563',
                  textDecoration: 'none',
                  fontWeight: isActiveLink(category.link) ? 600 : 500,
                  fontSize: '16px',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: isActiveLink(category.link) ? '#eff6ff' : 'transparent'
                }}
              >
                {category.name}
              </Link>
            ))}
          </div>

          {/* Mobile Actions */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            borderTop: '1px solid #e5e7eb',
            paddingTop: '16px'
          }}>
            <button style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px'
            }}>
              <FaSearch style={{ fontSize: '18px', color: '#4b5563' }} />
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Search</span>
            </button>
            
            <button style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px'
            }}>
              <FaHeart style={{ fontSize: '18px', color: '#4b5563' }} />
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Wishlist</span>
            </button>
            
            <button style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              position: 'relative'
            }}>
              <FaShoppingCart style={{ fontSize: '18px', color: '#4b5563' }} />
              <span style={{ fontSize: '12px', color: '#6b7280' }}>Cart</span>
              <span style={{
                position: 'absolute',
                top: '0',
                right: '0',
                background: '#ef4444',
                color: 'white',
                fontSize: '8px',
                borderRadius: '50%',
                width: '12px',
                height: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>0</span>
            </button>
            
            <Link 
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                padding: '8px 12px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <FaUser style={{ fontSize: '12px' }} />
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
