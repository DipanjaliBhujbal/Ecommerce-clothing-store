import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaCrown } from 'react-icons/fa';
import '../styles/variables.css';

const PremiumCollection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const premiumItems = [
    // Luxury Suits
    {
      id: 1,
      name: "Italian Wool Executive Suit",
      price: 45999,
      originalPrice: 55999,
      rating: 4.9,
      reviews: 234,
      image: "/images/premium-collection-enhanced.svg",
      badge: "LUXURY",
      material: "Italian Wool",
      fit: "Bespoke Tailored",
      colors: ["Navy", "Charcoal", "Black"],
      sizes: ["38", "40", "42", "44", "46"],
      category: "Luxury Suits",
      occasion: "Black Tie Event",
      stock: "Low",
      description: "Handcrafted Italian wool suit for discerning gentlemen"
    },
    {
      id: 2,
      name: "Cashmere Blazer Collection",
      price: 34999,
      originalPrice: 42999,
      rating: 4.8,
      reviews: 189,
      image: "/images/business-essentials-enhanced.svg",
      badge: "PREMIUM",
      material: "Pure Cashmere",
      fit: "Slim Tailored",
      colors: ["Camel", "Navy", "Black"],
      sizes: ["38", "40", "42", "44"],
      category: "Luxury Outerwear",
      occasion: "Executive",
      stock: "Medium",
      description: "Luxurious cashmere blazer for ultimate sophistication"
    },
    // Designer Dresses
    {
      id: 3,
      name: "Couture Evening Gown",
      price: 28999,
      originalPrice: 34999,
      rating: 4.9,
      reviews: 156,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "COUTURE",
      material: "Silk & Chiffon",
      fit: "Couture",
      colors: ["Black", "Red", "Navy"],
      sizes: ["XS", "S", "M", "L"],
      category: "Designer Dresses",
      occasion: "Gala Event",
      stock: "Limited",
      description: "Exquisite couture gown for special occasions"
    },
    {
      id: 4,
      name: "Designer Cocktail Dress",
      price: 19999,
      originalPrice: 24999,
      rating: 4.7,
      reviews: 98,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "DESIGNER",
      material: "Silk Blend",
      fit: "A-Line",
      colors: ["Gold", "Silver", "Black"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Designer Dresses",
      occasion: "Cocktail Party",
      stock: "Low",
      description: "Elegant cocktail dress by renowned designer"
    },
    // Luxury Accessories
    {
      id: 5,
      name: "Swiss Luxury Watch",
      price: 89999,
      originalPrice: 109999,
      rating: 4.9,
      reviews: 267,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "SWISS MADE",
      material: "18K Gold & Sapphire",
      fit: "Standard",
      colors: ["Gold", "Rose Gold", "Platinum"],
      sizes: ["One Size"],
      category: "Luxury Watches",
      occasion: "Status Symbol",
      stock: "Very Limited",
      description: "Swiss-crafted luxury timepiece with complications"
    },
    {
      id: 6,
      name: "Diamond Jewelry Set",
      price: 69999,
      originalPrice: 84999,
      rating: 4.8,
      reviews: 201,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "FINE JEWELRY",
      material: "18K Gold & Diamonds",
      fit: "Standard",
      colors: ["White Gold", "Yellow Gold", "Rose Gold"],
      sizes: ["One Size"],
      category: "Fine Jewelry",
      occasion: "Luxury Gift",
      stock: "Limited",
      description: "Exquisite diamond necklace and earring set"
    },
    // Premium Footwear
    {
      id: 7,
      name: "Italian Leather Oxford Shoes",
      price: 24999,
      originalPrice: 29999,
      rating: 4.7,
      reviews: 145,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "HANDCRAFTED",
      material: "Italian Leather",
      fit: "Bespoke",
      colors: ["Black", "Brown", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11"],
      category: "Luxury Footwear",
      occasion: "Formal",
      stock: "Medium",
      description: "Handcrafted Italian leather oxfords"
    },
    {
      id: 8,
      name: "Designer High Heels",
      price: 18999,
      originalPrice: 22999,
      rating: 4.6,
      reviews: 123,
      image: "/images/s7-1501060_alternate10.webp",
      badge: "HAUTE COUTURE",
      material: "Exotic Leather",
      fit: "Designer",
      colors: ["Black", "Red", "Nude"],
      sizes: ["5", "6", "7", "8"],
      category: "Luxury Footwear",
      occasion: "Red Carpet",
      stock: "Low",
      description: "Designer high heels for exclusive events"
    },
    // Premium Bags
    {
      id: 9,
      name: "Exotic Leather Briefcase",
      price: 32999,
      originalPrice: 39999,
      rating: 4.8,
      reviews: 178,
      image: "/images/0130_boys_american_in_paris_plp_c01_img.jpg",
      badge: "EXOTIC LEATHER",
      material: "Alligator Leather",
      fit: "Standard",
      colors: ["Black", "Brown", "Cognac"],
      sizes: ["One Size"],
      category: "Luxury Bags",
      occasion: "Business Elite",
      stock: "Very Limited",
      description: "Exotic alligator leather briefcase with gold hardware"
    },
    {
      id: 10,
      name: "Designer Clutch Collection",
      price: 15999,
      originalPrice: 18999,
      rating: 4.5,
      reviews: 134,
      image: "/images/0206_w_polo_plp_c01_img.webp",
      badge: "LIMITED EDITION",
      material: "Exotic Skins & Hardware",
      fit: "Standard",
      colors: ["Black", "Gold", "Silver"],
      sizes: ["One Size"],
      category: "Luxury Bags",
      occasion: "Evening Event",
      stock: "Limited",
      description: "Limited edition designer clutch with exotic materials"
    },
    // Premium Fabrics
    {
      id: 11,
      name: "Pure Silk Scarf Collection",
      price: 8999,
      originalPrice: 10999,
      rating: 4.6,
      reviews: 89,
      image: "/images/1228_w_polo_plp_c01_img.jpg",
      badge: "HANDMADE",
      material: "Mulberry Silk",
      fit: "Standard",
      colors: ["Multi-color", "Monochrome", "Pastel"],
      sizes: ["One Size"],
      category: "Luxury Accessories",
      occasion: "All Seasons",
      stock: "Medium",
      description: "Hand-painted pure silk scarf by artisans"
    },
    {
      id: 12,
      name: "Cashmere Throw Blanket",
      price: 12999,
      originalPrice: 15999,
      rating: 4.7,
      reviews: 167,
      image: "/images/new-arrivals.svg",
      badge: "ULTIMATE LUXURY",
      material: "Mongolian Cashmere",
      fit: "Standard",
      colors: ["Ivory", "Charcoal", "Camel"],
      sizes: ["One Size"],
      category: "Luxury Home",
      occasion: "Lifestyle",
      stock: "Low",
      description: "Ultra-soft Mongolian cashmere throw blanket"
    }
  ];

  const categories = ['all', 'Luxury Suits', 'Designer Dresses', 'Luxury Watches', 'Fine Jewelry', 'Luxury Footwear', 'Luxury Bags', 'Luxury Accessories', 'Luxury Home'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', '5', '6', '7', '8', '9', '10', '11', '38', '40', '42', '44', '46'];
  const colors = ['Black', 'Navy', 'Charcoal', 'Gold', 'Silver', 'Rose Gold', 'Red', 'Camel', 'Brown', 'Burgundy', 'Cognac', 'White Gold', 'Yellow Gold', 'Platinum', 'Ivory', 'Multi-color', 'Monochrome', 'Pastel'];

  const filteredItems = premiumItems.filter(item => {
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
      case 'Limited': return '#e53e3e';
      case 'Very Limited': return '#dc3545';
      default: return '#718096';
    }
  };

  return (
    <div className="premium-collection">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Premium Luxury Collection</h1>
            <p className="page-subtitle">
              Experience the pinnacle of luxury with our exclusive premium collection. 
              From bespoke suits to fine jewelry and exotic accessories.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaCrown className="stat-icon" />
                <span>50+ Exclusive Items</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Bespoke Quality</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹8,999</span>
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
                placeholder="Search luxury items..."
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
                max="50000"
                step="500"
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
          <h2>Exclusive Collection ({sortedItems.length} products)</h2>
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
              className="product-card premium-card"
            >
              <div className="product-image-container">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {item.badge && (
                    <span className="badge badge-primary premium-badge">{item.badge}</span>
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
                  <span className="current-price premium-price">{formatPrice(item.price)}</span>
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
                        className="color-dot premium-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'charcoal' ? '#36454f' :
                                           color.toLowerCase() === 'gold' ? '#ffd700' :
                                           color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                           color.toLowerCase() === 'rose gold' ? '#b76e79' :
                                           color.toLowerCase() === 'red' ? '#dc3545' :
                                           color.toLowerCase() === 'camel' ? '#c19a6b' :
                                           color.toLowerCase() === 'brown' ? '#795548' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' :
                                           color.toLowerCase() === 'cognac' ? '#9f4f2a' :
                                           color.toLowerCase() === 'white gold' ? '#fff8dc' :
                                           color.toLowerCase() === 'yellow gold' ? '#ffd700' :
                                           color.toLowerCase() === 'platinum' ? '#e5e4e2' :
                                           color.toLowerCase() === 'ivory' ? '#fffff0' :
                                           color.toLowerCase() === 'multi-color' ? 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff)' :
                                           color.toLowerCase() === 'monochrome' ? '#808080' :
                                           color.toLowerCase() === 'pastel' ? '#ffb3ba' : '#28a745'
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
                
                <button className="add-to-cart-btn premium-btn">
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
          <div className="feature-card premium-feature">
            <FaTruck className="feature-icon" />
            <h3>White Glove Delivery</h3>
            <p>Complimentary white glove service</p>
          </div>
          <div className="feature-card premium-feature">
            <FaTag className="feature-icon" />
            <h3>Price Guarantee</h3>
            <p>Authentic luxury guaranteed</p>
          </div>
          <div className="feature-card premium-feature">
            <FaStar className="feature-icon" />
            <h3>Exclusive Access</h3>
            <p>VIP member benefits</p>
          </div>
          <div className="feature-card premium-feature">
            <FaRuler className="feature-icon" />
            <h3>Bespoke Service</h3>
            <p>Custom tailoring available</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PremiumCollection;
