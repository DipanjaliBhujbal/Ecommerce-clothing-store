import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFilter, FaSort, FaSearch, FaHeart, FaShoppingCart, FaStar, FaTag, FaTruck, FaRuler, FaTshirt, FaUserTie, FaShoePrints, FaBriefcase } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../images/variables.css';
import './FormalWearListing.css';

const FormalWearListing = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [selectedFit, setSelectedFit] = useState('all');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedOccasion, setSelectedOccasion] = useState('all');

  const allFormalProducts = [
    // Men's Formal Shirts
    {
      id: 1,
      name: "Classic White Executive Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.8,
      reviews: 234,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "men-shirts",
      gender: "men",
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
      image: "/images/mens-formal-enhanced.svg",
      badge: "OFFICE ESSENTIAL",
      category: "men-shirts",
      gender: "men",
      material: "100% Cotton",
      fit: "Regular Fit",
      colors: ["Light Blue", "White", "Navy"],
      sizes: ["S", "M", "L", "XL"],
      occasion: "Daily Office",
      stock: "High",
      description: "Comfortable business shirt for all-day wear"
    },
    // Men's Formal Trousers
    {
      id: 3,
      name: "Tailored Fit Charcoal Trousers",
      price: 2499,
      originalPrice: 2999,
      rating: 4.7,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "men-trousers",
      gender: "men",
      material: "Wool Blend",
      fit: "Tailored Fit",
      colors: ["Charcoal Grey", "Navy", "Black"],
      sizes: ["30", "32", "34", "36", "38"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Premium wool blend trousers with perfect tailoring"
    },
    {
      id: 4,
      name: "Pleated Office Navy Pants",
      price: 2299,
      originalPrice: 2799,
      rating: 4.6,
      reviews: 156,
      image: "/images/mens-formal-enhanced.svg",
      badge: "OFFICE ESSENTIAL",
      category: "men-trousers",
      gender: "men",
      material: "Cotton Blend",
      fit: "Regular Fit",
      colors: ["Navy", "Grey", "Black"],
      sizes: ["30", "32", "34", "36"],
      occasion: "Daily Office",
      stock: "High",
      description: "Classic pleated design for professional comfort"
    },
    // Men's Blazers
    {
      id: 5,
      name: "Single-Breasted Navy Blazer",
      price: 4999,
      originalPrice: 5999,
      rating: 4.8,
      reviews: 267,
      image: "/images/mens-formal-enhanced.svg",
      badge: "EXECUTIVE PICK",
      category: "men-blazers",
      gender: "men",
      material: "Wool Blend",
      fit: "Slim Fit",
      colors: ["Navy", "Charcoal", "Black"],
      sizes: ["38", "40", "42", "44", "46"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Classic single-breasted blazer perfect for boardroom presentations"
    },
    {
      id: 6,
      name: "Two-Piece Formal Suit",
      price: 8999,
      originalPrice: 10999,
      rating: 4.9,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "PREMIUM SUIT",
      category: "men-blazers",
      gender: "men",
      material: "Pure Wool",
      fit: "Tailored Fit",
      colors: ["Navy", "Grey", "Black"],
      sizes: ["38", "40", "42", "44", "46", "48"],
      occasion: "Wedding & Formal",
      stock: "Medium",
      description: "Complete two-piece suit for the most formal occasions"
    },
    // Men's Formal Shoes
    {
      id: 7,
      name: "Classic Oxford Leather Shoes",
      price: 3299,
      originalPrice: 3999,
      rating: 4.8,
      reviews: 267,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "men-shoes",
      gender: "men",
      material: "Genuine Leather",
      fit: "Oxford",
      colors: ["Black", "Brown", "Burgundy"],
      sizes: ["7", "8", "9", "10", "11"],
      occasion: "Business Meeting",
      stock: "High",
      description: "Timeless Oxford shoes crafted from premium leather"
    },
    {
      id: 8,
      name: "Derby Formal Shoes",
      price: 2799,
      originalPrice: 3299,
      rating: 4.6,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "OFFICE ESSENTIAL",
      category: "men-shoes",
      gender: "men",
      material: "Leather",
      fit: "Derby",
      colors: ["Black", "Brown", "Tan"],
      sizes: ["7", "8", "9", "10", "11", "12"],
      occasion: "Daily Office",
      stock: "High",
      description: "Comfortable Derby shoes perfect for daily wear"
    },
    // Women's Formal Tops
    {
      id: 9,
      name: "Classic White Button-Down Shirt",
      price: 1799,
      originalPrice: 2299,
      rating: 4.7,
      reviews: 234,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "women-tops",
      gender: "women",
      material: "Cotton",
      fit: "Regular Fit",
      colors: ["White", "Light Blue", "Pink"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Classic white shirt perfect for professional settings"
    },
    {
      id: 10,
      name: "Silk Formal Blouse",
      price: 2499,
      originalPrice: 2999,
      rating: 4.8,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "LUXURY",
      category: "women-tops",
      gender: "women",
      material: "Silk",
      fit: "Slim Fit",
      colors: ["Ivory", "Champagne", "Blush"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Elegant silk blouse for sophisticated professional look"
    },
    // Women's Formal Pants
    {
      id: 11,
      name: "High-Waist Formal Trousers",
      price: 2299,
      originalPrice: 2799,
      rating: 4.7,
      reviews: 234,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "women-pants",
      gender: "women",
      material: "Polyester Blend",
      fit: "High Waist",
      colors: ["Black", "Navy", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Elegant high-waist trousers for professional look"
    },
    {
      id: 12,
      name: "Classic Pencil Skirt",
      price: 1899,
      originalPrice: 2299,
      rating: 4.8,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "OFFICE STAPLE",
      category: "women-pants",
      gender: "women",
      material: "Wool Blend",
      fit: "Pencil Fit",
      colors: ["Black", "Navy", "Charcoal"],
      sizes: ["XS", "S", "M", "L"],
      occasion: "Business Meeting",
      stock: "Medium",
      description: "Timeless pencil skirt for sophisticated styling"
    },
    // Women's Blazers
    {
      id: 13,
      name: "Tailored Women's Blazer",
      price: 3499,
      originalPrice: 4199,
      rating: 4.8,
      reviews: 267,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "women-blazers",
      gender: "women",
      material: "Wool Blend",
      fit: "Tailored Fit",
      colors: ["Navy", "Black", "Grey"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Office Essential",
      stock: "High",
      description: "Elegant tailored blazer for professional women"
    },
    {
      id: 14,
      name: "Blazer and Pant Set",
      price: 6999,
      originalPrice: 8499,
      rating: 4.9,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "COORD SET",
      category: "women-blazers",
      gender: "women",
      material: "Premium Wool",
      fit: "Coordinated Set",
      colors: ["Navy", "Black", "Charcoal"],
      sizes: ["XS", "S", "M", "L", "XL"],
      occasion: "Executive Meeting",
      stock: "Medium",
      description: "Complete coordinated set for professional appearance"
    },
    // Women's Formal Footwear
    {
      id: 15,
      name: "Closed-Toe Office Heels",
      price: 2799,
      originalPrice: 3299,
      rating: 4.7,
      reviews: 267,
      image: "/images/mens-formal-enhanced.svg",
      badge: "BEST SELLER",
      category: "women-footwear",
      gender: "women",
      material: "Genuine Leather",
      fit: "Closed-Toe Heels",
      colors: ["Black", "Nude", "Navy"],
      sizes: ["36", "37", "38", "39", "40"],
      occasion: "Daily Office",
      stock: "High",
      description: "Elegant closed-toe heels perfect for professional settings"
    },
    {
      id: 16,
      name: "Block Heels Comfort",
      price: 2499,
      originalPrice: 2999,
      rating: 4.6,
      reviews: 189,
      image: "/images/mens-formal-enhanced.svg",
      badge: "COMFORT",
      category: "women-footwear",
      gender: "women",
      material: "Synthetic Leather",
      fit: "Block Heels",
      colors: ["Black", "Beige", "Brown"],
      sizes: ["36", "37", "38", "39", "40", "41"],
      occasion: "Long Workdays",
      stock: "High",
      description: "Comfortable block heels for all-day professional wear"
    }
  ];

  const categories = [
    { id: 'men-shirts', name: "Men's Shirts", icon: <FaTshirt /> },
    { id: 'men-trousers', name: "Men's Trousers", icon: <FaBriefcase /> },
    { id: 'men-blazers', name: "Men's Blazers", icon: <FaUserTie /> },
    { id: 'men-shoes', name: "Men's Shoes", icon: <FaShoePrints /> },
    { id: 'women-tops', name: "Women's Tops", icon: <FaTshirt /> },
    { id: 'women-pants', name: "Women's Pants", icon: <FaBriefcase /> },
    { id: 'women-blazers', name: "Women's Blazers", icon: <FaUserTie /> },
    { id: 'women-footwear', name: "Women's Footwear", icon: <FaShoePrints /> }
  ];

  const colors = ['White', 'Light Blue', 'Pink', 'Navy', 'Grey', 'Black', 'Beige', 'Brown', 'Charcoal', 'Ivory', 'Champagne', 'Blush', 'Lavender', 'Red', 'Silver', 'Nude', 'Tan', 'Burgundy'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '38', '40', '7', '8', '9', '10', '11', '12', '36', '37', '38', '39', '40', '41'];
  const fits = ['Slim Fit', 'Regular Fit', 'Tailored Fit', 'Classic Fit', 'High Waist', 'Pencil Fit', 'A-Line', 'Straight Fit', 'Oxford', 'Derby', 'Closed-Toe Heels', 'Block Heels'];
  const fabrics = ['Egyptian Cotton', '100% Cotton', 'Wool Blend', 'Cotton Blend', 'Pure Wool', 'Genuine Leather', 'Leather', 'Silk', 'Polyester Blend', 'Patent Leather', 'Synthetic Leather'];
  const occasions = ['Office Essential', 'Daily Office', 'Business Meeting', 'Executive Meeting', 'Wedding & Formal', 'Long Workdays', 'Business Casual'];

  const filteredProducts = allFormalProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesGender = selectedGender === 'all' || product.gender === selectedGender;
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'sale' && product.originalPrice > product.price) ||
      (selectedFilter === 'premium' && product.badge.includes('PREMIUM') || product.badge.includes('LUXURY')) ||
      (selectedFilter === 'bestseller' && product.badge.includes('BEST SELLER')) ||
      (selectedFilter === 'new' && product.badge.includes('NEW'));
    const matchesFit = selectedFit === 'all' || product.fit === selectedFit;
    const matchesFabric = selectedFabric === 'all' || product.material === selectedFabric;
    const matchesColor = selectedColor === 'all' || product.colors.includes(selectedColor);
    const matchesSize = selectedSize === 'all' || product.sizes.includes(selectedSize);
    const matchesOccasion = selectedOccasion === 'all' || product.occasion === selectedOccasion;
    
    return matchesSearch && matchesPrice && matchesCategory && matchesGender && matchesFilter && matchesFit && matchesFabric && matchesColor && matchesSize && matchesOccasion;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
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

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : categoryId;
  };

  return (
    <div className="formal-wear-listing">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <motion.div className="header-text" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="page-title">Formal Wear Collection</h1>
            <p className="page-subtitle">
              Complete collection of professional formal wear for men and women. 
              From boardroom meetings to daily office essentials.
            </p>
            <div className="header-stats">
              <div className="stat">
                <FaUserTie className="stat-icon" />
                <span>500+ Premium Products</span>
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
                placeholder="Search formal wear..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="advanced-filters">
            <div className="filter-group">
              <h3>Gender</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedGender === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedGender('all')}
                >
                  All Genders
                </button>
                <button 
                  className={`filter-option ${selectedGender === 'men' ? 'active' : ''}`}
                  onClick={() => setSelectedGender('men')}
                >
                  Men
                </button>
                <button 
                  className={`filter-option ${selectedGender === 'women' ? 'active' : ''}`}
                  onClick={() => setSelectedGender('women')}
                >
                  Women
                </button>
              </div>
            </div>

            <div className="filter-group">
              <h3>Category</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedCategory('all')}
                >
                  All Categories
                </button>
                {categories.map(category => (
                  <button 
                    key={category.id}
                    className={`filter-option ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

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
                                       color.toLowerCase() === 'navy' ? '#001f3f' :
                                       color.toLowerCase() === 'grey' ? '#6c757d' :
                                       color.toLowerCase() === 'black' ? '#000000' :
                                       color.toLowerCase() === 'beige' ? '#f5deb3' :
                                       color.toLowerCase() === 'brown' ? '#6f4e37' :
                                       color.toLowerCase() === 'charcoal' ? '#36454f' :
                                       color.toLowerCase() === 'ivory' ? '#fffff0' :
                                       color.toLowerCase() === 'champagne' ? '#f7e7ce' :
                                       color.toLowerCase() === 'blush' ? '#f4c2c2' :
                                       color.toLowerCase() === 'lavender' ? '#e6e6fa' :
                                       color.toLowerCase() === 'red' ? '#dc143c' :
                                       color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                       color.toLowerCase() === 'nude' ? '#e3c9a9' :
                                       color.toLowerCase() === 'tan' ? '#d2b48c' :
                                       color.toLowerCase() === 'burgundy' ? '#800020' : '#28a745'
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

            <div className="filter-group">
              <h3>Occasion</h3>
              <div className="filter-options">
                <button 
                  className={`filter-option ${selectedOccasion === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedOccasion('all')}
                >
                  All Occasions
                </button>
                {occasions.map(occasion => (
                  <button 
                    key={occasion}
                    className={`filter-option ${selectedOccasion === occasion ? 'active' : ''}`}
                    onClick={() => setSelectedOccasion(occasion)}
                  >
                    {occasion}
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
          <h2>Collection ({sortedProducts.length} products)</h2>
          <div className="view-options">
            <button className="view-btn active">Grid</button>
            <button className="view-btn">List</button>
          </div>
        </div>
        
        <div className="products-grid">
          <AnimatePresence>
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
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
                  </div>
                  <div className="stock-indicator" style={{ color: getStockColor(product.stock) }}>
                    {product.stock} Stock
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
                  <div className="product-category">{getCategoryName(product.category)}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  
                  <div className="product-details">
                    <span className="detail-item material-tag">{product.material}</span>
                    <span className="detail-item fit-tag">{product.fit}</span>
                    <span className="detail-item occasion-tag">{product.occasion}</span>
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
                    <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
                  </div>
                  
                  <div className="product-price">
                    <span className="current-price">{formatPrice(product.price)}</span>
                    {product.originalPrice > product.price && (
                      <span className="original-price">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                  
                  <div className="product-options">
                    <div className="color-options">
                      <span className="options-label">Colors:</span>
                      {product.colors.slice(0, 4).map((color, i) => (
                        <span 
                          key={i} 
                          className="color-dot" 
                          style={{ 
                            backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' : 
                                             color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                             color.toLowerCase() === 'pink' ? '#ffb6c1' :
                                             color.toLowerCase() === 'navy' ? '#001f3f' :
                                             color.toLowerCase() === 'grey' ? '#6c757d' :
                                             color.toLowerCase() === 'black' ? '#000000' :
                                             color.toLowerCase() === 'beige' ? '#f5deb3' :
                                             color.toLowerCase() === 'brown' ? '#6f4e37' :
                                             color.toLowerCase() === 'charcoal' ? '#36454f' :
                                             color.toLowerCase() === 'ivory' ? '#fffff0' :
                                             color.toLowerCase() === 'champagne' ? '#f7e7ce' :
                                             color.toLowerCase() === 'blush' ? '#f4c2c2' :
                                             color.toLowerCase() === 'lavender' ? '#e6e6fa' :
                                             color.toLowerCase() === 'red' ? '#dc143c' :
                                             color.toLowerCase() === 'silver' ? '#c0c0c0' :
                                             color.toLowerCase() === 'nude' ? '#e3c9a9' :
                                             color.toLowerCase() === 'tan' ? '#d2b48c' :
                                             color.toLowerCase() === 'burgundy' ? '#800020' : '#28a745'
                          }} 
                          title={color}
                        ></span>
                      ))}
                      {product.colors.length > 4 && (
                        <span className="more-colors">+{product.colors.length - 4}</span>
                      )}
                    </div>
                    
                    <div className="size-options">
                      <span className="options-label">Sizes:</span>
                      {product.sizes.slice(0, 5).map((size, i) => (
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
          </AnimatePresence>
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

export default FormalWearListing;
