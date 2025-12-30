import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaTshirt } from 'react-icons/fa';
import '../styles/variables.css';
import './WomenFormalTops.css';

const WomenFormalTops = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalTops = [
    {
      id: 1,
      name: "Classic White Button-Down Shirt",
      price: 1799,
      originalPrice: 2299,
      rating: 4.7,
      reviews: 234,
      image: "/images/white-dress-shirt.svg",
      badge: "BEST SELLER",
      material: "Cotton",
      fit: "Regular Fit",
      colors: ["White", "Light Blue", "Pink"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Classic white shirt perfect for professional settings"
    },
    {
      id: 2,
      name: "Silk Formal Blouse",
      price: 2499,
      originalPrice: 2999,
      rating: 4.8,
      reviews: 189,
      image: "/images/womens-formal-enhanced.svg",
      badge: "LUXURY",
      material: "Silk",
      fit: "Slim Fit",
      colors: ["Ivory", "Champagne", "Blush"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Elegant silk blouse for sophisticated professional look"
    },
    {
      id: 3,
      name: "Pastel Blue Office Blouse",
      price: 1599,
      originalPrice: 1999,
      rating: 4.6,
      reviews: 156,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "OFFICE ESSENTIAL",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["Pastel Blue", "White", "Lavender"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Daily Office",
      stock: "High",
      description: "Soft pastel blouse for comfortable office wear"
    },
    {
      id: 4,
      name: "Soft Pink Professional Top",
      price: 1899,
      originalPrice: 2399,
      rating: 4.5,
      reviews: 98,
      image: "/images/0206_w_polo_plp_c01_img.webp",
      badge: "POPULAR",
      material: "Polyester Blend",
      fit: "Slim Fit",
      colors: ["Soft Pink", "White", "Beige"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Business Casual",
      stock: "High",
      description: "Delicate pink top with professional styling"
    },
    {
      id: 5,
      name: "Ivory Silk Blend Blouse",
      price: 2799,
      originalPrice: 3299,
      rating: 4.9,
      reviews: 267,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "PREMIUM",
      material: "Silk Blend",
      fit: "Tailored Fit",
      colors: ["Ivory", "White", "Cream"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Boardroom Ready",
      stock: "Low",
      description: "Luxurious ivory blouse for executive presence"
    },
    {
      id: 6,
      name: "Navy Blue Formal Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.6,
      reviews: 143,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "WARDROBE STAPLE",
      material: "Cotton",
      fit: "Classic Fit",
      colors: ["Navy", "White", "Light Blue"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "All Professional",
      stock: "Medium",
      description: "Versatile navy shirt for various professional settings"
    },
    {
      id: 7,
      name: "Lavender Office Blouse",
      price: 1699,
      originalPrice: 2099,
      rating: 4.4,
      reviews: 201,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "SOFT ELEGANCE",
      material: "Rayon Blend",
      fit: "Regular Fit",
      colors: ["Lavender", "White", "Mint"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Creative Office",
      stock: "High",
      description: "Gentle lavender blouse with elegant styling"
    },
    {
      id: 8,
      name: "White Executive Blouse",
      price: 2299,
      originalPrice: 2799,
      rating: 4.7,
      reviews: 178,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "EXECUTIVE",
      material: "Premium Cotton",
      fit: "Slim Fit",
      colors: ["White", "Ivory"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Leadership Role",
      stock: "Medium",
      description: "Crisp white blouse designed for executive women"
    },
    {
      id: 9,
      name: "Champagne Satin Blouse",
      price: 2899,
      originalPrice: 3399,
      rating: 4.8,
      reviews: 145,
      image: "/images/s7-1501060_alternate10.webp",
      badge: "ELEGANT",
      material: "Satin",
      fit: "Slim Fit",
      colors: ["Champagne", "Ivory", "Blush"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Special Events",
      stock: "Low",
      description: "Luxurious satin blouse for special professional occasions"
    },
    {
      id: 10,
      name: "Mint Green Professional Shirt",
      price: 1799,
      originalPrice: 2199,
      rating: 4.5,
      reviews: 89,
      image: "/images/0130_boys_american_in_paris_plp_c01_img.jpg",
      badge: "FRESH STYLE",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["Mint", "White", "Lavender"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Business Casual",
      stock: "Medium",
      description: "Refreshing mint shirt for modern professional look"
    },
    {
      id: 11,
      name: "Black Formal Blouse",
      price: 2199,
      originalPrice: 2699,
      rating: 4.7,
      reviews: 167,
      image: "/images/1228_w_polo_plp_c01_img.jpg",
      badge: "TIMELESS",
      material: "Premium Cotton",
      fit: "Slim Fit",
      colors: ["Black", "White", "Navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Formal Events",
      stock: "High",
      description: "Classic black blouse essential for professional wardrobe"
    },
    {
      id: 12,
      name: "Rose Gold Evening Blouse",
      price: 3299,
      originalPrice: 3799,
      rating: 4.9,
      reviews: 203,
      image: "/images/business-essentials-enhanced.svg",
      badge: "LUXURY COLLECTION",
      material: "Silk Blend",
      fit: "Tailored Fit",
      colors: ["Rose Gold", "Ivory", "Champagne"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Executive Events",
      stock: "Low",
      description: "Exquisite rose gold blouse for high-end professional events"
    }
  ];

  const colors = ['White', 'Light Blue', 'Pink', 'Ivory', 'Champagne', 'Blush', 'Lavender', 'Beige', 'Navy', 'Cream', 'Mint', 'Black', 'Rose Gold'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const fits = ['Regular Fit', 'Slim Fit', 'Tailored Fit', 'Classic Fit'];
  const fabrics = ['Cotton', 'Silk', 'Cotton Blend', 'Polyester Blend', 'Silk Blend', 'Premium Cotton', 'Rayon Blend'];

  const filteredTops = formalTops.filter(top => {
    const matchesSearch = top.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = top.price >= priceRange[0] && top.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && top.originalPrice > top.price) ||
      (selectedFilter === 'premium' && top.badge.includes('PREMIUM') || top.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && top.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'new' && top.badge.includes('NEW'));
    const matchesFit = selectedFit === 'all' || top.fit === selectedFit;
    const matchesFabric = selectedFabric === 'all' || top.material === selectedFabric;
    const matchesColor = selectedColor === 'all' || top.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || top.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesFit && matchesFabric && matchesColor && matchesSize;
  });

  const sortedTops = [...filteredTops].sort((a, b) => {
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
    <div className="women-formal-tops">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Women's Formal Tops & Shirts</h1>
            <p className="page-subtitle">
              Elegant collection of professional tops designed for the modern woman. 
              From boardroom presentations to daily office wear.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaTshirt className="stat-icon" />
                <span>120+ Elegant Styles</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Flattering Fits</span>
              </div>
              <div className="stat">
                <FaTag className="stat-icon" />
                <span>Starting from ₹1,599</span>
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
                placeholder="Search formal tops..."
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
                      backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                       color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                       color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                       color.toLowerCase() === 'ivory' ? '#fffff0' :
                                       color.toLowerCase() === 'champagne' ? '#f7e7ce' :
                                       color.toLowerCase() === 'blush' ? '#f4c2c2' :
                                       color.toLowerCase() === 'lavender' ? '#e6e6fa' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'cream' ? '#fffdd0' :
                                       color.toLowerCase() === 'mint' ? '#98ff98' :
                                       color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'rose gold' ? '#b76e79' : '#28a745'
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
                max="6000"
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
          <h2>Collection ({sortedTops.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          {sortedTops.map((top, index) => (
            <motion.div
              key={top.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img 
                  src={top.image} 
                  alt={top.name}
                  className="product-image"
                />
                <div className="product-badges">
                  {top.badge && (
                    <span className="badge badge-primary">{top.badge}</span>
                  )}
                  {top.originalPrice > top.price && (
                    <span className="badge badge-sale">
                      -{Math.round((1 - top.price / top.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="stock-indicator" style={{ color: getStockColor(top.stock) }}>
                  {top.stock} Stock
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
                <h3 className="product-name">{top.name}</h3>
                <p className="product-description">{top.description}</p>
                
                <div className="product-details">
                  <span className="detail-item material-tag">{top.material}</span>
                  <span className="detail-item fit-tag">{top.fit}</span>
                  <span className="detail-item occasion-tag">{top.occasion}</span>
                </div>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(top.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{top.rating} ({top.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(top.price)}</span>
                  {top.originalPrice > top.price && (
                    <span className="original-price">{formatPrice(top.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {top.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                           color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                           color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                           color.toLowerCase() === 'ivory' ? '#fffff0' :
                                           color.toLowerCase() === 'champagne' ? '#f7e7ce' :
                                           color.toLowerCase() === 'blush' ? '#f4c2c2' :
                                           color.toLowerCase() === 'lavender' ? '#e6e6fa' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'cream' ? '#fffdd0' :
                                           color.toLowerCase() === 'mint' ? '#98ff98' :
                                           color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'rose gold' ? '#b76e79' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {top.colors.length > 4 && (
                      <span className="more-colors">+{top.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Sizes:</span>
                    {top.sizes.slice(0, 5).map((size, i) => (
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
            <h3>Free Styling Advice</h3>
            <p>Expert consultation for perfect professional look</p>
          </div>
          <div className="feature-card">
            <FaTag className="feature-icon" />
            <h3>Comfort Guarantee</h3>
            <p>All-day comfort with premium fabrics</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Elegant Designs</h3>
            <p>Curated for modern professional women</p>
          </div>
          <div className="feature-card">
            <FaRuler className="feature-icon" />
            <h3>Perfect Fit</h3>
            <p>Tailored for flattering silhouettes</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WomenFormalTops;
