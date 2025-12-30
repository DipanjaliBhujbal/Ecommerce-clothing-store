import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaShoePrints } from 'react-icons/fa';
import '../styles/variables.css';
import './WomenFormalFootwear.css';

const WomenFormalFootwear = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalFootwear = [
    {
      id: 1,
      name: "Closed-Toe Office Heels",
      price: 2799,
      originalPrice: 3299,
      rating: 4.7,
      reviews: 267,
      image: "/api/placeholder/300/400",
      badge: "BEST SELLER",
      material: "Genuine Leather",
      style: "Closed-Toe Heels",
      colors: ["Black", "Nude", "Navy"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Daily Office",
      stock: "High",
      description: "Elegant closed-toe heels perfect for professional settings"
    },
    {
      id: 2,
      name: "Block Heels Comfort",
      price: 2499,
      originalPrice: 2999,
      rating: 4.6,
      reviews: 189,
      image: "/api/placeholder/300/400",
      badge: "COMFORT",
      material: "Synthetic Leather",
      style: "Block Heels",
      colors: ["Black", "Beige", "Brown"],
      sizes: ["36", "37", "38", "39", "40", "41"],
      occasion: "Long Workdays",
      stock: "High",
      description: "Comfortable block heels for all-day professional wear"
    },
    {
      id: 3,
      name: "Formal Loafers Women",
      price: 1999,
      originalPrice: 2499,
      rating: 4.5,
      reviews: 156,
      image: "/api/placeholder/300/400",
      badge: "CASUAL FRIDAY",
      material: "Leather",
      style: "Loafers",
      colors: ["Black", "Brown", "Tan"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Business Casual",
      stock: "Medium",
      description: "Stylish loafers for business casual environments"
    },
    {
      id: 4,
      name: "Kitten Heels Office",
      price: 2299,
      originalPrice: 2799,
      rating: 4.8,
      reviews: 234,
      image: "/api/placeholder/300/400",
      badge: "ELEGANT",
      material: "Patent Leather",
      style: "Kitten Heels",
      colors: ["Nude", "Black", "Silver"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Sophisticated kitten heels for executive presence"
    },
    {
      id: 5,
      name: "Wedge Formal Shoes",
      price: 2599,
      originalPrice: 3099,
      rating: 4.4,
      reviews: 98,
      image: "/api/placeholder/300/400",
      badge: "STABLE COMFORT",
      material: "Suede",
      style: "Wedge Heels",
      colors: ["Beige", "Black", "Navy"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Standing Jobs",
      stock: "High",
      description: "Stable wedge heels for professionals who stand all day"
    },
    {
      id: 6,
      name: "Pointed Toe Pumps",
      price: 2999,
      originalPrice: 3499,
      rating: 4.7,
      reviews: 143,
      image: "/api/placeholder/300/400",
      badge: "CLASSIC",
      material: "Premium Leather",
      style: "Pumps",
      colors: ["Black", "Red", "Nude"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Formal Events",
      stock: "Low",
      description: "Classic pointed toe pumps for formal professional events"
    },
    {
      id: 7,
      name: "Low Heel Work Shoes",
      price: 1899,
      originalPrice: 2299,
      rating: 4.6,
      reviews: 201,
      image: "/api/placeholder/300/400",
      badge: "PRACTICAL",
      material: "Synthetic",
      style: "Low Heels",
      colors: ["Black", "Navy", "Brown"],
      sizes: ["36", "37", "38", "39", "40", "41"],
      occasion: "Daily Comfort",
      stock: "High",
      description: "Practical low heels for comfortable daily wear"
    },
    {
      id: 8,
      name: "Formal Ankle Boots",
      price: 3299,
      originalPrice: 3799,
      rating: 4.5,
      reviews: 178,
      image: "/api/placeholder/300/400",
      badge: "WINTER READY",
      material: "Leather",
      style: "Ankle Boots",
      colors: ["Black", "Brown", "Grey"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Winter Office",
      stock: "Medium",
      description: "Stylish ankle boots for winter professional wear"
    }
  ];

  const colors = ['Black', 'Nude', 'Navy', 'Beige', 'Brown', 'Tan', 'Silver', 'Red', 'Grey'];
  const sizes = ['36', '37', '38', '39', '40', '41'];
  const styles = ['Closed-Toe Heels', 'Block Heels', 'Loafers', 'Kitten Heels', 'Wedge Heels', 'Pumps', 'Low Heels', 'Ankle Boots'];
  const materials = ['Genuine Leather', 'Synthetic Leather', 'Leather', 'Patent Leather', 'Suede', 'Premium Leather', 'Synthetic'];

  const filteredFootwear = formalFootwear.filter(shoe => {
    const matchesSearch = shoe.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = shoe.price >= priceRange[0] && shoe.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && shoe.originalPrice > shoe.price) ||
      (selectedFilter === 'premium' && shoe.badge.includes('PREMIUM') || shoe.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && shoe.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'comfort' && shoe.badge.includes('COMFORT')) ||
      (selectedFilter === 'heels' && shoe.style.toLowerCase().includes('heels')) ||
      (selectedFilter === 'flats' && !shoe.style.toLowerCase().includes('heels')) ||
      (selectedFilter === 'new' && shoe.badge.includes('NEW'));
    const matchesStyle = selectedStyle === 'all' || shoe.style === selectedStyle;
    const matchesMaterial = selectedMaterial === 'all' || shoe.material === selectedMaterial;
    const matchesColor = selectedColor === 'all' || shoe.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || shoe.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesStyle && matchesMaterial && matchesColor && matchesSize;
  });

  const sortedFootwear = [...filteredFootwear].sort((a, b) => {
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

  const getHeelHeightIndicator = (style) => {
    if (style.includes('Kitten') || style.includes('Low')) return 'Low';
    if (style.includes('Block') || style.includes('Wedge')) return 'Medium';
    if (style.includes('Closed-Toe') || style.includes('Pumps')) return 'High';
    return 'Low';
  };

  const getComfortRating = (style) => {
    if (style.includes('Loafers') || style.includes('Low') || style.includes('Block')) return 5;
    if (style.includes('Kitten') || style.includes('Wedge')) return 4;
    if (style.includes('Closed-Toe') || style.includes('Pumps')) return 3;
    return 4;
  };

  return (
    <div className="women-formal-footwear">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Women's Formal Footwear</h1>
            <p className="page-subtitle">
              Elegant collection of professional footwear designed for comfort and style. 
              From daily office wear to executive meetings.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaShoePrints className="stat-icon" />
                <span>50+ Professional Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Perfect Sizing</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹1,899</span>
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
                placeholder="Search formal footwear..."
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
                                       color.toLowerCase() === 'nude' ? '#e3c9a9' :
                                       color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'brown' ? '#6f4e37' :
                                       color.toLowerCase() === 'tan' ? '#d2b48c' :
                                       color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                       color.toLowerCase() === 'red' ? '#dc143c' :
                                       color.toLowerCase() === 'grey' ? '#6c757d' : '#28a745'
                    }}
                    title={color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Size (EU)</h3>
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
                <option value="heels">Heels Only</option>
                <option value="flats">Flats Only</option>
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
          <h2>Collection ({sortedFootwear.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedFootwear.map((shoe, index) => (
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
                
                <div className="footwear-specifics">
                  <div className="heel-indicator">
                    <span className="indicator-label">Heel Height:</span>
                    <span className="indicator-value">{getHeelHeightIndicator(shoe.style)}</span>
                  </div>
                  <div className="comfort-rating">
                    <span className="indicator-label">Comfort:</span>
                    <div className="comfort-stars">
                      {[...Array(5)].map((_, i) => (
                        <span 
                          key={i} 
                          className={`comfort-star ${i < getComfortRating(shoe.style) ? 'filled' : ''}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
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
                                           color.toLowerCase() === 'nude' ? '#e3c9a9' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'brown' ? '#6f4e37' :
                                           color.toLowerCase() === 'tan' ? '#d2b48c' :
                                           color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                           color.toLowerCase() === 'red' ? '#dc143c' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' : '#28a745'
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
            <h3>Free Size Exchange</h3>
            <p>Easy exchanges for perfect fit</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Comfort Guarantee</h3>
            <p>All-day comfort assured</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Professional Styles</h3>
            <p>Curated for workplace elegance</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Quality Materials</h3>
            <p>Premium leathers and fabrics</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WomenFormalFootwear;
