import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaUserTie } from 'react-icons/fa';
import '../styles/variables.css';
import './WomenFormalPants.css';

const WomenFormalPants = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalPants = [
    {
      id: 1,
      name: "High-Waist Formal Trousers",
      price: 2299,
      originalPrice: 2799,
      rating: 4.7,
      reviews: 234,
      image: "/api/placeholder/300/400",
      badge: "BEST SELLER",
      material: "Polyester Blend",
      fit: "High Waist",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Elegant high-waist trousers for professional look"
    },
    {
      id: 2,
      name: "Classic Pencil Skirt",
      price: 1899,
      originalPrice: 2299,
      rating: 4.8,
      reviews: 189,
      image: "/api/placeholder/300/400",
      badge: "OFFICE STAPLE",
      material: "Wool Blend",
      fit: "Pencil Fit",
      colors: ["Black", "Navy", "Charcoal"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Business Meeting",
      stock: "Medium",
      description: "Timeless pencil skirt for sophisticated styling"
    },
    {
      id: 3,
      name: "Straight-Fit Office Pants",
      price: 1999,
      originalPrice: 2499,
      rating: 4.6,
      reviews: 156,
      image: "/api/placeholder/300/400",
      badge: "DAILY COMFORT",
      material: "Cotton Blend",
      fit: "Straight Fit",
      colors: ["Black", "Grey", "Beige"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Daily Office",
      stock: "High",
      description: "Comfortable straight-fit pants for all-day wear"
    },
    {
      id: 4,
      name: "A-Line Formal Skirt",
      price: 1699,
      originalPrice: 2099,
      rating: 4.5,
      reviews: 98,
      image: "/api/placeholder/300/400",
      badge: "ELEGANT",
      material: "Polyester",
      fit: "A-Line",
      colors: ["Black", "Navy", "Burgundy"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Business Casual",
      stock: "High",
      description: "Flattering A-line skirt for professional settings"
    },
    {
      id: 5,
      name: "Tailored Dress Pants",
      price: 2799,
      originalPrice: 3299,
      rating: 4.9,
      reviews: 267,
      image: "/api/placeholder/300/400",
      badge: "PREMIUM",
      material: "Wool",
      fit: "Tailored Fit",
      colors: ["Charcoal", "Black", "Navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Executive Meeting",
      stock: "Low",
      description: "Premium wool dress pants for executive presence"
    },
    {
      id: 6,
      name: "Slim-Fit Professional Pants",
      price: 2499,
      originalPrice: 2999,
      rating: 4.6,
      reviews: 143,
      image: "/api/placeholder/300/400",
      badge: "MODERN FIT",
      material: "Stretch Fabric",
      fit: "Slim Fit",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Modern Office",
      stock: "Medium",
      description: "Contemporary slim-fit with stretch comfort"
    },
    {
      id: 7,
      name: "Pleated Formal Trousers",
      price: 2599,
      originalPrice: 3099,
      rating: 4.7,
      reviews: 201,
      image: "/api/placeholder/300/400",
      badge: "CLASSIC STYLE",
      material: "Polyester Wool",
      fit: "Pleated Fit",
      colors: ["Beige", "Grey", "Black"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Traditional Office",
      stock: "Medium",
      description: "Classic pleated design for traditional professional look"
    },
    {
      id: 8,
      name: "Midi Formal Skirt",
      price: 1799,
      originalPrice: 2199,
      rating: 4.4,
      reviews: 178,
      image: "/api/placeholder/300/400",
      badge: "VERSATILE",
      material: "Cotton Polyester",
      fit: "Midi Length",
      colors: ["Black", "Navy", "Brown"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Creative Office",
      stock: "High",
      description: "Versatile midi skirt for creative professional environments"
    }
  ];

  const colors = ['Black', 'Navy', 'Grey', 'Beige', 'Charcoal', 'Burgundy', 'Brown'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const fits = ['High Waist', 'Pencil Fit', 'Straight Fit', 'A-Line', 'Tailored Fit', 'Slim Fit', 'Pleated Fit', 'Midi Length'];
  const fabrics = ['Polyester Blend', 'Wool Blend', 'Cotton Blend', 'Polyester', 'Wool', 'Stretch Fabric', 'Polyester Wool', 'Cotton Polyester'];

  const filteredPants = formalPants.filter(pant => {
    const matchesSearch = pant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = pant.price >= priceRange[0] && pant.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && pant.originalPrice > pant.price) ||
      (selectedFilter === 'premium' && pant.badge.includes('PREMIUM')) ||
      (selectedFilter === 'bestseller' && pant.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'skirt' && pant.name.toLowerCase().includes('skirt')) ||
      (selectedFilter === 'pants' && pant.name.toLowerCase().includes('pants')) ||
      (selectedFilter === 'new' && pant.badge.includes('NEW'));
    const matchesFit = selectedFit === 'all' || pant.fit === selectedFit;
    const matchesFabric = selectedFabric === 'all' || pant.material === selectedFabric;
    const matchesColor = selectedColor === 'all' || pant.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || pant.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesFit && matchesFabric && matchesColor && matchesSize;
  });

  const sortedPants = [...filteredPants].sort((a, b) => {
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
    <div className="women-formal-pants">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Women's Formal Pants & Skirts</h1>
            <p className="page-subtitle">
              Sophisticated collection of professional bottoms designed for the modern woman. 
              From tailored trousers to elegant skirts for every professional setting.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaUserTie className="stat-icon" />
                <span>90+ Professional Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Perfect Tailoring</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹1,699</span>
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
                placeholder="Search formal pants and skirts..."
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
                      backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'grey' ? '#6c757d' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'charcoal' ? '#36454f' :
                                       color.toLowerCase() === 'burgundy' ? '#800020' :
                                       color.toLowerCase() === 'brown' ? '#6f4e37' : '#28a745'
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
                <option value="pants">Pants Only</option>
                <option value="skirt">Skirts Only</option>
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
                max="5000"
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
          <h2>Collection ({sortedPants.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedPants.map((pant, index) => (
            <motion.div
              key={pant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={pant.image} 
                  alt={pant.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {pant.badge && (
                    <span className="badge badge-primary">{pant.badge}</span>
                  )}
                  {pant.originalPrice > pant.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - pant.price / pant.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="stock-indicator" style={{ color: getStockColor(pant.stock) }}>
                  {pant.stock} Stock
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
                <h3 className="product-name">{pant.name}</h3>
                <p className="product-description">{pant.description}</p>
                
                <div className="product-details">
                  <span className="detail-item material-tag">{pant.material}</span>
                  <span className="detail-item fit-tag">{pant.fit}</span>
                  <span className="detail-item occasion-tag">{pant.occasion}</span>
                </div>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(pant.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{pant.rating} ({pant.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(pant.price)}</span>
                  {pant.originalPrice > pant.price && (
                    <span className="original-price">{formatPrice(pant.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {pant.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'charcoal' ? '#36454f' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' :
                                           color.toLowerCase() === 'brown' ? '#6f4e37' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {pant.colors.length > 4 && (
                      <span className="more-colors">+{pant.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Sizes:</span>
                    {pant.sizes.slice(0, 5).map((size, i) => (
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
            <h3>Free Alterations</h3>
            <p>Complimentary tailoring for perfect fit</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Comfort Fabrics</h3>
            <p>Breathable materials for all-day comfort</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Professional Styles</h3>
            <p>Curated for modern professional women</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Flattering Fits</h3>
            <p>Designed to enhance confidence</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WomenFormalPants;
