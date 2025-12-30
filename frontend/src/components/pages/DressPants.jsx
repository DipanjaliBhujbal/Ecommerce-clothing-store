import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaUserTie } from 'react-icons/fa';
import '../styles/variables.css';
import './DressPants.css';
import dressPants from '../../utils/images/dress-pants.svg';
import productImage1 from '../../utils/images/0130_boys_american_in_paris_plp_c01_img.jpg';
import productImage4 from '../../utils/images/s7-1474895_lifestyle.jpg';
import productImage5 from '../../utils/images/s7-1485221_lifestyle.webp';
import productImage6 from '../../utils/images/s7-1501060_lifestyle.webp';

const DressPants = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 12000]);
  const [selectedFit, setSelectedFit] = useState('all');

  const dressPantsCollection = [
    {
      id: 1,
      name: "Classic Dress Pants",
      price: 4999,
      originalPrice: 5999,
      rating: 4.6,
      reviews: 145,
      image: dressPants,
      badge: "Bestseller",
      material: "Wool Blend",
      fit: "Slim Fit",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["28", "30", "32", "34", "36"],
      rise: "Mid Rise"
    },
    {
      id: 2,
      name: "Executive Trousers",
      price: 6999,
      originalPrice: 8499,
      rating: 4.7,
      reviews: 89,
      image: productImage1,
      badge: "Premium",
      material: "Pure Wool",
      fit: "Regular Fit",
      colors: ["Charcoal", "Black", "Navy"],
      sizes: ["30", "32", "34", "36", "38"],
      rise: "High Rise"
    },
    {
      id: 3,
      name: "Modern Slim Fit Pants",
      price: 4499,
      originalPrice: 5299,
      rating: 4.5,
      reviews: 203,
      image: productImage4,
      badge: "Trending",
      material: "Cotton Twill",
      fit: "Slim Fit",
      colors: ["Khaki", "Black", "Navy"],
      sizes: ["28", "30", "32", "34", "36"],
      rise: "Low Rise"
    },
    {
      id: 4,
      name: "Business Casual Pants",
      price: 3499,
      originalPrice: 4199,
      rating: 4.4,
      reviews: 167,
      image: productImage5,
      badge: "Sale",
      material: "Polyester Blend",
      fit: "Relaxed Fit",
      colors: ["Beige", "Grey", "Black"],
      sizes: ["30", "32", "34", "36", "38", "40"],
      rise: "Mid Rise"
    },
    {
      id: 5,
      name: "Luxury Dress Trousers",
      price: 8999,
      originalPrice: 10999,
      rating: 4.8,
      reviews: 78,
      image: productImage6,
      badge: "Luxury",
      material: "Cashmere Blend",
      fit: "Tailored Fit",
      colors: ["Black", "Navy", "Charcoal"],
      sizes: ["30", "32", "34", "36"],
      rise: "High Rise"
    },
    {
      id: 6,
      name: "Performance Dress Pants",
      price: 5299,
      originalPrice: 6299,
      rating: 4.6,
      reviews: 124,
      image: dressPants,
      badge: "New",
      material: "Performance Fabric",
      fit: "Athletic Fit",
      colors: ["Black", "Grey", "Navy"],
      sizes: ["28", "30", "32", "34", "36", "38"],
      rise: "Mid Rise"
    },
    {
      id: 7,
      name: "Classic Chino Pants",
      price: 3999,
      originalPrice: 4799,
      rating: 4.5,
      reviews: 192,
      image: productImage1,
      badge: "Popular",
      material: "Cotton Canvas",
      fit: "Straight Fit",
      colors: ["Khaki", "Olive", "Navy"],
      sizes: ["30", "32", "34", "36", "38"],
      rise: "Mid Rise"
    },
    {
      id: 8,
      name: "Formal Wool Trousers",
      price: 7499,
      originalPrice: 8999,
      rating: 4.7,
      reviews: 156,
      image: productImage4,
      badge: "Executive",
      material: "Merino Wool",
      fit: "Classic Fit",
      colors: ["Black", "Charcoal", "Navy"],
      sizes: ["30", "32", "34", "36"],
      rise: "High Rise"
    }
  ];

  const filteredPants = dressPantsCollection.filter(pants => {
    const matchesSearch = pants.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = pants.price >= priceRange[0] && pants.price <= priceRange[1];
    const matchesFit = selectedFit === 'all' || pants.fit.toLowerCase().includes(selectedFit.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && pants.originalPrice > pants.price) ||
      (selectedFilter === 'premium' && pants.badge === 'Premium') ||
      (selectedFilter === 'new' && pants.badge === 'New');
    
    return matchesSearch && matchesPrice && matchesFit && matchesFilter;
  });

  const sortedPants = [...filteredPants].sort((a, b) => {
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
    <div className="dress-pants-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <motion.div 
            initial={{ opacity: 0, rotate: -180 }}
            animate={{ opacity: 1, rotate: 0 }}
            className="header-icon"
          >
            <FaUserTie />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-title"
          >
            Dress Pants
          </motion.h1>
          <p className="page-subtitle">
            Professional dress pants and trousers crafted for the modern executive
          </p>
        </div>
      </header>

      {/* Fit Options */}
      <section className="fit-options">
        <div className="fit-container">
          {['all', 'slim', 'regular', 'relaxed', 'tailored'].map((fit) => (
            <button
              key={fit}
              onClick={() => setSelectedFit(fit)}
              className={`fit-btn ${selectedFit === fit ? 'active' : ''}`}
            >
              {fit.charAt(0).toUpperCase() + fit.slice(1)} Fit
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
              placeholder="Search dress pants..."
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
            max="12000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="price-slider"
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="products-grid">
          {sortedPants.map((pants, index) => (
            <motion.div
              key={pants.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={pants.image} 
                  alt={pants.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {pants.badge && (
                    <span className="badge badge-primary">{pants.badge}</span>
                  )}
                  {pants.originalPrice > pants.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - pants.price / pants.originalPrice) * 100)}%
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
                <h3 className="product-name">{pants.name}</h3>
                <div className="product-details">
                  <span className="detail-item">{pants.material}</span>
                  <span className="detail-item">{pants.fit}</span>
                  <span className="detail-item">{pants.rise}</span>
                </div>
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(pants.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{pants.rating} ({pants.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="current-price">{formatPrice(pants.price)}</span>
                  {pants.originalPrice > pants.price && (
                    <span className="original-price">{formatPrice(pants.originalPrice)}</span>
                  )}
                </div>
                <div className="product-options">
                  <div className="color-options">
                    {pants.colors.slice(0, 3).map((color, i) => (
                      <span key={i} className="color-dot" style={{ 
                        backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                         color.toLowerCase() === 'navy' ? '#001f3f' :
                                         color.toLowerCase() === 'grey' ? '#6c757d' :
                                         color.toLowerCase() === 'charcoal' ? '#36454f' :
                                         color.toLowerCase() === 'khaki' ? '#c3b091' :
                                         color.toLowerCase() === 'beige' ? '#f5f5dc' :
                                         color.toLowerCase() === 'olive' ? '#808000' : '#28a745'
                      }} title={color}></span>
                    ))}
                    {pants.colors.length > 3 && (
                      <span className="more-colors">+{pants.colors.length - 3}</span>
                    )}
                  </div>
                  <div className="size-options">
                    <span className="size-label">Waist:</span>
                    {pants.sizes.slice(0, 4).map((size, i) => (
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
            <FaUserTie className="feature-icon" />
            <h3>Professional Fit</h3>
            <p>Tailored for business professionals</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Best Value</h3>
            <p>Premium quality at great prices</p>
          </div>
          <div className="feature-card">
            <FaTruck className="feature-icon" />
            <h3>Fast Delivery</h3>
            <p>Quick shipping to your door</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DressPants;
