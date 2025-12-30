import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaShoePrints } from 'react-icons/fa';
import '../styles/variables.css';

const ShoesCollection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const shoesItems = [
    // Men's Formal Shoes
    {
      id: 1,
      name: "Classic Oxford Leather Shoes",
      price: 4999,
      originalPrice: 6499,
      rating: 4.8,
      reviews: 234,
      image: "/images/formal-shoes-enhanced.svg",
      badge: "BEST SELLER",
      material: "Genuine Leather",
      fit: "Regular",
      colors: ["Black", "Brown", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      category: "Men's Formal",
      occasion: "Office",
      stock: "High",
      description: "Classic Oxford shoes for professional gentlemen"
    },
    {
      id: 2,
      name: "Black Patent Leather Dress Shoes",
      price: 5499,
      originalPrice: 6999,
      rating: 4.7,
      reviews: 189,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "PREMIUM",
      material: "Patent Leather",
      fit: "Slim",
      colors: ["Black", "White"],
      sizes: ["7", "8", "9", "10", "11"],
      category: "Men's Formal",
      occasion: "Formal Events",
      stock: "Medium",
      description: "Elegant patent leather shoes for special occasions"
    },
    {
      id: 3,
      name: "Brown Brogue Dress Shoes",
      price: 4499,
      originalPrice: 5499,
      rating: 4.6,
      reviews: 156,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "CLASSIC",
      material: "Leather",
      fit: "Regular",
      colors: ["Brown", "Tan", "Black"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      category: "Men's Formal",
      occasion: "Business",
      stock: "High",
      description: "Traditional brogue shoes with detailed craftsmanship"
    },
    // Men's Casual Shoes
    {
      id: 4,
      name: "White Leather Sneakers",
      price: 3299,
      originalPrice: 3999,
      rating: 4.5,
      reviews: 98,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "TRENDING",
      material: "Leather",
      fit: "Regular",
      colors: ["White", "Black", "Navy"],
      sizes: ["7", "8", "9", "10", "11"],
      category: "Men's Casual",
      occasion: "Casual",
      stock: "High",
      description: "Stylish white sneakers for everyday wear"
    },
    {
      id: 5,
      name: "Athletic Running Shoes",
      price: 2499,
      originalPrice: 2999,
      rating: 4.4,
      reviews: 143,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "SPORTS",
      material: "Mesh & Rubber",
      fit: "Athletic",
      colors: ["Blue", "Black", "Red"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      category: "Men's Sports",
      occasion: "Athletic",
      stock: "High",
      description: "High-performance running shoes with comfort"
    },
    // Women's Formal Shoes
    {
      id: 6,
      name: "Black High Heel Pumps",
      price: 2999,
      originalPrice: 3799,
      rating: 4.7,
      reviews: 201,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "ELEGANT",
      material: "Patent Leather",
      fit: "Regular",
      colors: ["Black", "Nude", "Red"],
      sizes: ["5", "6", "7", "8", "9"],
      category: "Women's Formal",
      occasion: "Evening",
      stock: "Medium",
      description: "Classic high heel pumps for formal occasions"
    },
    {
      id: 7,
      name: "Navy Blue Flats",
      price: 1999,
      originalPrice: 2499,
      rating: 4.6,
      reviews: 167,
      image: "/images/s7-1501060_alternate10.webp",
      badge: "COMFORT",
      material: "Leather",
      fit: "Regular",
      colors: ["Navy", "Black", "Beige"],
      sizes: ["5", "6", "7", "8", "9", "10"],
      category: "Women's Casual",
      occasion: "Office",
      stock: "High",
      description: "Comfortable navy flats for all-day wear"
    },
    {
      id: 8,
      name: "Strappy High Heels",
      price: 3499,
      originalPrice: 4299,
      rating: 4.8,
      reviews: 145,
      image: "/images/0130_boys_american_in_paris_plp_c01_img.jpg",
      badge: "GLAMOROUS",
      material: "Synthetic",
      fit: "Regular",
      colors: ["Gold", "Silver", "Black"],
      sizes: ["5", "6", "7", "8"],
      category: "Women's Formal",
      occasion: "Party",
      stock: "Low",
      description: "Stunning strappy heels for special events"
    },
    // Women's Casual Shoes
    {
      id: 9,
      name: "White Canvas Sneakers",
      price: 1799,
      originalPrice: 2299,
      rating: 4.5,
      reviews: 89,
      image: "/images/0206_w_polo_plp_c01_img.webp",
      badge: "CASUAL",
      material: "Canvas",
      fit: "Regular",
      colors: ["White", "Pink", "Blue"],
      sizes: ["5", "6", "7", "8", "9", "10"],
      category: "Women's Casual",
      occasion: "Casual",
      stock: "High",
      description: "Classic canvas sneakers for casual comfort"
    },
    {
      id: 10,
      name: "Athletic Running Shoes Women",
      price: 2799,
      originalPrice: 3299,
      rating: 4.6,
      reviews: 123,
      image: "/images/1228_w_polo_plp_c01_img.jpg",
      badge: "ACTIVE",
      material: "Mesh & Rubber",
      fit: "Athletic",
      colors: ["Pink", "Purple", "Black"],
      sizes: ["5", "6", "7", "8", "9"],
      category: "Women's Sports",
      occasion: "Athletic",
      stock: "Medium",
      description: "Performance running shoes designed for women"
    },
    // Boots
    {
      id: 11,
      name: "Brown Leather Boots",
      price: 5999,
      originalPrice: 7499,
      rating: 4.7,
      reviews: 178,
      image: "/images/business-suit.svg",
      badge: "PREMIUM",
      material: "Genuine Leather",
      fit: "Regular",
      colors: ["Brown", "Black"],
      sizes: ["7", "8", "9", "10", "11"],
      category: "Boots",
      occasion: "Winter",
      stock: "Medium",
      description: "Durable leather boots for all seasons"
    },
    {
      id: 12,
      name: "Ankle Boots Women",
      price: 3999,
      originalPrice: 4999,
      rating: 4.5,
      reviews: 134,
      image: "/images/premium-collection-enhanced.svg",
      badge: "STYLISH",
      material: "Suede",
      fit: "Regular",
      colors: ["Black", "Tan", "Grey"],
      sizes: ["5", "6", "7", "8", "9"],
      category: "Boots",
      occasion: "Casual",
      stock: "Medium",
      description: "Trendy ankle boots for fashion-forward look"
    }
  ];

  const categories = ['all', 'Men\'s Formal', 'Men\'s Casual', 'Men\'s Sports', 'Women\'s Formal', 'Women\'s Casual', 'Women\'s Sports', 'Boots'];
  const sizes = ['5', '6', '7', '8', '9', '10', '11', '12'];
  const colors = ['Black', 'White', 'Brown', 'Navy', 'Red', 'Blue', 'Pink', 'Gold', 'Silver', 'Beige', 'Tan', 'Grey', 'Purple', 'Burgundy'];

  const filteredItems = shoesItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && item.originalPrice > item.price) ||
      (selectedFilter === 'premium' && item.badge.includes('PREMIUM') || item.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && item.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'new' && item.badge.includes('NEW'));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSize = selectedSize === 'all' || item.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesCategory && matchesSize;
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
    <div className="shoes-collection">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Shoes Collection</h1>
            <p className="page-subtitle">
              Step into style with our comprehensive footwear collection. 
              From formal dress shoes to athletic sneakers.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaShoePrints className="stat-icon" />
                <span>150+ Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>All Sizes</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹1,799</span>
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
                placeholder="Search shoes..."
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
                max="10000"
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
                          backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                           color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'brown' ? '#795548' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'red' ? '#dc3545' :
                                           color.toLowerCase() === 'blue' ? '#007bff' :
                                           color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                           color.toLowerCase() === 'gold' ? '#ffd700' :
                                           color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'tan' ? '#d2b48c' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'purple' ? '#6f42c1' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' : '#28a745'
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
                    {item.sizes.slice(0, 5).map((size, i) => (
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

export default ShoesCollection;
