import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaGem } from 'react-icons/fa';
import '../styles/variables.css';

const AccessoriesCollection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const accessoriesItems = [
    // Watches
    {
      id: 1,
      name: "Classic Leather Strap Watch",
      price: 4999,
      originalPrice: 6499,
      rating: 4.8,
      reviews: 234,
      image: "/images/leather-belt-enhanced.svg",
      badge: "BEST SELLER",
      material: "Leather & Steel",
      fit: "Standard",
      colors: ["Brown", "Black", "Tan"],
      sizes: ["One Size"],
      category: "Watches",
      occasion: "Business",
      stock: "High",
      description: "Elegant watch with genuine leather strap"
    },
    {
      id: 2,
      name: "Smart Watch Pro",
      price: 8999,
      originalPrice: 10999,
      rating: 4.7,
      reviews: 189,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "TECH",
      material: "Silicone & Metal",
      fit: "Adjustable",
      colors: ["Black", "Silver", "Rose Gold"],
      sizes: ["One Size"],
      category: "Watches",
      occasion: "Sports",
      stock: "Medium",
      description: "Advanced smartwatch with health tracking"
    },
    {
      id: 3,
      name: "Luxury Gold Watch",
      price: 14999,
      originalPrice: 18999,
      rating: 4.9,
      reviews: 156,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "LUXURY",
      material: "Gold & Leather",
      fit: "Standard",
      colors: ["Gold", "Silver"],
      sizes: ["One Size"],
      category: "Watches",
      occasion: "Formal",
      stock: "Low",
      description: "Premium timepiece for special occasions"
    },
    // Belts
    {
      id: 4,
      name: "Classic Leather Belt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.6,
      reviews: 98,
      image: "/images/leather-belt.svg",
      badge: "ESSENTIAL",
      material: "Genuine Leather",
      fit: "Standard",
      colors: ["Black", "Brown", "Tan"],
      sizes: ["S", "M", "L", "XL"],
      category: "Belts",
      occasion: "Business",
      stock: "High",
      description: "Classic leather belt for professional look"
    },
    {
      id: 5,
      name: "Designer Canvas Belt",
      price: 1499,
      originalPrice: 1999,
      rating: 4.5,
      reviews: 143,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "CASUAL",
      material: "Canvas & Metal",
      fit: "Adjustable",
      colors: ["Navy", "Khaki", "Black"],
      sizes: ["One Size"],
      category: "Belts",
      occasion: "Casual",
      stock: "High",
      description: "Stylish canvas belt for casual wear"
    },
    // Jewelry
    {
      id: 6,
      name: "Diamond Stud Earrings",
      price: 7999,
      originalPrice: 9999,
      rating: 4.8,
      reviews: 201,
      image: "/images/accessories-enhanced.svg",
      badge: "ELEGANT",
      material: "Sterling Silver & Diamond",
      fit: "Standard",
      colors: ["Silver", "Gold", "Rose Gold"],
      sizes: ["One Size"],
      category: "Jewelry",
      occasion: "Formal",
      stock: "Medium",
      description: "Elegant diamond stud earrings"
    },
    {
      id: 7,
      name: "Pearl Necklace Set",
      price: 5999,
      originalPrice: 7499,
      rating: 4.7,
      reviews: 167,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "CLASSIC",
      material: "Freshwater Pearls",
      fit: "Standard",
      colors: ["White", "Pink", "Black"],
      sizes: ["One Size"],
      category: "Jewelry",
      occasion: "Evening",
      stock: "Low",
      description: "Timeless pearl necklace and earring set"
    },
    {
      id: 8,
      name: "Gold Chain Bracelet",
      price: 3499,
      originalPrice: 4299,
      rating: 4.6,
      reviews: 145,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "TRENDING",
      material: "18K Gold",
      fit: "Adjustable",
      colors: ["Gold", "Rose Gold"],
      sizes: ["One Size"],
      category: "Jewelry",
      occasion: "Daily",
      stock: "Medium",
      description: "Elegant gold chain bracelet"
    },
    // Sunglasses
    {
      id: 9,
      name: "Aviator Sunglasses",
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 89,
      image: "/images/s7-1501060_alternate10.webp",
      badge: "CLASSIC",
      material: "Metal & Glass",
      fit: "Standard",
      colors: ["Black", "Gold", "Silver"],
      sizes: ["One Size"],
      category: "Sunglasses",
      occasion: "Casual",
      stock: "High",
      description: "Classic aviator style sunglasses"
    },
    {
      id: 10,
      name: "Designer Sunglasses",
      price: 3999,
      originalPrice: 4999,
      rating: 4.7,
      reviews: 123,
      image: "/images/0130_boys_american_in_paris_plp_c01_img.jpg",
      badge: "FASHION",
      material: "Acetate & Polycarbonate",
      fit: "Standard",
      colors: ["Black", "Tortoise", "Red"],
      sizes: ["One Size"],
      category: "Sunglasses",
      occasion: "Fashion",
      stock: "Medium",
      description: "Designer frames with UV protection"
    },
    // Wallets
    {
      id: 11,
      name: "Genuine Leather Wallet",
      price: 2999,
      originalPrice: 3799,
      rating: 4.6,
      reviews: 178,
      image: "/images/0206_w_polo_plp_c01_img.webp",
      badge: "PREMIUM",
      material: "Full Grain Leather",
      fit: "Standard",
      colors: ["Black", "Brown", "Tan"],
      sizes: ["One Size"],
      category: "Wallets",
      occasion: "Daily",
      stock: "High",
      description: "Premium leather wallet with multiple card slots"
    },
    {
      id: 12,
      name: "Minimalist Card Holder",
      price: 1499,
      originalPrice: 1899,
      rating: 4.4,
      reviews: 134,
      image: "/images/1228_w_polo_plp_c01_img.jpg",
      badge: "MODERN",
      material: "Aluminum & Leather",
      fit: "Slim",
      colors: ["Black", "Silver", "Gold"],
      sizes: ["One Size"],
      category: "Wallets",
      occasion: "Business",
      stock: "Medium",
      description: "Slim card holder for modern lifestyle"
    }
  ];

  const categories = ['all', 'Watches', 'Belts', 'Jewelry', 'Sunglasses', 'Wallets'];
  const colors = ['Black', 'Brown', 'Tan', 'Gold', 'Silver', 'Rose Gold', 'Navy', 'Khaki', 'White', 'Pink', 'Red', 'Tortoise'];

  const filteredItems = accessoriesItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && item.originalPrice > item.price) ||
      (selectedFilter === 'premium' && item.badge.includes('PREMIUM') || item.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && item.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'new' && item.badge.includes('NEW'));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    
    return matchesSearch && matchesPrice && matchesFilter && matchesCategory;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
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
    <div className="accessories-collection">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Accessories Collection</h1>
            <p className="page-subtitle">
              Complete your look with our premium accessories collection. 
              From elegant watches to stylish belts and fine jewelry.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaGem className="stat-icon" />
                <span>100+ Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Premium Quality</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹1,499</span>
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
                placeholder="Search accessories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="advanced-filters">
            <div className="filter-group">
              <h3>Category</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedCategory('all')}
                >
                  All Categories
                </button>
                {categories.slice(1).map(category => (
                  <button 
                    key={category}
                    className={`filter-option ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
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
                max="15000"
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
          <h2>Collection ({sortedItems.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {item.badge && (
                    <span className="badge badge-primary">{item.badge}</span>
                  )}
                  {item.originalPrice > item.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - item.price / item.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="stock-indicator" style={{ color: getStockColor(item.stock) }}>
                  {item.stock} Stock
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
                <h3 className="product-name">{item.name}</h3>
                <p className="product-description">{item.description}</p>
                
                <div className="product-details">
                  <span className="detail-item category-tag">{item.category}</span>
                  <span className="detail-item material-tag">{item.material}</span>
                  <span className="detail-item occasion-tag">{item.occasion}</span>
                </div>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(item.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{item.rating} ({item.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(item.price)}</span>
                  {item.originalPrice > item.price && (
                    <span className="original-price">{formatPrice(item.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {item.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'brown' ? '#795548' :
                                           color.toLowerCase() === 'tan' ? '#d2b48c' :
                                           color.toLowerCase() === 'gold' ? '#ffd700' :
                                           color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                           color.toLowerCase() === 'rose gold' ? '#b76e79' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'khaki' ? '#c3b091' :
                                           color.toLowerCase() === 'white' ? '#f8f9fa' :
                                           color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                           color.toLowerCase() === 'red' ? '#dc3545' :
                                           color.toLowerCase() === 'tortoise' ? '#8b7355' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {item.colors.length > 4 && (
                      <span className="more-colors">+{item.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Sizes:</span>
                    {item.sizes.slice(0, 3).map((size, i) => (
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
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Perfect Fit</h3>
            <p>Easy returns and exchanges</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AccessoriesCollection;
