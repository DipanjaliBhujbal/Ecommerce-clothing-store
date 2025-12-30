import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaBriefcase } from 'react-icons/fa';
import '../styles/variables.css';

const BusinessCollection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const businessItems = [
    // Men's Suits
    {
      id: 1,
      name: "Executive Navy Suit",
      price: 12999,
      originalPrice: 15999,
      rating: 4.8,
      reviews: 234,
      image: "/images/business-suit.svg",
      badge: "PREMIUM",
      material: "Wool Blend",
      fit: "Slim Fit",
      colors: ["Navy", "Charcoal", "Black"],
      sizes: ["38", "40", "42", "44", "46"],
      category: "Men's Suits",
      occasion: "Business Meeting",
      stock: "High",
      description: "Professional navy suit for executive presence"
    },
    {
      id: 2,
      name: "Classic Charcoal Suit",
      price: 11999,
      originalPrice: 14999,
      rating: 4.7,
      reviews: 189,
      image: "/images/charcoal-blazer.svg",
      badge: "BEST SELLER",
      material: "Wool & Polyester",
      fit: "Regular Fit",
      colors: ["Charcoal", "Navy", "Grey"],
      sizes: ["38", "40", "42", "44", "46", "48"],
      category: "Men's Suits",
      occasion: "Office",
      stock: "High",
      description: "Timeless charcoal suit for professional settings"
    },
    {
      id: 3,
      name: "Black Tuxedo Suit",
      price: 18999,
      originalPrice: 22999,
      rating: 4.9,
      reviews: 156,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "FORMAL",
      material: "Premium Wool",
      fit: "Tailored Fit",
      colors: ["Black", "Midnight Blue"],
      sizes: ["38", "40", "42", "44"],
      category: "Men's Suits",
      occasion: "Black Tie",
      stock: "Medium",
      description: "Elegant tuxedo for formal events"
    },
    // Women's Business Suits
    {
      id: 4,
      name: "Women's Professional Pant Suit",
      price: 9999,
      originalPrice: 12999,
      rating: 4.6,
      reviews: 98,
      image: "/images/womens-formal-enhanced.svg",
      badge: "EXECUTIVE",
      material: "Wool Blend",
      fit: "Slim Fit",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Women's Suits",
      occasion: "Business",
      stock: "High",
      description: "Professional pant suit for women executives"
    },
    {
      id: 5,
      name: "Skirt Suit Set",
      price: 8999,
      originalPrice: 10999,
      rating: 4.5,
      reviews: 143,
      image: "/images/formal-skirt-enhanced.svg",
      badge: "ELEGANT",
      material: "Polyester Blend",
      fit: "Regular Fit",
      colors: ["Black", "Navy", "Beige"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Women's Suits",
      occasion: "Office",
      stock: "Medium",
      description: "Elegant skirt suit with matching jacket"
    },
    // Blazers
    {
      id: 6,
      name: "Men's Grey Blazer",
      price: 4999,
      originalPrice: 6499,
      rating: 4.7,
      reviews: 201,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "VERSATILE",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["Grey", "Navy", "Black"],
      sizes: ["38", "40", "42", "44", "46"],
      category: "Blazers",
      occasion: "Business Casual",
      stock: "High",
      description: "Versatile grey blazer for multiple occasions"
    },
    {
      id: 7,
      name: "Women's Pink Blazer",
      price: 3999,
      originalPrice: 4999,
      rating: 4.6,
      reviews: 167,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "TRENDING",
      material: "Polyester",
      fit: "Slim Fit",
      colors: ["Pink", "White", "Navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Blazers",
      occasion: "Office",
      stock: "Medium",
      description: "Stylish pink blazer for modern professional"
    },
    // Dress Shirts
    {
      id: 8,
      name: "Men's White Dress Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.5,
      reviews: 145,
      image: "/images/white-dress-shirt.svg",
      badge: "ESSENTIAL",
      material: "Egyptian Cotton",
      fit: "Slim Fit",
      colors: ["White", "Light Blue", "Pink"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      category: "Dress Shirts",
      occasion: "Office",
      stock: "High",
      description: "Premium white dress shirt for business"
    },
    {
      id: 9,
      name: "Women's Silk Blouse",
      price: 2499,
      originalPrice: 2999,
      rating: 4.7,
      reviews: 123,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "LUXURY",
      material: "Silk",
      fit: "Regular Fit",
      colors: ["Ivory", "White", "Champagne"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Dress Shirts",
      occasion: "Executive",
      stock: "Medium",
      description: "Elegant silk blouse for professional women"
    },
    // Dress Pants
    {
      id: 10,
      name: "Men's Wool Dress Pants",
      price: 3499,
      originalPrice: 4299,
      rating: 4.6,
      reviews: 178,
      image: "/images/dress-pants-enhanced.svg",
      badge: "PROFESSIONAL",
      material: "Wool",
      fit: "Straight Fit",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["30", "32", "34", "36", "38", "40"],
      category: "Dress Pants",
      occasion: "Office",
      stock: "High",
      description: "Classic wool dress pants for formal wear"
    },
    {
      id: 11,
      name: "Women's Tailored Trousers",
      price: 2999,
      originalPrice: 3599,
      rating: 4.5,
      reviews: 134,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "TAILORED",
      material: "Polyester Blend",
      fit: "Straight Fit",
      colors: ["Black", "Navy", "Beige"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Dress Pants",
      occasion: "Business",
      stock: "Medium",
      description: "Tailored trousers for professional women"
    },
    // Accessories
    {
      id: 12,
      name: "Professional Tie Set",
      price: 1499,
      originalPrice: 1899,
      rating: 4.4,
      reviews: 89,
      image: "/images/professional-tie.svg",
      badge: "ACCESSORY",
      material: "Silk",
      fit: "Standard",
      colors: ["Navy", "Burgundy", "Grey"],
      sizes: ["One Size"],
      category: "Accessories",
      occasion: "Business",
      stock: "High",
      description: "Professional silk tie set with pocket square"
    }
  ];

  const categories = ['all', 'Men\'s Suits', 'Women\'s Suits', 'Blazers', 'Dress Shirts', 'Dress Pants', 'Accessories'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '38', '40', '42', '44', '46', '48'];
  const colors = ['Black', 'Navy', 'Charcoal', 'Grey', 'White', 'Pink', 'Beige', 'Burgundy', 'Ivory', 'Champagne', 'Light Blue', 'Midnight Blue'];

  const filteredItems = businessItems.filter(item => {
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
    <div className="business-collection">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Business Professional Collection</h1>
            <p className="page-subtitle">
              Elevate your professional wardrobe with our business collection. 
              From executive suits to essential dress shirts and accessories.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaBriefcase className="stat-icon" />
                <span>80+ Professional Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Perfect Tailoring</span>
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
                placeholder="Search business wear..."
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
                max="20000"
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
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'charcoal' ? '#36454f' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'white' ? '#f8f9fa' :
                                           color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' :
                                           color.toLowerCase() === 'ivory' ? '#fffff0' :
                                           color.toLowerCase() === 'champagne' ? '#f7e7ce' :
                                           color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                           color.toLowerCase() === 'midnight blue' ? '#191970' : '#28a745'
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

export default BusinessCollection;
