import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck } from 'react-icons/fa';
import '../styles/variables.css';
import './BusinessShirts.css';
import whiteDressShirt from '../../utils/images/white-dress-shirt.svg';
import productImage2 from '../../utils/images/0206_w_polo_plp_c01_img.webp';
import productImage3 from '../../utils/images/1228_w_polo_plp_c01_img.jpg';
import productImage5 from '../../utils/images/s7-1485221_lifestyle.webp';

const BusinessShirts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const businessShirts = [
    {
      id: 1,
      name: "Classic White Dress Shirt",
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 67,
      image: whiteDressShirt,
      badge: "Bestseller",
      material: "100% Cotton",
      fit: "Slim Fit",
      colors: ["White", "Blue", "Pink"],
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 2,
      name: "Premium Oxford Shirt",
      price: 3299,
      originalPrice: 3999,
      rating: 4.7,
      reviews: 89,
      image: productImage2,
      badge: "Premium",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["White", "Light Blue", "Navy"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 3,
      name: "Executive Business Shirt",
      price: 2899,
      originalPrice: 3499,
      rating: 4.6,
      reviews: 124,
      image: productImage3,
      badge: "New",
      material: "Egyptian Cotton",
      fit: "Slim Fit",
      colors: ["White", "Blue", "Grey"],
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 4,
      name: "Formal Pinpoint Shirt",
      price: 2199,
      originalPrice: 2699,
      rating: 4.4,
      reviews: 56,
      image: productImage5,
      badge: "Sale",
      material: "Cotton Poplin",
      fit: "Classic Fit",
      colors: ["White", "Light Blue"],
      sizes: ["M", "L", "XL"]
    },
    {
      id: 5,
      name: "Luxury Dress Shirt",
      price: 4999,
      originalPrice: 5999,
      rating: 4.8,
      reviews: 203,
      image: whiteDressShirt,
      badge: "Luxury",
      material: "Silk Blend",
      fit: "Slim Fit",
      colors: ["White", "Black", "Navy"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 6,
      name: "Performance Business Shirt",
      price: 2799,
      originalPrice: 3299,
      rating: 4.5,
      reviews: 92,
      image: productImage2,
      badge: "Popular",
      material: "Performance Cotton",
      fit: "Athletic Fit",
      colors: ["White", "Blue", "Grey"],
      sizes: ["S", "M", "L", "XL", "XXL"]
    }
  ];

  const filteredShirts = businessShirts.filter(shirt => {
    const matchesSearch = shirt.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = shirt.price >= priceRange[0] && shirt.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && shirt.originalPrice > shirt.price) ||
      (selectedFilter === 'premium' && shirt.badge === 'Premium') ||
      (selectedFilter === 'new' && shirt.badge === 'New');
    
    return matchesSearch && matchesPrice && matchesFilter;
  });

  const sortedShirts = [...filteredShirts].sort((a, b) => {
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
    <div className="business-shirts-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-title"
          >
            Business Shirts
          </motion.h1>
          <p className="page-subtitle">
            Premium collection of professional business shirts for the modern executive
          </p>
        </div>
      </header>

      {/* Filters and Search */}
      <section className="filters-section">
        <div className="filters-container">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search business shirts..."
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
            max="10000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="price-slider"
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="products-grid">
          {sortedShirts.map((shirt, index) => (
            <motion.div
              key={shirt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={shirt.image} 
                  alt={shirt.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {shirt.badge && (
                    <span className="badge badge-primary">{shirt.badge}</span>
                  )}
                  {shirt.originalPrice > shirt.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - shirt.price / shirt.originalPrice) * 100)}%
                    </span>
                  )}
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
                <h3 className="product-name">{shirt.name}</h3>
                <div className="product-details">
                  <span className="detail-item">{shirt.material}</span>
                  <span className="detail-item">{shirt.fit}</span>
                </div>
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(shirt.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{shirt.rating} ({shirt.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="current-price">{formatPrice(shirt.price)}</span>
                  {shirt.originalPrice > shirt.price && (
                    <span className="original-price">{formatPrice(shirt.originalPrice)}</span>
                  )}
                </div>
                <div className="product-options">
                  <div className="color-options">
                    {shirt.colors.slice(0, 3).map((color, i) => (
                      <span key={i} className="color-dot" style={{ 
                        backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                         color.toLowerCase() === 'blue' ? '#007bff' :
                                         color.toLowerCase() === 'black' ? '#000000' :
                                         color.toLowerCase() === 'navy' ? '#001f3f' :
                                         color.toLowerCase() === 'grey' ? '#6c757d' :
                                         color.toLowerCase() === 'pink' ? '#e83e8c' : '#28a745'
                      }} title={color}></span>
                    ))}
                    {shirt.colors.length > 3 && (
                      <span className="more-colors">+{shirt.colors.length - 3}</span>
                    )}
                  </div>
                  <div className="size-options">
                    <span className="size-label">Sizes:</span>
                    {shirt.sizes.slice(0, 4).map((size, i) => (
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
            <h3>Free Shipping</h3>
            <p>On orders above ₹999</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Best Prices</h3>
            <p>Guaranteed lowest prices</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Premium Quality</h3>
            <p>100% authentic products</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessShirts;
