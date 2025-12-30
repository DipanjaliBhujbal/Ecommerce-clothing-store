import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaFemale } from 'react-icons/fa';
import '../styles/variables.css';
import './SkirtsTrousers.css';
import formalSkirt from '../../utils/images/formal-skirt.svg';
import dressPants from '../../utils/images/dress-pants.svg';
import productImage2 from '../../utils/images/0206_w_polo_plp_c01_img.webp';
import productImage3 from '../../utils/images/1228_w_polo_plp_c01_img.jpg';
import productImage5 from '../../utils/images/s7-1485221_lifestyle.webp';
import productImage6 from '../../utils/images/s7-1501060_lifestyle.webp';

const SkirtsTrousers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedType, setSelectedType] = useState('all');

  const skirtsTrousersCollection = [
    {
      id: 1,
      name: "Classic Pencil Skirt",
      price: 3499,
      originalPrice: 4299,
      rating: 4.6,
      reviews: 89,
      image: formalSkirt,
      badge: "Bestseller",
      material: "Polyester Blend",
      fit: "Slim Fit",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      length: "Knee Length",
      type: "skirt"
    },
    {
      id: 2,
      name: "Professional Trousers",
      price: 5999,
      originalPrice: 7499,
      rating: 4.7,
      reviews: 124,
      image: dressPants,
      badge: "Premium",
      material: "Wool Blend",
      fit: "Straight Fit",
      colors: ["Black", "Charcoal", "Navy"],
      sizes: ["28", "30", "32", "34", "36"],
      length: "Full Length",
      type: "trousers"
    },
    {
      id: 3,
      name: "A-Line Office Skirt",
      price: 3999,
      originalPrice: 4799,
      rating: 4.5,
      reviews: 156,
      image: productImage2,
      badge: "Trending",
      material: "Cotton Blend",
      fit: "A-Line",
      colors: ["Beige", "Black", "Burgundy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      length: "Midi Length",
      type: "skirt"
    },
    {
      id: 4,
      name: "Business Casual Trousers",
      price: 4499,
      originalPrice: 5499,
      rating: 4.4,
      reviews: 203,
      image: productImage3,
      badge: "Sale",
      material: "Cotton Twill",
      fit: "Relaxed Fit",
      colors: ["Khaki", "Olive", "Navy"],
      sizes: ["30", "32", "34", "36", "38"],
      length: "Full Length",
      type: "trousers"
    },
    {
      id: 5,
      name: "Elegant Midi Skirt",
      price: 4999,
      originalPrice: 5999,
      rating: 4.8,
      reviews: 78,
      image: productImage5,
      badge: "Luxury",
      material: "Silk Blend",
      fit: "Flowy Fit",
      colors: ["Black", "Red", "Navy"],
      sizes: ["S", "M", "L", "XL"],
      length: "Midi Length",
      type: "skirt"
    },
    {
      id: 6,
      name: "Modern Wide Leg Trousers",
      price: 5299,
      originalPrice: 6299,
      rating: 4.6,
      reviews: 145,
      image: productImage6,
      badge: "New",
      material: "Linen Blend",
      fit: "Wide Leg",
      colors: ["White", "Beige", "Light Grey"],
      sizes: ["28", "30", "32", "34", "36"],
      length: "Full Length",
      type: "trousers"
    },
    {
      id: 7,
      name: "Pleated Office Skirt",
      price: 4299,
      originalPrice: 5199,
      rating: 4.5,
      reviews: 92,
      image: formalSkirt,
      badge: "Popular",
      material: "Wool Crepe",
      fit: "Pleated",
      colors: ["Black", "Grey", "Navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      length: "Knee Length",
      type: "skirt"
    },
    {
      id: 8,
      name: "Tailored Dress Trousers",
      price: 6999,
      originalPrice: 8499,
      rating: 4.7,
      reviews: 167,
      image: dressPants,
      badge: "Executive",
      material: "Pure Wool",
      fit: "Tailored Fit",
      colors: ["Charcoal", "Black", "Navy"],
      sizes: ["30", "32", "34", "36"],
      length: "Full Length",
      type: "trousers"
    }
  ];

  const filteredProducts = skirtsTrousersCollection.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesType = selectedType === 'all' || product.type === selectedType;
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && product.originalPrice > product.price) ||
      (selectedFilter === 'premium' && product.badge === 'Premium') ||
      (selectedFilter === 'new' && product.badge === 'New');
    
    return matchesSearch && matchesPrice && matchesType && matchesFilter;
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
    <div className="skirts-trousers-dashboard">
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
            Skirts & Trousers
          </motion.h1>
          <p className="page-subtitle">
            Professional skirts and trousers for the modern workplace and beyond
          </p>
        </div>
      </header>

      {/* Type Tabs */}
      <section className="type-tabs">
        <div className="tabs-container">
          {['all', 'skirt', 'trousers'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`tab-btn ${selectedType === type ? 'active' : ''}`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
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
              placeholder="Search skirts and trousers..."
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
                  <span className="badge badge-type">{product.type}</span>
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
                  <span className="detail-item">{product.length}</span>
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
                        backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                         color.toLowerCase() === 'navy' ? '#001f3f' :
                                         color.toLowerCase() === 'grey' ? '#6c757d' :
                                         color.toLowerCase() === 'charcoal' ? '#36454f' :
                                         color.toLowerCase() === 'khaki' ? '#c3b091' :
                                         color.toLowerCase() === 'beige' ? '#f5f5dc' :
                                         color.toLowerCase() === 'olive' ? '#808000' :
                                         color.toLowerCase() === 'white' ? '#f8f9fa' :
                                         color.toLowerCase() === 'burgundy' ? '#800020' :
                                         color.toLowerCase() === 'red' ? '#dc3545' : '#28a745'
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
            <p>Stylish and professional options</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Great Prices</h3>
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

export default SkirtsTrousers;
