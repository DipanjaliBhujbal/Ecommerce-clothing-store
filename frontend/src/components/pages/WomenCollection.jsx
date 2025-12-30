import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaFilter, FaHeart, FaShoppingCart, FaStar, FaTruck, FaTag, FaArrowRight, FaChevronDown, FaTshirt, FaUserTie, FaShoePrints, FaBriefcase } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import '../styles/variables.css';

const WomenCollection = () => {
  const { addToCart, openCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 8000]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const womenItems = [
    // Dresses
    {
      id: 1,
      name: "Elegant Black Evening Dress",
      price: 3999,
      originalPrice: 4999,
      rating: 4.8,
      reviews: 234,
      image: "/images/womens-formal-enhanced.svg",
      badge: "BEST SELLER",
      material: "Silk Blend",
      fit: "Bodycon",
      colors: ["Black", "Navy", "Burgundy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Dresses",
      occasion: "Evening Wear",
      stock: "High",
      description: "Stunning evening dress perfect for special occasions"
    },
    {
      id: 2,
      name: "Floral Summer Dress",
      price: 2499,
      originalPrice: 2999,
      rating: 4.6,
      reviews: 189,
      image: "/images/s7-1474895_lifestyle.jpg",
      badge: "SUMMER COLLECTION",
      material: "Cotton",
      fit: "A-Line",
      colors: ["Floral", "Pink", "Blue"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Dresses",
      occasion: "Casual",
      stock: "High",
      description: "Beautiful floral dress for summer days"
    },
    {
      id: 3,
      name: "Cocktail Party Dress",
      price: 3299,
      originalPrice: 3899,
      rating: 4.7,
      reviews: 156,
      image: "/images/s7-1485221_lifestyle.webp",
      badge: "PARTY WEAR",
      material: "Satin",
      fit: "Sheath",
      colors: ["Red", "Black", "Gold"],
      sizes: ["XS", "S", "M", "L"],
      category: "Dresses",
      occasion: "Party",
      stock: "Medium",
      description: "Glamorous dress for cocktail parties"
    },
    // Skirts
    {
      id: 4,
      name: "Professional Pencil Skirt",
      price: 1899,
      originalPrice: 2399,
      rating: 4.5,
      reviews: 98,
      image: "/images/formal-skirt-enhanced.svg",
      badge: "OFFICE ESSENTIAL",
      material: "Polyester Blend",
      fit: "Pencil",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Skirts",
      occasion: "Office",
      stock: "High",
      description: "Classic pencil skirt for professional look"
    },
    {
      id: 5,
      name: "Midi Pleated Skirt",
      price: 2199,
      originalPrice: 2699,
      rating: 4.6,
      reviews: 143,
      image: "/images/s7-1474895_alternate10.webp",
      badge: "TRENDING",
      material: "Polyester",
      fit: "Midi",
      colors: ["Beige", "Black", "Brown"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Skirts",
      occasion: "Casual",
      stock: "Medium",
      description: "Stylish pleated midi skirt"
    },
    // Tops (reusing from previous)
    {
      id: 6,
      name: "Classic White Button-Down Shirt",
      price: 1799,
      originalPrice: 2299,
      rating: 4.7,
      reviews: 234,
      image: "/images/white-dress-shirt.svg",
      badge: "WARDROBE STAPLE",
      material: "Cotton",
      fit: "Regular Fit",
      colors: ["White", "Light Blue", "Pink"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Tops",
      occasion: "Office Essential",
      stock: "High",
      description: "Classic white shirt perfect for professional settings"
    },
    {
      id: 7,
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
      category: "Tops",
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Elegant silk blouse for sophisticated professional look"
    },
    // Pants
    {
      id: 8,
      name: "Tailored Dress Pants",
      price: 2299,
      originalPrice: 2799,
      rating: 4.6,
      reviews: 167,
      image: "/images/dress-pants-enhanced.svg",
      badge: "PROFESSIONAL",
      material: "Wool Blend",
      fit: "Straight",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Pants",
      occasion: "Office",
      stock: "High",
      description: "Professional dress pants for office wear"
    },
    {
      id: 9,
      name: "High-Waisted Trousers",
      price: 1999,
      originalPrice: 2499,
      rating: 4.5,
      reviews: 89,
      image: "/images/s7-1485221_alternate5.webp",
      badge: "CASUAL CHIC",
      material: "Cotton Blend",
      fit: "Wide Leg",
      colors: ["Khaki", "Black", "Navy"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Pants",
      occasion: "Business Casual",
      stock: "Medium",
      description: "Comfortable high-waisted trousers"
    },
    // Blazers
    {
      id: 10,
      name: "Professional Blazer",
      price: 3499,
      originalPrice: 4199,
      rating: 4.8,
      reviews: 201,
      image: "/images/charcoal-blazer.svg",
      badge: "EXECUTIVE",
      material: "Wool Blend",
      fit: "Structured",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Blazers",
      occasion: "Business",
      stock: "Medium",
      description: "Professional blazer for executive look"
    },
    {
      id: 11,
      name: "Casual Denim Jacket",
      price: 2799,
      originalPrice: 3299,
      rating: 4.4,
      reviews: 145,
      image: "/images/s7-1501060_lifestyle.webp",
      badge: "CASUAL",
      material: "Denim",
      fit: "Regular",
      colors: ["Blue", "Black", "Light Blue"],
      sizes: ["XS", "S", "M", "L", "XL"],
      category: "Jackets",
      occasion: "Casual",
      stock: "High",
      description: "Classic denim jacket for casual wear"
    },
    {
      id: 12,
      name: "Leather Moto Jacket",
      price: 4999,
      originalPrice: 5999,
      rating: 4.9,
      reviews: 267,
      image: "/images/s7-1501060_alternate10.webp",
      badge: "PREMIUM",
      material: "Genuine Leather",
      fit: "Slim",
      colors: ["Black", "Brown"],
      sizes: ["XS", "S", "M", "L"],
      category: "Jackets",
      occasion: "Evening",
      stock: "Low",
      description: "Edgy leather moto jacket for statement look"
    }
  ];

  const categories = ['all', 'Dresses', 'Skirts', 'Tops', 'Pants', 'Blazers', 'Jackets'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const colors = ['Black', 'White', 'Navy', 'Grey', 'Pink', 'Red', 'Blue', 'Brown', 'Beige', 'Burgundy', 'Gold', 'Floral'];

  const filteredItems = womenItems.filter(item => {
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

  const handleAddToCart = (item) => {
    try {
      // For products with sizes, use default first size
      const selectedSize = item.sizes && item.sizes.length > 0 ? item.sizes[0] : null;
      const selectedColor = item.colors && item.colors.length > 0 ? item.colors[0] : null;
      
      addToCart(item, {
        quantity: 1,
        selectedSize,
        selectedColor
      });
      
      // Show success message (you could use a toast notification here)
      alert(`${item.name} added to cart!`);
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
    <div className="women-collection">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Women's Fashion Collection</h1>
            <p className="page-subtitle">
              Discover our complete collection of women's clothing. 
              From elegant dresses to professional office wear.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaTshirt className="stat-icon" />
                <span>200+ Styles</span>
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
                placeholder="Search women's clothing..."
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
                                           color.toLowerCase() === 'navy' ? '#001f3f' :
                                           color.toLowerCase() === 'grey' ? '#6c757d' :
                                           color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                           color.toLowerCase() === 'red' ? '#dc3545' :
                                           color.toLowerCase() === 'blue' ? '#007bff' :
                                           color.toLowerCase() === 'brown' ? '#795548' :
                                           color.toLowerCase() === 'beige' ? '#f5deb3' :
                                           color.toLowerCase() === 'burgundy' ? '#800020' :
                                           color.toLowerCase() === 'gold' ? '#ffd700' :
                                           color.toLowerCase() === 'floral' ? '#e91e63' : '#28a745'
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
                
                <button className="add-to-cart-btn" onClick={() => handleAddToCart(item)}>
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

export default WomenCollection;
