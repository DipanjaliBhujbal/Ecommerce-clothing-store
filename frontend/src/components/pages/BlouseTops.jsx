import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaFemale } from 'react-icons/fa';
import '../styles/variables.css';
import './BlouseTops.css';
import womensFormal from '../../utils/images/womens-formal.svg';
import productImage2 from '../../utils/images/0206_w_polo_plp_c01_img.webp';
import productImage3 from '../../utils/images/1228_w_polo_plp_c01_img.jpg';
import productImage5 from '../../utils/images/s7-1485221_lifestyle.webp';
import productImage6 from '../../utils/images/s7-1501060_lifestyle.webp';

const BlouseTops = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 8000]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blouseTops = [
    {
      id: 1,
      name: "Elegant Silk Blouse",
      price: 3999,
      originalPrice: 4999,
      rating: 4.7,
      reviews: 89,
      image: womensFormal,
      badge: "Premium",
      material: "Pure Silk",
      fit: "Slim Fit",
      colors: ["Ivory", "Navy", "Black"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "blouse"
    },
    {
      id: 2,
      name: "Professional Cotton Top",
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 124,
      image: productImage2,
      badge: "Bestseller",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["White", "Blue", "Pink", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      category: "top"
    },
    {
      id: 3,
      name: "Modern Office Blouse",
      price: 3299,
      originalPrice: 3899,
      rating: 4.6,
      reviews: 67,
      image: productImage3,
      badge: "New",
      material: "Polyester Blend",
      fit: "Tailored Fit",
      colors: ["White", "Light Blue", "Lavender"],
      sizes: ["S", "M", "L", "XL"],
      category: "blouse"
    },
    {
      id: 4,
      name: "Casual Chic Top",
      price: 1999,
      originalPrice: 2499,
      rating: 4.4,
      reviews: 156,
      image: productImage5,
      badge: "Sale",
      material: "Rayon",
      fit: "Relaxed Fit",
      colors: ["Coral", "Mint", "Yellow"],
      sizes: ["XS", "S", "M", "L"],
      category: "top"
    },
    {
      id: 5,
      name: "Luxury Evening Blouse",
      price: 5999,
      originalPrice: 7499,
      rating: 4.8,
      reviews: 203,
      image: productImage6,
      badge: "Luxury",
      material: "Silk Satin",
      fit: "Elegant Fit",
      colors: ["Black", "Red", "Gold"],
      sizes: ["S", "M", "L"],
      category: "blouse"
    },
    {
      id: 6,
      name: "Business Casual Top",
      price: 2799,
      originalPrice: 3299,
      rating: 4.5,
      reviews: 92,
      image: womensFormal,
      badge: "Popular",
      material: "Cotton Poplin",
      fit: "Classic Fit",
      colors: ["White", "Navy", "Beige"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "top"
    },
    {
      id: 7,
      name: "Floral Print Blouse",
      price: 3499,
      originalPrice: 4199,
      rating: 4.6,
      reviews: 78,
      image: productImage2,
      badge: "Trending",
      material: "Viscose",
      fit: "Flowy Fit",
      colors: ["Floral", "Pastel", "Monochrome"],
      sizes: ["S", "M", "L", "XL"],
      category: "blouse"
    },
    {
      id: 8,
      name: "Minimalist Office Top",
      price: 2299,
      originalPrice: 2799,
      rating: 4.3,
      reviews: 145,
      image: productImage3,
      badge: "Essential",
      material: "Modal",
      fit: "Slim Fit",
      colors: ["White", "Black", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "top"
    }
  ];

  const filteredProducts = blouseTops.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && product.originalPrice > product.price) ||
      (selectedFilter === 'premium' && product.badge === 'Premium') ||
      (selectedFilter === 'new' && product.badge === 'New');
    
    return matchesSearch && matchesPrice && matchesCategory && matchesFilter;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="blouse-tops-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="header-icon"
          >
            <FaFemale />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-title"
          >
            Blouse & Tops
          </motion.h1>
          <p className="page-subtitle">
            Discover our elegant collection of blouses and tops designed for the modern woman
          </p>
        </div>
      </header>

      {/* Category Tabs */}
      <section className="category-tabs">
        <div className="tabs-container">
          {['all', 'blouse', 'top'].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`tab-btn ${selectedCategory === category ? 'active' : ''}`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Filters and Search */}
      <section className="filters-section">
        <div className="filters-container">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search blouses and tops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-controls">
            <select 
              value={selectedFilter} 
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Products</option>
              <option value="sale">On Sale</option>
              <option value="premium">Premium</option>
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
              <option value="name">Name: A-Z</option>
            </select>
          </div>
        </div>

        <div className="price-filter">
          <label>Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}</label>
          <input
            type="range"
            min="0"
            max="8000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="price-slider"
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="products-grid">
          {sortedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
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
                  {product.badge && (
                    <span className="badge badge-primary">{product.badge}</span>
                  )}
                  {product.originalPrice > product.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                  <span className="badge badge-category">{product.category}</span>
                </div>
                <div className="product-actions">
                  <button className="action-btn">
                    <FaHeart />
                  </button>
                  <button className="action-btn">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>
              
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-details">
                  <span className="detail-item">{product.material}</span>
                  <span className="detail-item">{product.fit}</span>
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
                <div className="product-options">
                  <div className="color-options">
                    {product.colors.slice(0, 3).map((color, i) => (
                      <span key={i} className="color-dot" style={{ 
                        backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                         color.toLowerCase() === 'black' ? '#000000' :
                                         color.toLowerCase() === 'navy' ? '#001f3f' :
                                         color.toLowerCase() === 'blue' ? '#007bff' :
                                         color.toLowerCase() === 'pink' ? '#e83e8c' :
                                         color.toLowerCase() === 'red' ? '#dc3545' :
                                         color.toLowerCase() === 'gold' ? '#ffc107' :
                                         color.toLowerCase() === 'coral' ? '#ff7f50' :
                                         color.toLowerCase() === 'mint' ? '#98fb98' :
                                         color.toLowerCase() === 'yellow' ? '#ffff00' :
                                         color.toLowerCase() === 'lavender' ? '#e6e6fa' :
                                         color.toLowerCase() === 'beige' ? '#f5f5dc' :
                                         color.toLowerCase() === 'ivory' ? '#fffff0' :
                                         color.toLowerCase() === 'grey' ? '#6c757d' : '#28a745'
                      }} title={color}></span>
                    ))}
                    {product.colors.length > 3 && (
                      <span className="more-colors">+{product.colors.length - 3}</span>
                    )}
                  </div>
                  <div className="size-options">
                    <span className="size-label">Sizes:</span>
                    {product.sizes.slice(0, 4).map((size, i) => (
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
            <FaFemale className="feature-icon" />
            <h3>Women's Collection</h3>
            <p>Curated for the modern woman</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Best Prices</h3>
            <p>Competitive pricing guaranteed</p>
          </div>
          <div className="feature-card">
            <FaTruck className="feature-icon" />
            <h3>Fast Delivery</h3>
            <p>Quick shipping nationwide</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlouseTops;
