import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaUserTie } from 'react-icons/fa';
import '../styles/variables.css';
import './MenFormalTrousers.css';

const MenFormalTrousers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalTrousers = [
    {
      id: 1,
      name: "Tailored Fit Charcoal Trousers",
      price: 2499,
      originalPrice: 2999,
      rating: 4.7,
      reviews: 189,
      image: "/api/placeholder/300/400",
      badge: "BEST SELLER",
      material: "Wool Blend",
      fit: "Tailored Fit",
      colors: ["Charcoal Grey", "Navy", "Black"],
      sizes: ["30", "32", "34", "36", "38"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Premium wool blend trousers with perfect tailoring"
    },
    {
      id: 2,
      name: "Pleated Office Navy Pants",
      price: 2299,
      originalPrice: 2799,
      rating: 4.6,
      reviews: 156,
      image: "/api/placeholder/300/400",
      badge: "OFFICE ESSENTIAL",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["Navy", "Grey", "Black"],
      sizes: ["30", "32", "34", "36"],
      occasion: "Daily Office",
      stock: "High",
      description: "Classic pleated design for professional comfort"
    },
    {
      id: 3,
      name: "Stretch Formal Black Pants",
      price: 2799,
      originalPrice: 3299,
      rating: 4.8,
      reviews: 234,
      image: "/api/placeholder/300/400",
      badge: "PREMIUM",
      material: "Stretch Cotton",
      fit: "Slim Fit",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["30", "32", "34", "36", "38"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Modern stretch fabric for all-day comfort"
    },
    {
      id: 4,
      name: "Coffee Brown Formal Trousers",
      price: 1999,
      originalPrice: 2499,
      rating: 4.5,
      reviews: 98,
      image: "/api/placeholder/300/400",
      badge: "POPULAR",
      material: "Polyester Blend",
      fit: "Classic Fit",
      colors: ["Coffee Brown", "Tan", "Beige"],
      sizes: ["32", "34", "36", "38"],
      occasion: "Business Casual",
      stock: "High",
      description: "Versatile brown trousers for various occasions"
    },
    {
      id: 5,
      name: "Executive Grey Wool Trousers",
      price: 3499,
      originalPrice: 3999,
      rating: 4.9,
      reviews: 267,
      image: "/api/placeholder/300/400",
      badge: "LUXURY",
      material: "Pure Wool",
      fit: "Tailored Fit",
      colors: ["Light Grey", "Charcoal", "Navy"],
      sizes: ["30", "32", "34", "36", "38", "40"],
      occasion: "Boardroom",
      stock: "Low",
      description: "Luxurious pure wool for executive presence"
    },
    {
      id: 6,
      name: "Slim Fit Navy Blue Pants",
      price: 2599,
      originalPrice: 3099,
      rating: 4.6,
      reviews: 143,
      image: "/api/placeholder/300/400",
      badge: "MODERN FIT",
      material: "Wool Blend",
      fit: "Slim Fit",
      colors: ["Navy", "Black", "Grey"],
      sizes: ["30", "32", "34", "36"],
      occasion: "Modern Office",
      stock: "Medium",
      description: "Contemporary slim fit for modern professionals"
    },
    {
      id: 7,
      name: "Classic Black Formal Pants",
      price: 2199,
      originalPrice: 2699,
      rating: 4.7,
      reviews: 201,
      image: "/api/placeholder/300/400",
      badge: "WARDROBE STAPLE",
      material: "Cotton Polyester",
      fit: "Regular Fit",
      colors: ["Black", "Navy"],
      sizes: ["30", "32", "34", "36", "38"],
      occasion: "All Occasions",
      stock: "High",
      description: "Essential black trousers for every wardrobe"
    },
    {
      id: 8,
      name: "Performance Stretch Grey Pants",
      price: 2999,
      originalPrice: 3499,
      rating: 4.8,
      reviews: 178,
      image: "/api/placeholder/300/400",
      badge: "ACTIVE PROFESSIONAL",
      material: "Performance Blend",
      fit: "Athletic Fit",
      colors: ["Grey", "Navy", "Black"],
      sizes: ["30", "32", "34", "36", "38"],
      occasion: "Active Workday",
      stock: "Medium",
      description: "Advanced performance fabric for busy professionals"
    }
  ];

  const colors = ['Charcoal Grey', 'Navy', 'Black', 'Coffee Brown', 'Tan', 'Beige', 'Light Grey'];
  const sizes = ['30', '32', '34', '36', '38', '40'];
  const fits = ['Tailored Fit', 'Regular Fit', 'Slim Fit', 'Classic Fit', 'Athletic Fit'];
  const fabrics = ['Wool Blend', 'Cotton Blend', 'Stretch Cotton', 'Polyester Blend', 'Pure Wool', 'Cotton Polyester', 'Performance Blend'];

  const filteredTrousers = formalTrousers.filter(trouser => {
    const matchesSearch = trouser.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = trouser.price >= priceRange[0] && trouser.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && trouser.originalPrice > trouser.price) ||
      (selectedFilter === 'premium' && trouser.badge.includes('PREMIUM') || trouser.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && trouser.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'new' && trouser.badge.includes('NEW'));
    const matchesFit = selectedFit === 'all' || trouser.fit === selectedFit;
    const matchesFabric = selectedFabric === 'all' || trouser.material === selectedFabric;
    const matchesColor = selectedColor === 'all' || trouser.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || trouser.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesFit && matchesFabric && matchesColor && matchesSize;
  });

  const sortedTrousers = [...filteredTrousers].sort((a, b) => {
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
    <div className="men-formal-trousers">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Men's Formal Trousers</h1>
            <p className="page-subtitle">
              Sophisticated collection of formal trousers crafted for the discerning professional. 
              From boardroom presentations to client meetings.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaUserTie className="stat-icon" />
                <span>150+ Premium Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Precision Tailored</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹1,999</span>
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
                placeholder="Search formal trousers..."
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
                      backgroundColor: color.toLowerCase() === 'charcoal grey' ? '#36454f' : 
                                       color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'coffee brown' ? '#6f4e37' :
                                       color.toLowerCase() === 'tan' ? '#d2b48c' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'light grey' ? '#d3d3d3' : '#28a745'
                    }}
                    title={color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Waist Size</h3>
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
                max="6000"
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
          <h2>Collection ({sortedTrousers.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedTrousers.map((trouser, index) => (
            <motion.div
              key={trouser.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={trouser.image} 
                  alt={trouser.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {trouser.badge && (
                    <span className="badge badge-primary">{trouser.badge}</span>
                  )}
                  {trouser.originalPrice > trouser.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - trouser.price / trouser.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="stock-indicator" style={{ color: getStockColor(trouser.stock) }}>
                  {trouser.stock} Stock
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
                <h3 className="product-name">{trouser.name}</h3>
                <p className="product-description">{trouser.description}</p>
                
                <div className="product-details">
                  <span className="detail-item material-tag">{trouser.material}</span>
                  <span className="detail-item fit-tag">{trouser.fit}</span>
                  <span className="detail-item occasion-tag">{trouser.occasion}</span>
                </div>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(trouser.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{trouser.rating} ({trouser.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(trouser.price)}</span>
                  {trouser.originalPrice > trouser.price && (
                    <span className="original-price">{formatPrice(trouser.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {trouser.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'charcoal grey' ? '#36454f' : 
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'coffee brown' ? '#6f4e37' :
                                           color.toLowerCase() === 'tan' ? '#d2b48c' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'light grey' ? '#d3d3d3' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {trouser.colors.length > 4 && (
                      <span className="more-colors">+{trouser.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Waist:</span>
                    {trouser.sizes.slice(0, 5).map((size, i) => (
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
            <h3>Free Alterations</h3>
            <p>Complimentary tailoring on all purchases</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Best Prices</h3>
            <p>Premium quality at competitive prices</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Premium Fabrics</h3>
            <p>Curated from finest textile mills</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Perfect Fit</h3>
            <p>Expert tailoring for perfect silhouette</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenFormalTrousers;
