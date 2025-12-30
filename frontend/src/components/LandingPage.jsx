import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShoppingBag, FaHeart, FaStar, FaTruck, FaShieldAlt, FaUndo, FaArrowRight, FaPlay, FaChevronDown, FaShoppingCart, FaUser, FaTags, FaShippingFast, FaAward, FaTachometerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './styles/variables.css';
import { EnhancedHeroImage, EnhancedCategoryImage, EnhancedProductImage } from './EnhancedImages';
import businessSuit from '../utils/images/mens-formal-enhanced.svg'
import charcoalBlazer from '../utils/images/business-essentials-enhanced.svg'
import whiteDressShirt from '../utils/images/premium-collection-enhanced.svg'
import formalShoes from '../utils/images/formal-shoes-enhanced.svg'
import womensFormal from '../utils/images/womens-formal-enhanced.svg'
import dressPants from '../utils/images/dress-pants-enhanced.svg'
import formalSkirt from '../utils/images/formal-skirt-enhanced.svg'
import leatherBelt from '../utils/images/leather-belt-enhanced.svg'
import professionalTie from '../utils/images/accessories-enhanced.svg'
import productImage1 from '../utils/images/0130_boys_american_in_paris_plp_c01_img.jpg'
import productImage2 from '../utils/images/0206_w_polo_plp_c01_img.webp'
import productImage3 from '../utils/images/1228_w_polo_plp_c01_img.jpg'
import productImage4 from '../utils/images/s7-1474895_lifestyle.jpg'
import productImage5 from '../utils/images/s7-1485221_lifestyle.webp'
import productImage6 from '../utils/images/s7-1501060_lifestyle.webp'
import categoryImage1 from '../utils/images/s7-1474895_alternate10.webp'
import categoryImage2 from '../utils/images/s7-1485221_alternate5.webp'
import categoryImage3 from '../utils/images/s7-1501060_alternate10.webp'
import heroImage1 from '../utils/images/0130_boys_american_in_paris_plp_c01_img.jpg'
import heroImage2 from '../utils/images/0206_w_polo_plp_c01_img.webp'
import heroImage3 from '../utils/images/1228_w_polo_plp_c01_img.jpg'

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    setIsLoaded(true);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsive breakpoints
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;

  const heroSlides = [
    {
      id: 1,
      title: "Professional Collection 2024",
      subtitle: "Elevate Your Wardrobe",
      description: "Discover our premium formal wear collection designed for the modern professional. From boardroom meetings to business dinners.",
      image: heroImage1,
      cta: "Shop Now",
      secondaryCta: "Explore Collection"
    },
    {
      id: 2,
      title: "Executive Excellence",
      subtitle: "Crafted for Success",
      description: "Experience premium quality formal wear with meticulous attention to detail and superior craftsmanship.",
      image: heroImage2,
      cta: "Discover Premium",
      secondaryCta: "View Catalog"
    },
    {
      id: 3,
      title: "Timeless Elegance",
      subtitle: "Style That Lasts",
      description: "Shop our classic formal collection featuring timeless designs that never go out of style.",
      image: heroImage3,
      cta: "Shop Classics",
      secondaryCta: "Learn More"
    }
  ];

  const categories = [
    {
      id: 1,
      name: "Men's Formal Wear",
      icon: "🤵",
      image: businessSuit,
      link: "/men",
      color: "#3b82f6",
      description: "Professional suits, shirts, and more"
    },
    {
      id: 2,
      name: "Women's Formal Wear",
      icon: "👗",
      image: womensFormal,
      link: "/women",
      color: "#ec4899",
      description: "Elegant dresses and professional attire"
    },
    {
      id: 3,
      name: "Formal Shoes",
      icon: "👞",
      image: formalShoes,
      link: "/shoes",
      color: "#f59e0b",
      description: "Premium footwear collection"
    },
    {
      id: 4,
      name: "Accessories",
      icon: "🎩",
      image: professionalTie,
      link: "/accessories",
      color: "#8b5cf6",
      description: "Ties, belts, and more"
    },
    {
      id: 5,
      name: "Business Essentials",
      icon: "💼",
      image: charcoalBlazer,
      link: "/business",
      color: "#10b981",
      description: "Complete business outfits"
    },
    {
      id: 6,
      name: "Premium Collection",
      icon: "⭐",
      image: whiteDressShirt,
      link: "/premium",
      color: "#ef4444",
      description: "Exclusive designer pieces"
    }
  ];

  const trendingProducts = [
    {
      id: 1,
      name: "Executive Business Suit",
      price: 12999,
      originalPrice: 15999,
      rating: 4.8,
      reviews: 128,
      image: heroImage1,
      badge: "Premium"
    },
    {
      id: 2,
      name: "Charcoal Gray Blazer",
      price: 7999,
      originalPrice: 9999,
      rating: 4.6,
      reviews: 89,
      image: heroImage2,
      badge: "Bestseller"
    },
    {
      id: 3,
      name: "Professional Dress Shirt",
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 67,
      image: heroImage3,
      badge: "Sale"
    },
    {
      id: 4,
      name: "Oxford Formal Shoes",
      price: 5999,
      originalPrice: 7999,
      rating: 4.7,
      reviews: 156,
      image: productImage4,
      badge: "Trending"
    },
    {
      id: 5,
      name: "Classic Polo Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.4,
      reviews: 92,
      image: productImage5,
      badge: "New"
    },
    {
      id: 6,
      name: "Modern Casual Wear",
      price: 3499,
      originalPrice: 4299,
      rating: 4.6,
      reviews: 78,
      image: productImage6,
      badge: "Popular"
    },
    {
      id: 7,
      name: "Premium Business Collection",
      price: 8999,
      originalPrice: 10999,
      rating: 4.7,
      reviews: 203,
      image: categoryImage1,
      badge: "Limited"
    },
    {
      id: 8,
      name: "Designer Formal Wear",
      price: 11999,
      originalPrice: 14999,
      rating: 4.9,
      reviews: 145,
      image: categoryImage2,
      badge: "Exclusive"
    }
  ];

  const trustBadges = [
    { 
      icon: FaShippingFast, 
      title: "Free Shipping", 
      description: "On orders above ₹999", 
      color: "var(--success-color)",
      image: productImage4
    },
    { 
      icon: FaShieldAlt, 
      title: "Secure Payment", 
      description: "100% secure transactions", 
      color: "var(--primary-color)",
      image: productImage1
    },
    { 
      icon: FaUndo, 
      title: "Easy Returns", 
      description: "30-day return policy", 
      color: "var(--warning-color)",
      image: productImage2
    },
    { 
      icon: FaAward, 
      title: "Quality Guarantee", 
      description: "Premium quality assured", 
      color: "var(--accent-color)",
      image: productImage3
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: isMobile ? '80vh' : '100vh',
        minHeight: isMobile ? '600px' : '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.7 }}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 1
            }}>
              <EnhancedHeroImage src={heroSlides[currentSlide].image} alt={heroSlides[currentSlide].title} />
            </div>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 100%)',
              zIndex: 2
            }} />
            
            <div style={{ 
              position: 'relative', 
              zIndex: 3, 
              textAlign: 'center', 
              maxWidth: isMobile ? '90%' : isTablet ? '700px' : '800px', 
              padding: isMobile ? '0 16px' : '0 24px' 
            }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.h1
                  style={{ 
                    fontSize: isMobile ? '2rem' : isTablet ? '3rem' : 'clamp(2.5rem, 5vw, 4rem)', 
                    fontWeight: 800, 
                    marginBottom: isMobile ? '12px' : '16px', 
                    textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                    lineHeight: isMobile ? 1.2 : 1.1
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Formal Wear Store
                </motion.h1>
                
                <motion.p
                  style={{ 
                    fontSize: isMobile ? '0.9rem' : isTablet ? '1rem' : 'clamp(1rem, 2vw, 1.125rem)', 
                    marginBottom: isMobile ? '20px' : '32px', 
                    lineHeight: 1.6,
                    maxWidth: isMobile ? '100%' : '600px',
                    margin: isMobile ? '0 auto 20px' : '0 auto 32px'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Discover professional elegance with our curated collection of premium formal wear for the modern professional.
                </motion.p>
                
                <motion.h2 
                  style={{ 
                    fontSize: isMobile ? '1.25rem' : isTablet ? '1.5rem' : 'clamp(1.25rem, 3vw, 1.5rem)', 
                    fontWeight: 600, 
                    marginBottom: isMobile ? '12px' : '16px' 
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  {heroSlides[currentSlide].subtitle}
                </motion.h2>
                
                <motion.p 
                  style={{ 
                    fontSize: isMobile ? '0.9rem' : isTablet ? '1rem' : 'clamp(1rem, 2vw, 1.125rem)', 
                    marginBottom: isMobile ? '32px' : '48px', 
                    opacity: 0.9,
                    lineHeight: 1.6
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {heroSlides[currentSlide].description}
                </motion.p>
                
                <motion.div 
                  style={{ 
                    display: 'flex', 
                    gap: isMobile ? '12px' : '16px', 
                    justifyContent: 'center', 
                    flexWrap: 'wrap',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: 'center'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <button style={{
                    background: 'white',
                    color: '#667eea',
                    border: 'none',
                    padding: isMobile ? '14px 24px' : '16px 32px',
                    borderRadius: '8px',
                    fontSize: isMobile ? '16px' : '18px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                    width: isMobile ? '100%' : 'auto',
                    maxWidth: isMobile ? '280px' : 'none',
                    justifyContent: 'center'
                  }}>
                    {heroSlides[currentSlide].cta}
                    <FaArrowRight />
                  </button>
                  <button style={{
                    background: 'transparent',
                    color: 'white',
                    border: '2px solid white',
                    padding: isMobile ? '14px 24px' : '16px 32px',
                    borderRadius: '8px',
                    fontSize: isMobile ? '16px' : '18px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    width: isMobile ? '100%' : 'auto',
                    maxWidth: isMobile ? '280px' : 'none',
                    justifyContent: 'center'
                  }}>
                    {heroSlides[currentSlide].secondaryCta}
                  </button>
                  <Link 
                    to="/dashboard"
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      padding: isMobile ? '14px 24px' : '16px 32px',
                      borderRadius: '8px',
                      fontSize: isMobile ? '16px' : '18px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.3s ease',
                      width: isMobile ? '100%' : 'auto',
                      maxWidth: isMobile ? '280px' : 'none',
                      justifyContent: 'center',
                      textDecoration: 'none'
                    }}
                  >
                    <FaTachometerAlt />
                    Dashboard
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Hero Controls */}
        <div style={{
          position: 'absolute',
          bottom: isMobile ? '20px' : '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '12px' : '16px'
        }}>
          <button 
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              width: isMobile ? '40px' : '48px',
              height: isMobile ? '40px' : '48px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '1.2rem' : '1.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={prevSlide}
          >
            ‹
          </button>
          <div style={{ display: 'flex', gap: isMobile ? '6px' : '8px' }}>
            {heroSlides.map((_, index) => (
              <button
                key={index}
                style={{
                  width: index === currentSlide ? (isMobile ? '20px' : '24px') : (isMobile ? '6px' : '8px'),
                  height: isMobile ? '6px' : '8px',
                  borderRadius: index === currentSlide ? '4px' : '50%',
                  background: index === currentSlide ? 'white' : 'rgba(255, 255, 255, 0.4)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
          <button 
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              width: isMobile ? '40px' : '48px',
              height: isMobile ? '40px' : '48px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '1.2rem' : '1.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={nextSlide}
          >
            ›
          </button>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{
            position: 'absolute',
            bottom: isMobile ? '16px' : '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 4,
            color: 'white',
            fontSize: isMobile ? '1.2rem' : '1.5rem',
            cursor: 'pointer',
            opacity: 0.8
          }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FaChevronDown />
        </motion.div>
      </section>

      {/* Category Tiles */}
      <section style={{ padding: isMobile ? '60px 0' : '80px 0', background: 'white' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: isMobile ? '48px' : '64px' }}
          >
            <h2 style={{ 
              fontSize: isMobile ? '2rem' : isTablet ? '2.25rem' : '2.5rem', 
              fontWeight: 700, 
              color: '#0f172a', 
              marginBottom: isMobile ? '8px' : '12px' 
            }}>Shop by Category</h2>
            <p style={{ 
              fontSize: isMobile ? '1rem' : '1.125rem', 
              color: '#64748b', 
              maxWidth: '600px', 
              margin: '0 auto' 
            }}>Explore our curated collections</p>
          </motion.div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: isMobile ? '24px' : '32px' 
          }}>
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                style={{
                  position: 'relative',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  height: isMobile ? '300px' : isTablet ? '360px' : '420px',
                  background: 'white',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: isMobile ? 1.02 : 1.05, 
                  y: isMobile ? -6 : -12, 
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                }}
                onHoverStart={() => {
                  // This will be handled by state changes if needed
                }}
              >
                <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
                  <EnhancedCategoryImage 
                    src={category.image} 
                    alt={category.name}
                    categoryIcon={category.icon}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    opacity: 0,
                    transition: 'all 0.3s ease',
                    background: `linear-gradient(135deg, ${category.color}dd, ${category.color}99)`
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.opacity = '1';
                    e.target.querySelector('.category-content').style.transform = 'translateY(0)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.opacity = '0';
                    e.target.querySelector('.category-content').style.transform = 'translateY(20px)';
                  }}
                  >
                    <div className="category-content" style={{ 
                      textAlign: 'center', 
                      padding: isMobile ? '16px' : '24px', 
                      transform: 'translateY(20px)', 
                      transition: 'transform 0.3s ease' 
                    }}>
                      <div style={{ 
                        fontSize: isMobile ? '3rem' : '4rem', 
                        marginBottom: isMobile ? '12px' : '16px' 
                      }}>{category.icon}</div>
                      <h3 style={{ 
                        fontSize: isMobile ? '1.5rem' : '2rem', 
                        fontWeight: 700, 
                        marginBottom: isMobile ? '8px' : '12px', 
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' 
                      }}>{category.name}</h3>
                      <p style={{ 
                        fontSize: isMobile ? '0.9rem' : '1rem', 
                        marginBottom: isMobile ? '20px' : '24px', 
                        opacity: 0.9, 
                        lineHeight: 1.6 
                      }}>{category.description}</p>
                      <Link 
                        to={category.link}
                        style={{
                          background: 'white',
                          color: '#0f172a',
                          border: 'none',
                          padding: isMobile ? '10px 20px' : '12px 24px',
                          borderRadius: '8px',
                          fontSize: isMobile ? '14px' : '16px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          margin: '0 auto',
                          transition: 'all 0.3s ease',
                          textDecoration: 'none',
                          transform: 'scale(1)',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.05)';
                          e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                          e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                        }}
                      >
                        Shop Now
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                  <div className="category-badge" style={{
                    position: 'absolute',
                    top: isMobile ? '12px' : '16px',
                    right: isMobile ? '12px' : '16px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    color: category.color,
                    padding: '8px',
                    borderRadius: '50%',
                    fontSize: '1rem',
                    opacity: 0,
                    transition: 'all 0.3s ease',
                    zIndex: 2
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.opacity = '1';
                    e.target.style.transform = 'rotate(360deg)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.opacity = '0';
                    e.target.style.transform = 'rotate(0deg)';
                  }}
                  >
                    <FaTags />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section style={{ padding: isMobile ? '60px 0' : '80px 0', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: isMobile ? '48px' : '64px' }}
          >
            <h2 style={{ 
              fontSize: isMobile ? '2rem' : isTablet ? '2.25rem' : '2.5rem', 
              fontWeight: 700, 
              color: '#0f172a', 
              marginBottom: isMobile ? '8px' : '12px' 
            }}>Trending Now</h2>
            <p style={{ 
              fontSize: isMobile ? '1rem' : '1.125rem', 
              color: '#64748b', 
              maxWidth: '600px', 
              margin: '0 auto' 
            }}>Discover what's hot this season</p>
          </motion.div>

          <div style={{ 
            display: 'flex', 
            gap: isMobile ? '16px' : '24px', 
            overflowX: 'auto', 
            padding: isMobile ? '16px 0' : '16px 0',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch'
          }}>
            {trendingProducts.map((product, index) => (
              <motion.div
                key={product.id}
                style={{
                  flex: isMobile ? '0 0 240px' : isTablet ? '0 0 260px' : '0 0 280px',
                  background: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease',
                  scrollSnapAlign: 'start'
                }}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: isMobile ? -4 : -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
              >
                <div style={{ position: 'relative', height: isMobile ? '250px' : '300px', overflow: 'hidden' }}>
                  <EnhancedProductImage src={product.image} alt={product.name} />
                  <div style={{ 
                    position: 'absolute', 
                    top: isMobile ? '8px' : '12px', 
                    left: isMobile ? '8px' : '12px', 
                    display: 'flex', 
                    gap: '6px',
                    flexWrap: 'wrap',
                    maxWidth: '80%'
                  }}>
                    <span style={{
                      background: '#2563eb',
                      color: 'white',
                      padding: isMobile ? '2px 6px' : '4px 8px',
                      borderRadius: '9999px',
                      fontSize: isMobile ? '0.625rem' : '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.025em',
                      lineHeight: 1
                    }}>
                      {product.badge}
                    </span>
                    {product.originalPrice > product.price && (
                      <span style={{
                        background: '#ef4444',
                        color: 'white',
                        padding: isMobile ? '2px 6px' : '4px 8px',
                        borderRadius: '9999px',
                        fontSize: isMobile ? '0.625rem' : '0.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.025em',
                        lineHeight: 1
                      }}>
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    )}
                    {product.rating >= 4.5 && (
                      <span style={{
                        background: '#10b981',
                        color: 'white',
                        padding: isMobile ? '2px 6px' : '4px 8px',
                        borderRadius: '9999px',
                        fontSize: isMobile ? '0.625rem' : '0.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.025em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                        lineHeight: 1
                      }}>
                        <FaStar style={{ fontSize: isMobile ? '0.625rem' : '0.75rem' }} />
                        Top Rated
                      </span>
                    )}
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: isMobile ? '8px' : '12px',
                    right: isMobile ? '8px' : '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '1'}
                  onMouseLeave={(e) => e.target.style.opacity = '0'}
                  >
                    <button style={{
                      background: 'white',
                      borderRadius: '50%',
                      width: isMobile ? '32px' : '40px',
                      height: isMobile ? '32px' : '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      border: 'none',
                      cursor: 'pointer'
                    }}>
                      <FaHeart style={{ fontSize: isMobile ? '0.875rem' : '1rem' }} />
                    </button>
                    <button style={{
                      background: 'white',
                      borderRadius: '50%',
                      width: isMobile ? '32px' : '40px',
                      height: isMobile ? '32px' : '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      border: 'none',
                      cursor: 'pointer'
                    }}>
                      <FaShoppingCart style={{ fontSize: isMobile ? '0.875rem' : '1rem' }} />
                    </button>
                  </div>
                </div>
                
                <div style={{ padding: isMobile ? '12px' : '16px' }}>
                  <h3 style={{ 
                    fontSize: isMobile ? '0.9rem' : '1rem', 
                    fontWeight: 600, 
                    color: '#0f172a', 
                    marginBottom: '8px', 
                    lineHeight: 1.4 
                  }}>{product.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          style={{ 
                            fontSize: isMobile ? '0.75rem' : '0.875rem',
                            color: i < Math.floor(product.rating) ? '#f59e0b' : '#cbd5e1'
                          }}
                        />
                      ))}
                    </div>
                    <span style={{ 
                      fontSize: isMobile ? '0.625rem' : '0.75rem', 
                      color: '#64748b' 
                    }}>{product.rating} ({product.reviews})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ 
                      fontSize: isMobile ? '1.125rem' : '1.25rem', 
                      fontWeight: 700, 
                      color: '#0f172a' 
                    }}>{formatPrice(product.price)}</span>
                    {product.originalPrice > product.price && (
                      <span style={{ 
                        fontSize: isMobile ? '0.875rem' : '1rem', 
                        color: '#94a3b8', 
                        textDecoration: 'line-through' 
                      }}>{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Trust Badges */}
      <section style={{ padding: isMobile ? '60px 0' : '80px 0', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: isMobile ? '24px' : '32px' 
          }}>
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                style={{
                  textAlign: 'center',
                  padding: isMobile ? '20px' : '24px',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: isMobile ? '160px' : '200px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundImage: `url(${badge.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ transform: 'translateY(-2px)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
              >
                <div style={{
                  position: 'relative',
                  zIndex: 2,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  padding: isMobile ? '12px' : '16px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease'
                }}>
                  <badge.icon style={{ 
                    fontSize: isMobile ? '2.5rem' : '3rem', 
                    color: badge.color, 
                    marginBottom: isMobile ? '12px' : '16px' 
                  }} />
                  <h3 style={{ 
                    fontSize: isMobile ? '1.125rem' : '1.25rem', 
                    fontWeight: 600, 
                    color: '#0f172a', 
                    marginBottom: isMobile ? '6px' : '8px' 
                  }}>{badge.title}</h3>
                  <p style={{ 
                    color: '#64748b', 
                    fontSize: isMobile ? '0.8rem' : '0.875rem',
                    lineHeight: 1.5
                  }}>{badge.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={{ 
        padding: isMobile ? '60px 0' : '80px 0', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <div style={{ 
          maxWidth: isMobile ? '100%' : '600px', 
          margin: '0 auto', 
          padding: isMobile ? '0 16px' : '0 24px', 
          textAlign: 'center' 
        }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ 
              fontSize: isMobile ? '2rem' : isTablet ? '2.25rem' : '2.5rem', 
              fontWeight: 700, 
              marginBottom: isMobile ? '8px' : '12px', 
              color: 'white',
              lineHeight: 1.2
            }}>Stay in Style</h2>
            <p style={{ 
              fontSize: isMobile ? '1rem' : '1.125rem', 
              marginBottom: isMobile ? '24px' : '32px', 
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: 1.6
            }}>
              Get exclusive offers and be the first to know about new collections
            </p>
            <form style={{ 
              display: isMobile ? 'flex' : 'flex', 
              gap: isMobile ? '8px' : '12px', 
              maxWidth: isMobile ? '100%' : '500px', 
              margin: '0 auto',
              flexDirection: isMobile ? 'column' : 'row'
            }}>
              <input
                type="email"
                placeholder="Enter your email address"
                style={{
                  flex: 1,
                  padding: isMobile ? '14px 16px' : '16px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  color: 'white',
                  fontSize: isMobile ? '16px' : '1rem',
                  transition: 'all 0.3s ease',
                  width: isMobile ? '100%' : 'auto'
                }}
              />
              <button type="submit" style={{
                background: 'white',
                color: '#667eea',
                border: 'none',
                padding: isMobile ? '14px 20px' : '16px 24px',
                borderRadius: '8px',
                fontSize: isMobile ? '16px' : '16px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
                whiteSpace: 'nowrap',
                justifyContent: 'center',
                width: isMobile ? '100%' : 'auto'
              }}>
                Subscribe
                <FaArrowRight />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
