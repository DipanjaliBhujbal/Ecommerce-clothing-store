import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaFilter, FaHeart, FaShoppingCart, FaStar, FaTruck, FaTag, FaArrowRight, FaChevronDown, FaTshirt, FaUserTie, FaShoePrints, FaBriefcase } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import '../styles/variables.css';
import './FormalCollection.css';

const FormalCollection = () => {
  const { addToCart, openCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedOccasion, setSelectedOccasion] = useState('all');

  const categories = [
    { id: 'men-shirts', name: "Men's Formal Shirts", icon: <FaTshirt />, count: 48 },
    { id: 'men-trousers', name: "Men's Formal Trousers", icon: <FaBriefcase />, count: 36 },
    { id: 'men-blazers', name: "Men's Blazers & Suits", icon: <FaUserTie />, count: 24 },
    { id: 'men-shoes', name: "Men's Formal Shoes", icon: <FaShoePrints />, count: 32 },
    { id: 'women-tops', name: "Women's Formal Tops", icon: <FaTshirt />, count: 42 },
    { id: 'women-pants', name: "Women's Formal Pants", icon: <FaBriefcase />, count: 28 },
    { id: 'women-blazers', name: "Women's Blazers", icon: <FaUserTie />, count: 18 },
    { id: 'women-shoes', name: "Women's Formal Footwear", icon: <FaShoePrints />, count: 26 }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Classic White Executive Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.8,
      reviews: 234,
      image: "/images/white-dress-shirt.svg",
      badge: "BEST SELLER",
      category: "men-shirts",
      material: "Egyptian Cotton",
      fit: "Slim Fit",
      occasion: "Office Essential"
    },
    {
      id: 2,
      name: "Tailored Navy Blazer",
      price: 4999,
      originalPrice: 5999,
      rating: 4.7,
      reviews: 156,
      image: "/images/business-suit.svg",
      badge: "EXECUTIVE PICK",
      category: "men-blazers",
      material: "Wool Blend",
      fit: "Regular Fit",
      occasion: "Business Meeting"
    },
    {
      id: 3,
      name: "Professional Oxford Shoes",
      price: 3299,
      originalPrice: 3999,
      rating: 4.6,
      reviews: 89,
      image: "/images/formal-shoes-enhanced.svg",
      badge: "PREMIUM",
      category: "men-shoes",
      material: "Genuine Leather",
      fit: "Standard Fit",
      occasion: "Corporate"
    },
    {
      id: 4,
      name: "Elegant Silk Blouse",
      price: 2499,
      originalPrice: 2999,
      rating: 4.9,
      reviews: 178,
      image: "/images/womens-formal-enhanced.svg",
      badge: "LUXURY",
      category: "women-tops",
      material: "Silk Blend",
      fit: "Slim Fit",
      occasion: "Office Essential"
    }
  ];

  const occasions = [
    { id: 'office', name: "Office Wear", description: "Daily professional attire" },
    { id: 'interview', name: "Interview Ready", description: "Make the perfect impression" },
    { id: 'business', name: "Business Meetings", description: "Executive presence" },
    { id: 'corporate', name: "Corporate Events", description: "Formal occasions" }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (product) => {
    try {
      // For products with sizes, use default first size
      const selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
      const selectedColor = product.colors && product.colors.length > 0 ? product.colors[0] : null;
      
      addToCart(product, {
        quantity: 1,
        selectedSize,
        selectedColor
      });
      
      // Show success message (you could use a toast notification here)
      alert(`${product.name} added to cart!`);
      openCart();
    } catch (error) {
      alert(error.message || 'Failed to add to cart');
    }
  };

  const filteredProducts = featuredProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesFit = selectedFit === 'all' || product.fit.toLowerCase().includes(selectedFit.toLowerCase());
    const matchesFabric = selectedFabric === 'all' || product.material.toLowerCase().includes(selectedFabric.toLowerCase());
    const matchesOccasion = selectedOccasion === 'all' || product.occasion.toLowerCase().includes(selectedOccasion.toLowerCase());
    
    return matchesCategory && matchesSearch && matchesPrice && matchesFit && matchesFabric && matchesOccasion;
  });

  return (
    <div className="formal-collection">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1 className="hero-title">Power Dressing for Professionals</h1>
            <p className="hero-subtitle">
              Elevate your corporate wardrobe with our premium formal collection. 
              Curated for executives, designed for success.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Premium Products</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Professionals Styled</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4.8★</span>
                <span className="stat-label">Average Rating</span>
              </div>
            </div>
            <div className="hero-actions">
              <button className="btn-primary">
                Shop Men's Collection
                <FaArrowRight />
              </button>
              <button className="btn-secondary">
                Shop Women's Collection
                <FaArrowRight />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="category-nav">
        <div className="nav-container">
          <div className="nav-header">
            <h2>Shop by Category</h2>
            <p>Find exactly what you need for your professional wardrobe</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.name}</h3>
                <span className="product-count">{category.count} Products</span>
                <div className="category-overlay">
                  <FaArrowRight />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="products-container">
          <div className="section-header">
            <h2>Featured Professional Wear</h2>
            <p>Handpicked essentials for the modern professional</p>
          </div>
          
          {/* Filters */}
          <div className="filters-bar">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search formal wear..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="filter-group">
              <select 
                value={selectedFit} 
                onChange={(e) => setSelectedFit(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Fits</option>
                <option value="slim">Slim Fit</option>
                <option value="regular">Regular Fit</option>
                <option value="classic">Classic Fit</option>
              </select>
              
              <select 
                value={selectedFabric} 
                onChange={(e) => setSelectedFabric(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Fabrics</option>
                <option value="cotton">Cotton</option>
                <option value="egyptian cotton">Egyptian Cotton</option>
                <option value="wool">Wool</option>
                <option value="silk">Silk</option>
                <option value="linen">Linen</option>
              </select>
              
              <select 
                value={selectedOccasion} 
                onChange={(e) => setSelectedOccasion(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Occasions</option>
                <option value="office">Office Essential</option>
                <option value="interview">Interview Ready</option>
                <option value="business">Business Meeting</option>
                <option value="corporate">Corporate Event</option>
              </select>
            </div>
            
            <div className="price-filter">
              <span>Up to {formatPrice(priceRange[1])}</span>
              <input
                type="range"
                min="0"
                max="15000"
                step="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="price-slider"
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="product-card"
                >
                  <div className="product-image-container">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-badges">
                      <span className="badge badge-primary">{product.badge}</span>
                      {product.originalPrice > product.price && (
                        <span className="badge badge-sale">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      )}
                    </div>
                    <div className="product-actions">
                      <button className="action-btn wishlist-btn">
                        <FaHeart />
                      </button>
                      <button className="action-btn cart-btn">
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>
                  
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-meta">
                      <span className="meta-item">{product.material}</span>
                      <span className="meta-item">{product.fit}</span>
                      <span className="meta-item occasion-badge">{product.occasion}</span>
                    </div>
                    <div className="product-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                          />
                        ))}
                      </div>
                      <span className="rating-text">{product.rating} ({product.reviews})</span>
                    </div>
                    <div className="product-price">
                      <span className="current-price">{formatPrice(product.price)}</span>
                      {product.originalPrice > product.price && (
                        <span className="original-price">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      <FaShoppingCart />
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Occasion Based Shopping */}
      <section className="occasion-section">
        <div className="occasion-container">
          <div className="section-header">
            <h2>Shop by Occasion</h2>
            <p>Perfect attire for every professional moment</p>
          </div>
          <div className="occasion-grid">
            {occasions.map((occasion, index) => (
              <motion.div
                key={occasion.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="occasion-card"
              >
                <div className="occasion-content">
                  <h3>{occasion.name}</h3>
                  <p>{occasion.description}</p>
                  <button className="occasion-btn">
                    Shop Now
                    <FaArrowRight />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-grid">
            <div className="feature-card">
              <FaTruck className="feature-icon" />
              <h3>Express Delivery</h3>
              <p>Get your professional wear delivered within 2-3 business days</p>
            </div>
            <div className="feature-card">
              <FaTag className="feature-icon" />
              <h3>Corporate Pricing</h3>
              <p>Special discounts for bulk corporate orders</p>
            </div>
            <div className="feature-card">
              <FaStar className="feature-icon" />
              <h3>Premium Quality</h3>
              <p>Curated from the finest fabrics for lasting comfort</p>
            </div>
            <div className="feature-card">
              <FaUserTie className="feature-icon" />
              <h3>Style Consultation</h3>
              <p>Free expert styling advice for your professional image</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FormalCollection;
