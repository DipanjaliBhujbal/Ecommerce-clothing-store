import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaShoePrints } from 'react-icons/fa';
import '../styles/variables.css';
import './MenFormalShoes.css';

const MenFormalShoes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 8000]);
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalShoes = [
    {
      id: 1,
      name: "Classic Oxford Leather Shoes",
      price: 3299,
      originalPrice: 3999,
      rating: 4.8,
      reviews: 267,
      image: "/api/placeholder/300/400",
      badge: "BEST SELLER",
      material: "Genuine Leather",
      style: "Oxford",
      colors: ["Black", "Brown", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Timeless Oxford shoes crafted from premium leather"
    },
    {
      id: 2,
      name: "Derby Formal Shoes",
      price: 2799,
      originalPrice: 3299,
      rating: 4.6,
      reviews: 189,
      image: "/api/placeholder/300/400",
      badge: "OFFICE ESSENTIAL",
      material: "Leather",
      style: "Derby",
      colors: ["Black", "Brown", "Tan"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      occasion: "Daily Office",
      stock: "High",
      description: "Comfortable Derby shoes perfect for daily wear"
    },
    {
      id: 3,
      name: "Monk Strap Formal Shoes",
      price: 4299,
      originalPrice: 4999,
      rating: 4.7,
      reviews: 156,
      image: "/api/placeholder/300/400",
      badge: "PREMIUM",
      material: "Full Grain Leather",
      style: "Monk Strap",
      colors: ["Black", "Brown", "Oxblood"],
      sizes: ["7", "8", "9", "10", "11"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Sophisticated monk strap design for formal occasions"
    },
    {
      id: 4,
      name: "Loafers Formal Shoes",
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 98,
      image: "/api/placeholder/300/400",
      badge: "COMFORT",
      material: "Suede Leather",
      style: "Loafers",
      colors: ["Brown", "Black", "Navy"],
      sizes: ["7", "8", "9", "10", "11"],
      occasion: "Business Casual",
      stock: "High",
      description: "Comfortable loafers for business casual settings"
    },
    {
      id: 5,
      name: "Cap Toe Oxford Shoes",
      price: 3599,
      originalPrice: 4199,
      rating: 4.8,
      reviews: 234,
      image: "/api/placeholder/300/400",
      badge: "EXECUTIVE",
      material: "Patent Leather",
      style: "Oxford",
      colors: ["Black", "Brown"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      occasion: "Formal Events",
      stock: "Medium",
      description: "Elegant cap toe design for formal elegance"
    },
    {
      id: 6,
      name: "Wingtip Brogue Shoes",
      price: 3899,
      originalPrice: 4499,
      rating: 4.6,
      reviews: 143,
      image: "/api/placeholder/300/400",
      badge: "CLASSIC",
      material: "Calfskin Leather",
      style: "Brogue",
      colors: ["Brown", "Tan", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11"],
      occasion: "Business & Social",
      stock: "Medium",
      description: "Traditional wingtip brogue with detailed craftsmanship"
    },
    {
      id: 7,
      name: "Wholecut Dress Shoes",
      price: 4999,
      originalPrice: 5999,
      rating: 4.9,
      reviews: 201,
      image: "/api/placeholder/300/400",
      badge: "LUXURY",
      material: "Italian Leather",
      style: "Wholecut",
      colors: ["Black", "Brown"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      occasion: "Black Tie Events",
      stock: "Low",
      description: "Luxurious wholecut design for the most formal occasions"
    },
    {
      id: 8,
      name: "Slip-On Formal Shoes",
      price: 2299,
      originalPrice: 2799,
      rating: 4.4,
      reviews: 178,
      image: "/api/placeholder/300/400",
      badge: "CONVENIENT",
      material: "Synthetic Leather",
      style: "Slip-On",
      colors: ["Black", "Brown", "Navy"],
      sizes: ["7", "8", "9", "10", "11"],
      occasion: "Quick Office",
      stock: "High",
      description: "Easy slip-on design for busy professionals"
    }
  ];

  const colors = ['Black', 'Brown', 'Burgundy', 'Tan', 'Oxblood', 'Navy'];
  const sizes = ['7', '8', '9', '10', '11', '12'];
  const styles = ['Oxford', 'Derby', 'Monk Strap', 'Loafers', 'Brogue', 'Wholecut', 'Slip-On'];
  const materials = ['Genuine Leather', 'Leather', 'Full Grain Leather', 'Suede Leather', 'Patent Leather', 'Calfskin Leather', 'Italian Leather', 'Synthetic Leather'];

  const filteredShoes = formalShoes.filter(shoe => {
    const matchesSearch = shoe.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = shoe.price >= priceRange[0] && shoe.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && shoe.originalPrice > shoe.price) ||
      (selectedFilter === 'premium' && shoe.badge.includes('PREMIUM') || shoe.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && shoe.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'comfort' && shoe.badge.includes('COMFORT')) ||
      (selectedFilter === 'new' && shoe.badge.includes('NEW'));
    const matchesStyle = selectedStyle === 'all' || shoe.style === selectedStyle;
    const matchesMaterial = selectedMaterial === 'all' || shoe.material === selectedMaterial;
    const matchesColor = selectedColor === 'all' || shoe.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || shoe.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesStyle && matchesMaterial && matchesColor && matchesSize;
  });

  const sortedShoes = [...filteredShoes].sort((a, b) => {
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
    <div className="men-formal-shoes">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Men's Formal Shoes</h1>
            <p className="page-subtitle">
              Premium collection of formal footwear crafted for distinguished professionals. 
              From boardroom presentations to formal celebrations.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaShoePrints className="stat-icon" />
                <span>60+ Premium Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Perfect Sizing</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹2,299</span>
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
                placeholder="Search formal shoes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="advanced-filters">
            <div className="filter-group">
              <h3>Style</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedStyle === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedStyle('all')}
                >
                  All Styles
                </button>
                {styles.map(style => (
                  <button 
                    key={style}
                    className={`filter-option ${selectedStyle === style ? 'active' : ''}`}
                    onClick={() => setSelectedStyle(style)}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Material</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedMaterial === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedMaterial('all')}
                >
                  All Materials
                </button>
                {materials.map(material => (
                  <button 
                    key={material}
                    className={`filter-option ${selectedMaterial === material ? 'active' : ''}`}
                    onClick={() => setSelectedMaterial(material)}
                  >
                    {material}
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
                      backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'brown' ? '#6f4e37' :
                                       color.toLowerCase() === 'burgundy' ? '#800020' :
                                       color.toLowerCase() === 'tan' ? '#d2b48c' :
                                       color.toLowerCase() === 'oxblood' ? '#8b0000' :
                                       color.toLowerCase() === 'navy' ? '#001f3f' : '#28a745'
                    }}
                    title={color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Shoe Size (UK)</h3>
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
                <option value="comfort">Comfort</option>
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
                max="8000"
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
          <h2>Collection ({sortedShoes.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedShoes.map((shoe, index) => (
            <motion.div
              key={shoe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={shoe.image} 
                  alt={shoe.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {shoe.badge && (
                    <span className="badge badge-primary">{shoe.badge}</span>
                  )}
                  {shoe.originalPrice > shoe.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - shoe.price / shoe.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="stock-indicator" style={{ color: getStockColor(shoe.stock) }}>
                  {shoe.stock} Stock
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
                <h3 className="product-name">{shoe.name}</h3>
                <p className="product-description">{shoe.description}</p>
                
                <div className="product-details">
                  <span className="detail-item material-tag">{shoe.material}</span>
                  <span className="detail-item style-tag">{shoe.style}</span>
                  <span className="detail-item occasion-tag">{shoe.occasion}</span>
                </div>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(shoe.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{shoe.rating} ({shoe.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(shoe.price)}</span>
                  {shoe.originalPrice > shoe.price && (
                    <span className="original-price">{formatPrice(shoe.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {shoe.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'brown' ? '#6f4e37' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' :
                                           color.toLowerCase() === 'tan' ? '#d2b48c' :
                                           color.toLowerCase() === 'oxblood' ? '#8b0000' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {shoe.colors.length > 4 && (
                      <span className="more-colors">+{shoe.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Sizes:</span>
                    {shoe.sizes.slice(0, 5).map((size, i) => (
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
            <h3>Free Sizing Support</h3>
            <p>Expert guidance for perfect fit</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Premium Leather</h3>
            <p>Finest quality materials</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Expert Craftsmanship</h3>
            <p>Handcrafted with precision</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Comfort Guarantee</h3>
            <p>All-day comfort assured</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenFormalShoes;
