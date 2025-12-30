import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaUserTie } from 'react-icons/fa';
import '../styles/variables.css';
import './WomenFormalBlazers.css';

const WomenFormalBlazers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalBlazers = [
    {
      id: 1,
      name: "Tailored Women's Blazer",
      price: 3499,
      originalPrice: 4199,
      rating: 4.8,
      reviews: 267,
      image: "/api/placeholder/300/400",
      badge: "BEST SELLER",
      material: "Wool Blend",
      fit: "Tailored Fit",
      colors: ["Navy", "Black", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Elegant tailored blazer for professional women"
    },
    {
      id: 2,
      name: "Blazer and Pant Set",
      price: 6999,
      originalPrice: 8499,
      rating: 4.9,
      reviews: 189,
      image: "/api/placeholder/300/400",
      badge: "COORD SET",
      material: "Premium Wool",
      fit: "Coordinated Set",
      colors: ["Navy", "Black", "Charcoal"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Complete coordinated set for professional appearance"
    },
    {
      id: 3,
      name: "Long Formal Coat",
      price: 5999,
      originalPrice: 7299,
      rating: 4.6,
      reviews: 156,
      image: "/api/placeholder/300/400",
      badge: "ELEGANT",
      material: "Wool Cashmere",
      fit: "Long Line",
      colors: ["Black", "Camel", "Navy"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Formal Events",
      stock: "Low",
      description: "Sophisticated long coat for formal occasions"
    },
    {
      id: 4,
      name: "Structured Office Blazer",
      price: 3999,
      originalPrice: 4799,
      rating: 4.7,
      reviews: 234,
      image: "/api/placeholder/300/400",
      badge: "POWER DRESSING",
      material: "Polyester Wool",
      fit: "Structured Fit",
      colors: ["Black", "Grey", "Navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Leadership Role",
      stock: "High",
      description: "Power blazer designed for executive women"
    },
    {
      id: 5,
      name: "Lightweight Spring Blazer",
      price: 2799,
      originalPrice: 3499,
      rating: 4.5,
      reviews: 98,
      image: "/api/placeholder/300/400",
      badge: "SEASONAL",
      material: "Cotton Linen",
      fit: "Relaxed Fit",
      colors: ["Beige", "Light Blue", "Mint"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Spring Office",
      stock: "Medium",
      description: "Lightweight blazer perfect for spring season"
    },
    {
      id: 6,
      name: "Double-Breasted Blazer",
      price: 4499,
      originalPrice: 5299,
      rating: 4.8,
      reviews: 143,
      image: "/api/placeholder/300/400",
      badge: "CLASSIC STYLE",
      material: "Tweed Wool",
      fit: "Classic Fit",
      colors: ["Navy", "Grey", "Brown"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Traditional Office",
      stock: "Medium",
      description: "Classic double-breasted design for timeless style"
    },
    {
      id: 7,
      name: "Modern Crop Blazer",
      price: 3299,
      originalPrice: 3999,
      rating: 4.4,
      reviews: 201,
      image: "/api/placeholder/300/400",
      badge: "TRENDY",
      material: "Stretch Fabric",
      fit: "Crop Length",
      colors: ["Black", "Pink", "White"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Creative Office",
      stock: "High",
      description: "Modern crop blazer for contemporary professionals"
    },
    {
      id: 8,
      name: "Professional Velvet Blazer",
      price: 5299,
      originalPrice: 6299,
      rating: 4.7,
      reviews: 178,
      image: "/api/placeholder/300/400",
      badge: "LUXURY",
      material: "Velvet Blend",
      fit: "Slim Fit",
      colors: ["Burgundy", "Navy", "Black"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Evening Events",
      stock: "Low",
      description: "Luxurious velvet blazer for evening professional events"
    }
  ];

  const colors = ['Navy', 'Black', 'Grey', 'Charcoal', 'Camel', 'Beige', 'Light Blue', 'Mint', 'Brown', 'Pink', 'White', 'Burgundy'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const fits = ['Tailored Fit', 'Coordinated Set', 'Long Line', 'Structured Fit', 'Relaxed Fit', 'Classic Fit', 'Crop Length', 'Slim Fit'];
  const fabrics = ['Wool Blend', 'Premium Wool', 'Wool Cashmere', 'Polyester Wool', 'Cotton Linen', 'Tweed Wool', 'Stretch Fabric', 'Velvet Blend'];

  const filteredBlazers = formalBlazers.filter(blazer => {
    const matchesSearch = blazer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = blazer.price >= priceRange[0] && blazer.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && blazer.originalPrice > blazer.price) ||
      (selectedFilter === 'premium' && blazer.badge.includes('LUXURY') || blazer.badge.includes('PREMIUM')) ||
      (selectedFilter === 'bestseller' && blazer.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'coord' && blazer.badge.includes('COORD')) ||
      (selectedFilter === 'coat' && blazer.name.toLowerCase().includes('coat')) ||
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
    <div className="women-formal-blazers">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Women's Blazers & Co-ord Sets</h1>
            <p className="page-subtitle">
              Sophisticated collection of blazers and coordinated sets designed for the modern professional woman. 
              From boardroom presentations to formal celebrations.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaUserTie className="stat-icon" />
                <span>70+ Executive Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Perfect Tailoring</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹2,799</span>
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
                placeholder="Search blazers and sets..."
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
                                       color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'grey' ? '#6c757d' :
                                       color.toLowerCase() === 'charcoal' ? '#36454f' :
                                       color.toLowerCase() === 'camel' ? '#c19a6b' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                       color.toLowerCase() === 'mint' ? '#98ff98' :
                                       color.toLowerCase() === 'brown' ? '#6f4e37' :
                                       color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                       color.toLowerCase() === 'white' ? '#f8f9fa' :
                                       color.toLowerCase() === 'burgundy' ? '#800020' : '#28a745'
                    }}
                    title={color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Size</h3>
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
                    {size}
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
                <option value="coord">Co-ord Sets</option>
                <option value="coat">Long Coats</option>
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
                max="10000"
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
                                           color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'charcoal' ? '#36454f' :
                                           color.toLowerCase() === 'camel' ? '#c19a6b' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                           color.toLowerCase() === 'mint' ? '#98ff98' :
                                           color.toLowerCase() === 'brown' ? '#6f4e37' :
                                           color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                           color.toLowerCase() === 'white' ? '#f8f9fa' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {blazer.colors.length > 4 && (
                      <span className="more-colors">+{blazer.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Sizes:</span>
                    {blazer.sizes.slice(0, 5).map((size, i) => (
                      <span key={i} className="size-tag">{size}</span>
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
            <h3>Free Styling</h3>
            <p>Professional consultation for perfect look</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Premium Fabrics</h3>
            <p>Finest materials for lasting quality</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Executive Design</h3>
            <p>Curated for leadership professionals</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Custom Tailoring</h3>
            <p>Personalized fit available</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WomenFormalBlazers;
