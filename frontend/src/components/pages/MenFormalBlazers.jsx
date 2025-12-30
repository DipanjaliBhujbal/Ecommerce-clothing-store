import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaUserTie } from 'react-icons/fa';
import '../styles/variables.css';
import './MenFormalBlazers.css';

const MenFormalBlazers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 12000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalBlazers = [
    {
      id: 1,
      name: "Single-Breasted Navy Blazer",
      price: 4999,
      originalPrice: 5999,
      rating: 4.8,
      reviews: 267,
      image: "/api/placeholder/300/400",
      badge: "EXECUTIVE PICK",
      material: "Wool Blend",
      fit: "Slim Fit",
      colors: ["Navy", "Charcoal", "Black"],
      sizes: ["38", "40", "42", "44", "46"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Classic single-breasted blazer perfect for boardroom presentations"
    },
    {
      id: 2,
      name: "Two-Piece Formal Suit",
      price: 8999,
      originalPrice: 10999,
      rating: 4.9,
      reviews: 189,
      image: "/api/placeholder/300/400",
      badge: "PREMIUM SUIT",
      material: "Pure Wool",
      fit: "Tailored Fit",
      colors: ["Navy", "Grey", "Black"],
      sizes: ["38", "40", "42", "44", "46", "48"],
      occasion: "Wedding & Formal",
      stock: "Medium",
      description: "Complete two-piece suit for the most formal occasions"
    },
    {
      id: 3,
      name: "Textured Office Blazer",
      price: 4499,
      originalPrice: 5499,
      rating: 4.6,
      reviews: 156,
      image: "/api/placeholder/300/400",
      badge: "OFFICE ESSENTIAL",
      material: "Textured Wool",
      fit: "Regular Fit",
      colors: ["Grey", "Blue", "Brown"],
      sizes: ["40", "42", "44", "46"],
      occasion: "Daily Office",
      stock: "High",
      description: "Sophisticated textured blazer for professional settings"
    },
    {
      id: 4,
      name: "Black Executive Blazer",
      price: 5499,
      originalPrice: 6499,
      rating: 4.7,
      reviews: 234,
      image: "/api/placeholder/300/400",
      badge: "WARDROBE STAPLE",
      material: "Premium Wool",
      fit: "Slim Fit",
      colors: ["Black", "Navy"],
      sizes: ["38", "40", "42", "44", "46"],
      occasion: "All Formal Events",
      stock: "High",
      description: "Essential black blazer for every formal wardrobe"
    },
    {
      id: 5,
      name: "Light Grey Summer Blazer",
      price: 3999,
      originalPrice: 4999,
      rating: 4.5,
      reviews: 98,
      image: "/api/placeholder/300/400",
      badge: "SUMMER COLLECTION",
      material: "Linen Blend",
      fit: "Unstructured Fit",
      colors: ["Light Grey", "Beige", "Light Blue"],
      sizes: ["38", "40", "42", "44"],
      occasion: "Business Casual",
      stock: "Medium",
      description: "Lightweight blazer perfect for warmer seasons"
    },
    {
      id: 6,
      name: "Double-Breasted Power Blazer",
      price: 6999,
      originalPrice: 7999,
      rating: 4.8,
      reviews: 143,
      image: "/api/placeholder/300/400",
      badge: "POWER DRESSING",
      material: "Wool Silk Blend",
      fit: "Structured Fit",
      colors: ["Navy", "Charcoal", "Black"],
      sizes: ["40", "42", "44", "46", "48"],
      occasion: "Executive Level",
      stock: "Low",
      description: "Commanding double-breasted design for executive presence"
    },
    {
      id: 7,
      name: "Brown Herringbone Blazer",
      price: 4799,
      originalPrice: 5799,
      rating: 4.6,
      reviews: 201,
      image: "/api/placeholder/300/400",
      badge: "CLASSIC PATTERN",
      material: "Herringbone Wool",
      fit: "Classic Fit",
      colors: ["Brown", "Tan", "Navy"],
      sizes: ["38", "40", "42", "44", "46"],
      occasion: "Business & Social",
      stock: "Medium",
      description: "Timeless herringbone pattern for versatile styling"
    },
    {
      id: 8,
      name: "Performance Travel Blazer",
      price: 5299,
      originalPrice: 6299,
      rating: 4.7,
      reviews: 178,
      image: "/api/placeholder/300/400",
      badge: "TRAVEL READY",
      material: "Performance Wool",
      fit: "Stretch Fit",
      colors: ["Navy", "Grey", "Black"],
      sizes: ["38", "40", "42", "44", "46"],
      occasion: "Business Travel",
      stock: "High",
      description: "Wrinkle-resistant performance blazer for frequent travelers"
    }
  ];

  const colors = ['Navy', 'Charcoal', 'Black', 'Grey', 'Blue', 'Brown', 'Beige', 'Light Blue', 'Light Grey', 'Tan'];
  const sizes = ['38', '40', '42', '44', '46', '48'];
  const fits = ['Slim Fit', 'Tailored Fit', 'Regular Fit', 'Unstructured Fit', 'Structured Fit', 'Classic Fit', 'Stretch Fit'];
  const fabrics = ['Wool Blend', 'Pure Wool', 'Textured Wool', 'Premium Wool', 'Linen Blend', 'Wool Silk Blend', 'Herringbone Wool', 'Performance Wool'];

  const filteredBlazers = formalBlazers.filter(blazer => {
    const matchesSearch = blazer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = blazer.price >= priceRange[0] && blazer.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && blazer.originalPrice > blazer.price) ||
      (selectedFilter === 'premium' && blazer.badge.includes('PREMIUM') || blazer.badge.includes('EXECUTIVE')) ||
      (selectedFilter === 'bestseller' && blazer.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'suit' && blazer.badge.includes('SUIT')) ||
      (selectedFilter === 'new' && blazer.badge.includes('NEW'));
    const matchesFit = selectedFit === 'all' || blazer.fit === selectedFit;
    const matchesFabric = selectedFabric === 'all' || blazer.material === selectedFabric;
    const matchesColor = selectedColor === 'all' || blazer.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || blazer.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesFit && matchesFabric && matchesColor && matchesSize;
  });

  const sortedBlazers = [...filteredBlazers].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'reviews') return b.reviews - a.reviews;
    return 0;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStockColor = (stock) => {
    switch(stock) {
      case 'High': return '#38a169';
      case 'Medium': return '#d69e2e';
      case 'Low': return '#e53e3e';
      default: return '#718096';
    }
  };

  return (
    <div className="men-formal-blazers">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Men's Blazers & Suits</h1>
            <p className="page-subtitle">
              Premium collection of blazers and suits crafted for executive presence. 
              From boardroom meetings to formal celebrations.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaUserTie className="stat-icon" />
                <span>80+ Executive Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Master Tailoring</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹3,999</span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Advanced Filters */}
      <section className="filters-section">
        <div className="filters-container">
          <div className="search-section">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search blazers and suits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="advanced-filters">
            <div className="filter-group">
              <h3>Fit</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedFit === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedFit('all')}
                >
                  All Fits
                </button>
                {fits.map(fit => (
                  <button 
                    key={fit}
                    className={`filter-option ${selectedFit === fit ? 'active' : ''}`}
                    onClick={() => setSelectedFit(fit)}
                  >
                    {fit}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Fabric</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedFabric === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedFabric('all')}
                >
                  All Fabrics
                </button>
                {fabrics.map(fabric => (
                  <button 
                    key={fabric}
                    className={`filter-option ${selectedFabric === fabric ? 'active' : ''}`}
                    onClick={() => setSelectedFabric(fabric)}
                  >
                    {fabric}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Color</h3>
              <div className="color-options">
                <button 
                  className={`color-option ${selectedColor === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedColor('all')}
                >
                  All Colors
                </button>
                {colors.map(color => (
                  <button 
                    key={color}
                    className={`color-option ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    style={{ 
                      backgroundColor: color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'charcoal' ? '#36454f' :
                                       color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'grey' ? '#6c757d' :
                                       color.toLowerCase() === 'blue' ? '#007bff' :
                                       color.toLowerCase() === 'brown' ? '#6f4e37' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                       color.toLowerCase() === 'light grey' ? '#d3d3d3' :
                                       color.toLowerCase() === 'tan' ? '#d2b48c' : '#28a745'
                    }}
                    title={color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Chest Size</h3>
              <div className="size-options">
                <button 
                  className={`size-option ${selectedSize === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('all')}
                >
                  All Sizes
                </button>
                {sizes.map(size => (
                  <button 
                    key={size}
                    className={`size-option ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}"
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="controls-section">
            <div className="filter-controls">
              <select 
                value={selectedFilter} 
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Products</option>
                <option value="sale">On Sale</option>
                <option value="premium">Premium</option>
                <option value="bestseller">Bestsellers</option>
                <option value="suit">Complete Suits</option>
                <option value="new">New Arrivals</option>
              </select>

              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>

            <div className="price-filter">
              <label>Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}</label>
              <input
                type="range"
                min="0"
                max="12000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="price-slider"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="products-header">
          <h2>Collection ({sortedBlazers.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedBlazers.map((blazer, index) => (
            <motion.div
              key={blazer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={blazer.image} 
                  alt={blazer.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {blazer.badge && (
                    <span className="badge badge-primary">{blazer.badge}</span>
                  )}
                  {blazer.originalPrice > blazer.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - blazer.price / blazer.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="stock-indicator" style={{ color: getStockColor(blazer.stock) }}>
                  {blazer.stock} Stock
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
                <h3 className="product-name">{blazer.name}</h3>
                <p className="product-description">{blazer.description}</p>
                
                <div className="product-details">
                  <span className="detail-item material-tag">{blazer.material}</span>
                  <span className="detail-item fit-tag">{blazer.fit}</span>
                  <span className="detail-item occasion-tag">{blazer.occasion}</span>
                </div>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(blazer.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{blazer.rating} ({blazer.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(blazer.price)}</span>
                  {blazer.originalPrice > blazer.price && (
                    <span className="original-price">{formatPrice(blazer.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {blazer.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'charcoal' ? '#36454f' :
                                           color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'blue' ? '#007bff' :
                                           color.toLowerCase() === 'brown' ? '#6f4e37' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                           color.toLowerCase() === 'light grey' ? '#d3d3d3' :
                                           color.toLowerCase() === 'tan' ? '#d2b48c' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {blazer.colors.length > 4 && (
                      <span className="more-colors">+{blazer.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Chest:</span>
                    {blazer.sizes.slice(0, 5).map((size, i) => (
                      <span key={i} className="size-tag">{size}"</span>
                    ))}
                  </div>
                </div>
                
                <button className="add-to-cart-btn">
                  <FaShoppingCart />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <FaTruck className="feature-icon" />
            <h3>Free Tailoring</h3>
            <p>Complimentary alterations for perfect fit</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Executive Pricing</h3>
            <p>Premium quality at accessible prices</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Master Craftsmanship</h3>
            <p>Expert tailoring with attention to detail</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Custom Fitting</h3>
            <p>Personalized measurements available</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenFormalBlazers;
