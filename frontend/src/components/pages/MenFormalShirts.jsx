import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaTshirt } from 'react-icons/fa';
import { useCart } from '../../contexts/CartContext';
import '../styles/variables.css';
import './MenFormalShirts.css';

const MenFormalShirts = () => {
  const { addToCart, openCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 8000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const formalShirts = [
    {
      id: 1,
      name: "Classic White Executive Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.8,
      reviews: 234,
      image: "/images/white-dress-shirt.svg",
      badge: "BEST SELLER",
      material: "Egyptian Cotton",
      fit: "Slim Fit",
      colors: ["White", "Light Blue", "Pink"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Premium Egyptian cotton shirt perfect for boardroom meetings"
    },
    {
      id: 2,
      name: "Light Blue Business Shirt",
      price: 2299,
      originalPrice: 2799,
      rating: 4.7,
      reviews: 189,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "OFFICE ESSENTIAL",
      material: "100% Cotton",
      fit: "Regular Fit",
      colors: ["Light Blue", "White", "Navy"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Daily Office",
      stock: "High",
      description: "Comfortable business shirt for all-day wear"
    },
    {
      id: 3,
      name: "Pinstripe Formal Shirt",
      price: 2599,
      originalPrice: 3199,
      rating: 4.6,
      reviews: 156,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "EXECUTIVE",
      material: "Cotton Blend",
      fit: "Slim Fit",
      colors: ["Navy", "Grey", "Black"],
      sizes: ["M", "L", "XL", "XXL"],
      occasion: "Business Meeting",
      stock: "Medium",
      description: "Sophisticated pinstripe design for professional appearance"
    },
    {
      id: 4,
      name: "Slim-fit Grey Formal Shirt",
      price: 1799,
      originalPrice: 2299,
      rating: 4.5,
      reviews: 98,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "POPULAR",
      material: "Wrinkle-Free Cotton",
      fit: "Slim Fit",
      colors: ["Grey", "Charcoal", "Black"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Office Wear",
      stock: "High",
      description: "Modern slim-fit shirt with wrinkle-resistant fabric"
    },
    {
      id: 5,
      name: "Navy Blue Executive Shirt",
      price: 2499,
      originalPrice: 2999,
      rating: 4.9,
      reviews: 267,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "PREMIUM",
      material: "Egyptian Cotton",
      fit: "Regular Fit",
      colors: ["Navy", "White", "Light Blue"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Luxurious navy shirt for executive presence"
    },
    {
      id: 6,
      name: "Beige Formal Shirt",
      price: 1899,
      originalPrice: 2399,
      rating: 4.4,
      reviews: 76,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "CASUAL FRIDAY",
      material: "Breathable Cotton",
      fit: "Classic Fit",
      colors: ["Beige", "Cream", "Light Grey"],
      sizes: ["M", "L", "XL"],
      occasion: "Business Casual",
      stock: "Low",
      description: "Versatile beige shirt for business casual environments"
    },
    {
      id: 7,
      name: "Performance Stretch Shirt",
      price: 2799,
      originalPrice: 3299,
      rating: 4.7,
      reviews: 143,
      image: "/images/s7-1501060_alternate10.webp",
      badge: "SPORTS FIT",
      material: "Performance Cotton",
      fit: "Athletic Fit",
      colors: ["White", "Blue", "Black"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      occasion: "Active Professional",
      stock: "High",
      description: "Stretch fabric for comfort during busy workdays"
    },
    {
      id: 8,
      name: "Black Tie Formal Shirt",
      price: 2999,
      originalPrice: 3499,
      rating: 4.8,
      reviews: 201,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BLACK TIE",
      material: "Premium Cotton",
      fit: "Slim Fit",
      colors: ["White", "Black"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Formal Events",
      stock: "Medium",
      description: "Elegant shirt perfect for black tie events"
    },
    {
      id: 9,
      name: "Oxford Blue Classic Shirt",
      price: 2199,
      originalPrice: 2699,
      rating: 4.6,
      reviews: 124,
      image: "/images/0130_boys_american_in_paris_plp_c01_img.jpg",
      badge: "CLASSIC",
      material: "Oxford Cotton",
      fit: "Regular Fit",
      colors: ["Oxford Blue", "White", "Light Blue"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      occasion: "Business Casual",
      stock: "High",
      description: "Timeless Oxford shirt with durable fabric"
    },
    {
      id: 10,
      name: "Pink Dress Shirt",
      price: 2099,
      originalPrice: 2599,
      rating: 4.5,
      reviews: 89,
      image: "/images/0206_w_polo_plp_c01_img.webp",
      badge: "TRENDING",
      material: "Premium Cotton",
      fit: "Slim Fit",
      colors: ["Pink", "White", "Light Blue"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Office Wear",
      stock: "Medium",
      description: "Stylish pink shirt adding color to professional wardrobe"
    },
    {
      id: 11,
      name: "Charcoal Grey Business Shirt",
      price: 2399,
      originalPrice: 2899,
      rating: 4.7,
      reviews: 167,
      image: "/images/1228_w_polo_plp_c01_img.jpg",
      badge: "PROFESSIONAL",
      material: "Wrinkle-Resistant Cotton",
      fit: "Slim Fit",
      colors: ["Charcoal", "Grey", "Black"],
      sizes: ["M", "L", "XL", "XXL"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Professional charcoal shirt for important presentations"
    },
    {
      id: 12,
      name: "White French Cuff Shirt",
      price: 3299,
      originalPrice: 3799,
      rating: 4.9,
      reviews: 203,
      image: "/images/business-essentials-enhanced.svg",
      badge: "LUXURY",
      material: "Egyptian Cotton",
      fit: "Slim Fit",
      colors: ["White", "Light Blue"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Formal Events",
      stock: "Low",
      description: "Elegant French cuff shirt for cufflink enthusiasts"
    }
  ];

  const colors = ['White', 'Light Blue', 'Navy', 'Grey', 'Pink', 'Black', 'Beige', 'Cream', 'Oxford Blue', 'Charcoal'];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const fits = ['Slim Fit', 'Regular Fit', 'Classic Fit', 'Athletic Fit'];
  const fabrics = ['Egyptian Cotton', '100% Cotton', 'Cotton Blend', 'Wrinkle-Free Cotton', 'Performance Cotton', 'Breathable Cotton', 'Premium Cotton'];

  const filteredShirts = formalShirts.filter(shirt => {
    const matchesSearch = shirt.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = shirt.price >= priceRange[0] && shirt.price <= priceRange[1];
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && shirt.originalPrice > shirt.price) ||
      (selectedFilter === 'premium' && shirt.badge.includes('PREMIUM')) ||
      (selectedFilter === 'bestseller' && shirt.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'new' && shirt.badge.includes('NEW'));
    const matchesFit = selectedFit === 'all' || shirt.fit === selectedFit;
    const matchesFabric = selectedFabric === 'all' || shirt.material === selectedFabric;
    const matchesColor = selectedColor === 'all' || shirt.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || shirt.sizes.includes(selectedSize);
    
    return matchesSearch && matchesPrice && matchesFilter && matchesFit && matchesFabric && matchesColor && matchesSize;
  });

  const sortedShirts = [...filteredShirts].sort((a, b) => {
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

  const handleAddToCart = (shirt) => {
    try {
      // For products with sizes, use default first size
      const selectedSize = shirt.sizes && shirt.sizes.length > 0 ? shirt.sizes[0] : null;
      const selectedColor = shirt.colors && shirt.colors.length > 0 ? shirt.colors[0] : null;
      
      addToCart(shirt, {
        quantity: 1,
        selectedSize,
        selectedColor
      });
      
      // Show success message (you could use a toast notification here)
      alert(`${shirt.name} added to cart!`);
      openCart();
    } catch (error) {
      alert(error.message || 'Failed to add to cart');
    }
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
    <div className="men-formal-shirts">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Men's Formal Shirts</h1>
            <p className="page-subtitle">
              Premium collection of professional shirts designed for the modern executive. 
              From boardroom meetings to daily office wear.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaTshirt className="stat-icon" />
                <span>200+ Premium Designs</span>
              </div>
              <div className="stat">
                <FaRuler className="stat-icon" />
                <span>Perfect Fit Guaranteed</span>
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
                placeholder="Search formal shirts..."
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
                                       color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'grey' ? '#6c757d' :
                                       color.toLowerCase() === 'pink' ? '#e83e8c' :
                                       color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'cream' ? '#fffdd0' :
                                       color.toLowerCase() === 'oxford blue' ? '#00274d' :
                                       color.toLowerCase() === 'charcoal' ? '#36454f' : '#28a745'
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
                max="8000"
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
          <h2>Collection ({sortedShirts.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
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
                <div className="stock-indicator" style={{ color: getStockColor(shirt.stock) }}>
                  {shirt.stock} Stock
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
                <h3 className="product-name">{shirt.name}</h3>
                <p className="product-description">{shirt.description}</p>
                
                <div className="product-details">
                  <span className="detail-item material-tag">{shirt.material}</span>
                  <span className="detail-item fit-tag">{shirt.fit}</span>
                  <span className="detail-item occasion-tag">{shirt.occasion}</span>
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
                  <span className="rating-text">{shirt.rating} ({shirt.reviews} reviews)</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">{formatPrice(shirt.price)}</span>
                  {shirt.originalPrice > shirt.price && (
                    <span className="original-price">{formatPrice(shirt.originalPrice)}</span>
                  )}
                </div>
                
                <div className="product-options">
                  <div className="color-options">
                    <span className="options-label">Colors:</span>
                    {shirt.colors.slice(0, 4).map((color, i) => (
                      <span 
                        key={i} 
                        className="color-dot" 
                        style={{ 
                          backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                           color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'pink' ? '#e83e8c' :
                                           color.toLowerCase() === 'black' ? '#000000' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'cream' ? '#fffdd0' :
                                           color.toLowerCase() === 'oxford blue' ? '#00274d' :
                                           color.toLowerCase() === 'charcoal' ? '#36454f' : '#28a745'
                        }} 
                        title={color}
                      ></span>
                    ))}
                    {shirt.colors.length > 4 && (
                      <span className="more-colors">+{shirt.colors.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="size-options">
                    <span className="options-label">Sizes:</span>
                    {shirt.sizes.slice(0, 5).map((size, i) => (
                      <span key={i} className="size-tag">{size}</span>
                    ))}
                  </div>
                </div>
                
                <button className="add-to-cart-btn" onClick={() => handleAddToCart(shirt)}>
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

export default MenFormalShirts;
