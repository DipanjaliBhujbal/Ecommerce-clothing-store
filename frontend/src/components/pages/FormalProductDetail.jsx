import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaShoppingCart, FaStar, FaTruck, FaRuler, FaExchangeAlt, FaShieldAlt, FaCheckCircle, FaArrowLeft, FaArrowRight, FaExpand } from 'react-icons/fa';
import { useParams, Link } from 'react-router-dom';
import '../styles/variables.css';
import './FormalProductDetail.css';

const FormalProductDetail = () => {
  const { productId } = useParams();
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  // Mock product data - in real app, this would come from API
  const product = {
    id: productId,
    name: "Classic White Executive Shirt",
    price: 1999,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 234,
    images: [
      "/api/placeholder/600/800",
      "/api/placeholder/600/800",
      "/api/placeholder/600/800",
      "/api/placeholder/600/800"
    ],
    badge: "BEST SELLER",
    category: "Men's Formal Shirts",
    material: "Egyptian Cotton",
    fit: "Slim Fit",
    colors: ["White", "Light Blue", "Pink"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: "Office Essential",
    stock: "High",
    description: "Premium Egyptian cotton shirt perfect for boardroom meetings. Crafted with attention to detail, this shirt features a classic spread collar, adjustable cuffs, and a perfectly tailored slim fit that enhances your professional presence.",
    features: [
      "100% Premium Egyptian Cotton",
      "Wrinkle-resistant fabric",
      "Moisture-wicking technology",
      "Reinforced seams",
      "Adjustable single cuffs",
      "Classic spread collar"
    ],
    careInstructions: [
      "Machine wash cold with like colors",
      "Do not bleach",
      "Tumble dry low",
      "Iron on medium heat",
      "Dry clean for best results"
    ],
    sizing: {
      chest: { S: "38-40", M: "40-42", L: "42-44", XL: "44-46", XXL: "46-48" },
      length: { S: "28", M: "29", L: "30", XL: "31", XXL: "32" }
    },
    specifications: {
      fabric: "100% Egyptian Cotton",
      weight: "180 GSM",
      pattern: "Solid",
      collar: "Spread",
      cuffs: "Single Barrel",
      placket: "Standard",
      buttons: "Mother of Pearl"
    },
    relatedProducts: [
      {
        id: 2,
        name: "Light Blue Business Shirt",
        price: 2299,
        image: "/api/placeholder/300/400",
        rating: 4.7,
        reviews: 189
      },
      {
        id: 3,
        name: "Navy Executive Shirt",
        price: 2499,
        image: "/api/placeholder/300/400",
        rating: 4.9,
        reviews: 267
      },
      {
        id: 4,
        name: "Grey Formal Shirt",
        price: 1899,
        image: "/api/placeholder/300/400",
        rating: 4.6,
        reviews: 156
      }
    ],
    customerReviews: [
      {
        id: 1,
        name: "Rajesh Kumar",
        rating: 5,
        date: "2024-01-15",
        title: "Perfect for Boardroom Meetings",
        comment: "Excellent quality shirt. The fit is perfect and the fabric feels premium. Worth every penny!",
        verified: true
      },
      {
        id: 2,
        name: "Priya Sharma",
        rating: 4,
        date: "2024-01-10",
        title: "Good Quality",
        comment: "Nice shirt with good fabric quality. The slim fit is very flattering. Would recommend.",
        verified: true
      },
      {
        id: 3,
        name: "Amit Patel",
        rating: 5,
        date: "2024-01-05",
        title: "Executive Look",
        comment: "This shirt gives me the perfect executive look. The material is comfortable for all-day wear.",
        verified: true
      }
    ]
  };

  useEffect(() => {
    if (product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
    if (product.sizes.length > 0) {
      setSelectedSize(product.sizes[2]); // Default to M/L
    }
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Add to cart logic here
    console.log('Added to cart:', {
      product: product.id,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity
    });
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const getStockStatus = () => {
    if (product.stock === 'High') return { text: 'In Stock', color: '#38a169' };
    if (product.stock === 'Medium') return { text: 'Limited Stock', color: '#d69e2e' };
    if (product.stock === 'Low') return { text: 'Low Stock', color: '#e53e3e' };
    return { text: 'Out of Stock', color: '#718096' };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="formal-product-detail">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/formal-collection">Formal Wear</Link>
        <span>/</span>
        <Link to={`/formal/${product.category.toLowerCase().replace(/\s+/g, '-')}`}>{product.category}</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-container">
        {/* Product Images */}
        <div className="product-images-section">
          <div className="main-image-container">
            <motion.img
              key={selectedImage}
              src={product.images[selectedImage]}
              alt={product.name}
              className="main-image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <button className="zoom-btn">
              <FaExpand />
            </button>
          </div>
          
          <div className="thumbnail-grid">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information */}
        <div className="product-info-section">
          <div className="product-header">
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
            
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-meta">
              <span className="category">{product.category}</span>
              <span className="separator">|</span>
              <span className="material">{product.material}</span>
              <span className="separator">|</span>
              <span className="fit">{product.fit}</span>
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
            
            <div className="stock-status" style={{ color: stockStatus.color }}>
              <FaCheckCircle />
              <span>{stockStatus.text}</span>
            </div>
          </div>

          {/* Color Selection */}
          <div className="selection-section">
            <h3>Color: <span className="selected-value">{selectedColor}</span></h3>
            <div className="color-options">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className={`color-option ${selectedColor === color ? 'active' : ''}`}
                  onClick={() => setSelectedColor(color)}
                  style={{
                    backgroundColor: color.toLowerCase() === 'white' ? '#f8f9fa' :
                                     color.toLowerCase() === 'light blue' ? '#87ceeb' :
                                     color.toLowerCase() === 'pink' ? '#ffb6c1' : '#28a745'
                  }}
                  title={color}
                >
                  {selectedColor === color && <FaCheckCircle />}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="selection-section">
            <div className="size-header">
              <h3>Size: <span className="selected-value">{selectedSize}</span></h3>
              <button 
                className="size-guide-btn"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
              >
                <FaRuler />
                Size Guide
              </button>
            </div>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`size-option ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            
            <AnimatePresence>
              {showSizeGuide && (
                <motion.div
                  className="size-guide"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <h4>Size Chart</h4>
                  <table>
                    <thead>
                      <tr>
                        <th>Size</th>
                        <th>Chest (inches)</th>
                        <th>Length (inches)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizes.map((size) => (
                        <tr key={size}>
                          <td>{size}</td>
                          <td>{product.sizing.chest[size]}</td>
                          <td>{product.sizing.length[size]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quantity */}
          <div className="selection-section">
            <h3>Quantity</h3>
            <div className="quantity-selector">
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val >= 1 && val <= 10) {
                    setQuantity(val);
                  }
                }}
                min="1"
                max="10"
                className="quantity-input"
              />
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={stockStatus.text === 'Out of Stock'}
            >
              <FaShoppingCart />
              Add to Cart
            </button>
            
            <button 
              className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              <FaHeart />
              {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
            </button>
          </div>

          {/* Product Features */}
          <div className="product-features">
            <h3>Key Features</h3>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>
                  <FaCheckCircle className="feature-icon" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Trust Indicators */}
          <div className="trust-indicators">
            <div className="trust-item">
              <FaTruck className="trust-icon" />
              <div>
                <strong>Free Shipping</strong>
                <p>On orders above ₹999</p>
              </div>
            </div>
            <div className="trust-item">
              <FaExchangeAlt className="trust-icon" />
              <div>
                <strong>Easy Returns</strong>
                <p>30-day return policy</p>
              </div>
            </div>
            <div className="trust-item">
              <FaShieldAlt className="trust-icon" />
              <div>
                <strong>Authentic Product</strong>
                <p>100% genuine guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="product-details-tabs">
        <div className="tab-navigation">
          {['description', 'specifications', 'care', 'reviews'].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {activeTab === 'description' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="tab-pane"
            >
              <h3>Product Description</h3>
              <p>{product.description}</p>
            </motion.div>
          )}

          {activeTab === 'specifications' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="tab-pane"
            >
              <h3>Specifications</h3>
              <div className="specifications-grid">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="spec-item">
                    <span className="spec-label">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'care' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="tab-pane"
            >
              <h3>Care Instructions</h3>
              <ul>
                {product.careInstructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ul>
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="tab-pane"
            >
              <h3>Customer Reviews</h3>
              <div className="reviews-summary">
                <div className="overall-rating">
                  <span className="rating-number">{product.rating}</span>
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="total-reviews">{product.reviews} Reviews</span>
                </div>
              </div>
              
              <div className="reviews-list">
                {product.customerReviews.map((review) => (
                  <div key={review.id} className="review-item">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <h4>{review.name}</h4>
                        <div className="review-rating">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`star ${i < review.rating ? 'filled' : ''}`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <h5>{review.title}</h5>
                    <p>{review.comment}</p>
                    {review.verified && <span className="verified-badge">Verified Purchase</span>}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="related-products">
        <h2>You May Also Like</h2>
        <div className="related-products-grid">
          {product.relatedProducts.map((relatedProduct) => (
            <div key={relatedProduct.id} className="related-product-card">
              <img src={relatedProduct.image} alt={relatedProduct.name} />
              <h3>{relatedProduct.name}</h3>
              <div className="related-product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`star ${i < Math.floor(relatedProduct.rating) ? 'filled' : ''}`}
                    />
                  ))}
                </div>
                <span>{relatedProduct.rating} ({relatedProduct.reviews})</span>
              </div>
              <div className="related-product-price">{formatPrice(relatedProduct.price)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FormalProductDetail;
