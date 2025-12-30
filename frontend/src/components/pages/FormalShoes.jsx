import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaShoePrints } from 'react-icons/fa';
import '../styles/variables.css';
import './FormalShoes.css';
import formalShoes from '../../utils/images/formal-shoes.svg';
import productImage4 from '../../utils/images/s7-1474895_lifestyle.jpg';
import productImage5 from '../../utils/images/s7-1485221_lifestyle.webp';
import productImage6 from '../../utils/images/s7-1501060_lifestyle.webp';
import productImage1 from '../../utils/images/0130_boys_american_in_paris_plp_c01_img.jpg';

const FormalShoes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [selectedBrand, setSelectedBrand] = useState('all');

  const formalShoesCollection = [
    {
      id: 1,
      name: "Classic Oxford Shoes",
      price: 6999,
      originalPrice: 8499,
      rating: 4.7,
      reviews: 234,
      image: formalShoes,
      badge: "Bestseller",
      material: "Genuine Leather",
      brand: "Premium",
      colors: ["Black", "Brown", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11"],
      sole: "Leather Sole"
    },
    {
      id: 2,
      name: "Executive Dress Shoes",
      price: 8999,
      originalPrice: 10999,
      rating: 4.8,
      reviews: 156,
      image: productImage4,
      badge: "Premium",
      material: "Italian Leather",
      brand: "Luxury",
      colors: ["Black", "Oxblood", "Dark Brown"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      sole: "Rubber Sole"
    },
    {
      id: 3,
      name: "Modern Loafers",
      price: 5499,
      originalPrice: 6999,
      rating: 4.5,
      reviews: 189,
      image: productImage5,
      badge: "Trending",
      material: "Suede Leather",
      brand: "Comfort",
      colors: ["Black", "Brown", "Tan"],
      sizes: ["7", "8", "9", "10", "11"],
      sole: "Synthetic Sole"
    },
    {
      id: 4,
      name: "Business Derby Shoes",
      price: 7499,
      originalPrice: 8999,
      rating: 4.6,
      reviews: 145,
      image: productImage6,
      badge: "Sale",
      material: "Full Grain Leather",
      brand: "Classic",
      colors: ["Black", "Dark Brown", "Cognac"],
      sizes: ["7", "8", "9", "10", "11"],
      sole: "Leather Sole"
    },
    {
      id: 5,
      name: "Luxury Monk Straps",
      price: 12999,
      originalPrice: 15999,
      rating: 4.9,
      reviews: 78,
      image: productImage1,
      badge: "Luxury",
      material: "Exotic Leather",
      brand: "Designer",
      colors: ["Black", "Brown", "Burgundy"],
      sizes: ["7", "8", "9", "10"],
      sole: "Leather Sole"
    },
    {
      id: 6,
      name: "Comfort Dress Shoes",
      price: 4999,
      originalPrice: 6299,
      rating: 4.4,
      reviews: 267,
      image: formalShoes,
      badge: "Popular",
      material: "Synthetic Leather",
      brand: "Comfort",
      colors: ["Black", "Brown", "Navy"],
      sizes: ["6", "7", "8", "9", "10", "11", "12"],
      sole: "Rubber Sole"
    },
    {
      id: 7,
      name: "Formal Brogues",
      price: 8499,
      originalPrice: 9999,
      rating: 4.7,
      reviews: 123,
      image: productImage4,
      badge: "New",
      material: "Polished Leather",
      brand: "Heritage",
      colors: ["Black", "Tan", "Dark Brown"],
      sizes: ["7", "8", "9", "10", "11"],
      sole: "Leather Sole"
    },
    {
      id: 8,
      name: "Executive Wingtips",
      price: 9999,
      originalPrice: 11999,
      rating: 4.8,
      reviews: 198,
      image: productImage5,
      badge: "Executive",
      material: "Patent Leather",
      brand: "Premium",
      colors: ["Black", "White", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11"],
      sole: "Leather Sole"
    }
  ];

  const filteredShoes = formalShoesCollection.filter(shoe => {
    const matchesSearch = shoe.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = shoe.price >= priceRange[0] && shoe.price <= priceRange[1];
    const matchesBrand = selectedBrand === 'all' || shoe.brand.toLowerCase().includes(selectedBrand.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && shoe.originalPrice > shoe.price) ||
      (selectedFilter === 'premium' && shoe.badge === 'Premium') ||
      (selectedFilter === 'new' && shoe.badge === 'New');
    
    return matchesSearch && matchesPrice && matchesBrand && matchesFilter;
  });

  const sortedShoes = [...filteredShoes].sort((a, b) => {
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
    <div className="formal-shoes-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <motion.div 
            initial={{ opacity: 0, rotate: -180 }}
            animate={{ opacity: 1, rotate: 0 }}
            className="header-icon"
          >
            <FaShoePrints />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-title"
          >
            Formal Shoes
          </motion.h1>
          <p className="page-subtitle">
            Premium collection of formal shoes for every professional occasion
          </p>
        </div>
      </header>

      {/* Brand Filter */}
      <section className="brand-filter">
        <div className="brand-container">
          {['all', 'premium', 'comfort', 'luxury', 'classic', 'heritage'].map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`brand-btn ${selectedBrand === brand ? 'active' : ''}`}
            >
              {brand.charAt(0).toUpperCase() + brand.slice(1)}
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
              placeholder="Search formal shoes..."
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
            max="15000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="price-slider"
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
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
                  <span className="badge badge-brand">{shoe.brand}</span>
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
                <h3 className="product-name">{shoe.name}</h3>
                <div className="product-details">
                  <span className="detail-item">{shoe.material}</span>
                  <span className="detail-item">{shoe.sole}</span>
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
                  <span className="rating-text">{shoe.rating} ({shoe.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="current-price">{formatPrice(shoe.price)}</span>
                  {shoe.originalPrice > shoe.price && (
                    <span className="original-price">{formatPrice(shoe.originalPrice)}</span>
                  )}
                </div>
                <div className="product-options">
                  <div className="color-options">
                    {shoe.colors.slice(0, 3).map((color, i) => (
                      <span key={i} className="color-dot" style={{ 
                        backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                         color.toLowerCase() === 'brown' ? '#964b00' :
                                         color.toLowerCase() === 'burgundy' ? '#800020' :
                                         color.toLowerCase() === 'oxblood' ? '#8b0000' :
                                         color.toLowerCase() === 'tan' ? '#d2b48c' :
                                         color.toLowerCase() === 'dark brown' ? '#654321' :
                                         color.toLowerCase() === 'cognac' ? '#9f4f28' :
                                         color.toLowerCase() === 'white' ? '#ffffff' :
                                         color.toLowerCase() === 'navy' ? '#000080' : '#28a745'
                      }} title={color}></span>
                    ))}
                    {shoe.colors.length > 3 && (
                      <span className="more-colors">+{shoe.colors.length - 3}</span>
                    )}
                  </div>
                  <div className="size-options">
                    <span className="size-label">Sizes:</span>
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
            <FaShoePrints className="feature-icon" />
            <h3>Premium Quality</h3>
            <p>Handcrafted with finest materials</p>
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

export default FormalShoes;
