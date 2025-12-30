import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHeart, FaShoppingCart, FaStar, FaShare, FaTruck, FaShieldAlt, 
  FaUndo, FaPlus, FaMinus, FaCheck, FaTimes, FaChevronLeft, FaChevronRight,
  FaExpand, FaCompress, FaFacebook, FaTwitter, FaPinterest, FaEnvelope,
  FaUser, FaCalendar, FaThumbsUp, FaThumbsDown
} from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle, SkeletonLoader } from './ui/Common';
import { cn, formatPrice, formatDate } from '../utils/cn';

const ProductDetail = ({ showToast }) => {
  const { addToCart, openCart } = useCart();
  const { isDark } = useTheme();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [cartCount, setCartCount] = useState(0);

  const product = {
    id: 1,
    name: 'Executive Business Suit',
    brand: 'Premium Formal Wear',
    price: 12999,
    originalPrice: 15999,
    rating: 4.8,
    reviews: 128,
    badge: 'Premium',
    inStock: true,
    category: 'Suits & Blazers',
    sku: 'BS-001-NAVY-42',
    description: 'Experience unparalleled sophistication with our Executive Business Suit. Meticulously crafted from premium wool blend fabric, this suit offers the perfect balance of comfort and style for the modern professional.',
    features: [
      'Premium wool blend fabric (70% wool, 30% polyester)',
      'Modern slim fit silhouette',
      'Fully lined jacket with interior pockets',
      'Flat-front trousers with adjustable waist',
      ' wrinkle-resistant and breathable',
      'Dry clean only for best results'
    ],
    images: [
      "/images/mens-formal-enhanced.svg",
      "/images/business-suit.svg",
      "/images/womens-formal-enhanced.svg",
      "/images/charcoal-blazer.svg"
    ],
    sizes: ['38', '40', '42', '44', '46', '48', '50'],
    colors: [
      { name: 'Navy', value: '#000080', image: "/images/mens-formal-enhanced.svg" },
      { name: 'Charcoal', value: '#36454F', image: "/images/charcoal-blazer.svg" },
      { name: 'Black', value: '#000000', image: "/images/business-suit.svg" }
    ],
    specifications: {
      'Material': 'Premium Wool Blend',
      'Fit': 'Slim Fit',
      'Sleeve': 'Long Sleeve',
      'Closure': 'Two Button',
      'Lining': 'Full Lining',
      'Care': 'Dry Clean Only'
    }
  };

  const reviews = [
    {
      id: 1,
      user: 'John Smith',
      rating: 5,
      date: '2024-01-15',
      title: 'Excellent Quality Suit',
      content: 'This suit exceeded my expectations. The fabric feels premium, the fit is perfect, and it looks incredibly professional. Worth every penny!',
      helpful: 23,
      verified: true
    },
    {
      id: 2,
      user: 'Sarah Johnson',
      rating: 4,
      date: '2024-01-10',
      title: 'Great Value for Money',
      content: 'Very impressed with the quality at this price point. The only minor issue was that I needed to get the trousers hemmed, but that\'s normal for off-the-rack suits.',
      helpful: 15,
      verified: true
    },
    {
      id: 3,
      user: 'Michael Chen',
      rating: 5,
      date: '2024-01-05',
      title: 'Perfect for Business Meetings',
      content: 'This suit has become my go-to for important meetings. It\'s comfortable enough for all-day wear and always looks sharp.',
      helpful: 18,
      verified: true
    }
  ];

  const relatedProducts = [
    {
      id: 2,
      name: 'Charcoal Gray Blazer',
      price: 7999,
      originalPrice: 9999,
      rating: 4.6,
      image: "/images/charcoal-blazer.svg",
      badge: 'Bestseller'
    },
    {
      id: 3,
      name: 'Professional Dress Shirt',
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      image: "/images/white-dress-shirt.svg",
      badge: 'Sale'
    },
    {
      id: 4,
      name: 'Oxford Formal Shoes',
      price: 5999,
      originalPrice: 7999,
      rating: 4.7,
      image: "/images/formal-shoes-enhanced.svg",
      badge: 'Trending'
    }
  ];

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      showToast('Please select size and color', 'error');
      return;
    }
    
    try {
      addToCart(product, {
        quantity,
        selectedSize,
        selectedColor
      });
      
      showToast(`Added ${quantity} item(s) to cart!`, 'success');
      openCart();
    } catch (error) {
      showToast(error.message || 'Failed to add to cart', 'error');
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    showToast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', 'info');
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out this ${product.name}!`;
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
      case 'pinterest':
        shareUrl = `https://pinterest.com/pin/create/button/?url=${url}&media=${product.images[0]}&description=${text}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${text}&body=${url}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank');
      showToast(`Shared on ${platform}!`, 'success');
    }
    setShowShareMenu(false);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewRating === 0 || !reviewText.trim()) {
      showToast('Please provide a rating and review', 'error');
      return;
    }
    showToast('Review submitted successfully!', 'success');
    setReviewRating(0);
    setReviewText('');
  };

  const handleImageZoom = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const zoomedImage = document.getElementById('zoomed-image');
    if (zoomedImage) {
      zoomedImage.style.transformOrigin = `${x}% ${y}%`;
    }
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <FaChevronLeft className="text-gray-700 dark:text-gray-300" />
              </motion.button>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                {product.name}
              </h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative">
              <div 
                className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleImageZoom}
              >
                <img
                  id="zoomed-image"
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className={cn(
                    'w-full h-96 object-cover transition-transform duration-300',
                    isZoomed ? 'scale-150' : 'scale-100'
                  )}
                />
                
                {/* Zoom Toggle */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                >
                  {isZoomed ? <FaCompress /> : <FaExpand />}
                </motion.button>

                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Discount Badge */}
                {discount > 0 && (
                  <div className="absolute top-16 left-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      -{discount}%
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex space-x-4 overflow-x-auto">
              {product.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    'flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors',
                    selectedImage === index
                      ? 'border-purple-600'
                      : 'border-gray-200 dark:border-gray-700'
                  )}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Brand */}
            <div>
              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-2">
                {product.brand}
              </p>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={cn(
                          i < Math.floor(product.rating) ? 'fill-current' : ''
                        )}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600 dark:text-gray-400">
                  SKU: {product.sku}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={cn(
                'w-3 h-3 rounded-full',
                product.inStock ? 'bg-green-500' : 'bg-red-500'
              )} />
              <span className="text-gray-600 dark:text-gray-400">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Color: {selectedColor || 'Select'}
              </h3>
              <div className="flex space-x-3">
                {product.colors.map((color) => (
                  <motion.button
                    key={color.name}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedColor(color.name)}
                    className={cn(
                      'relative p-1 rounded-lg border-2 transition-colors',
                      selectedColor === color.name
                        ? 'border-purple-600'
                        : 'border-gray-200 dark:border-gray-700'
                    )}
                  >
                    <img
                      src={color.image}
                      alt={color.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                    {selectedColor === color.name && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-purple-600 rounded-full" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Size: {selectedSize || 'Select'}
              </h3>
              <div className="grid grid-cols-7 gap-2">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'px-3 py-2 rounded-lg border-2 font-medium transition-colors',
                      selectedSize === size
                        ? 'border-purple-600 bg-purple-600 text-white'
                        : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300'
                    )}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quantity
              </h3>
              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <FaMinus className="text-gray-600 dark:text-gray-400" />
                </motion.button>
                <span className="text-xl font-semibold text-gray-900 dark:text-white w-12 text-center">
                  {quantity}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <FaPlus className="text-gray-600 dark:text-gray-400" />
                </motion.button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <GradientButton
                className="flex-1 w-full sm:w-auto text-sm sm:text-base py-3 sm:py-4 px-4 sm:px-6"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <FaShoppingCart className="mr-2 text-sm sm:text-base" />
                <span className="hidden sm:inline">Add to Cart</span>
                <span className="sm:hidden">Add to Cart</span>
              </GradientButton>
              
              <div className="flex space-x-2 sm:space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWishlist}
                  className={cn(
                    'p-3 sm:p-4 rounded-xl border-2 transition-colors flex-shrink-0',
                    isWishlisted
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  )}
                >
                  <FaHeart className={cn(
                    'text-lg sm:text-xl',
                    isWishlisted ? 'text-red-500 fill-current' : 'text-gray-600 dark:text-gray-400'
                  )} />
                </motion.button>

                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="p-3 sm:p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 flex-shrink-0"
                  >
                    <FaShare className="text-lg sm:text-xl text-gray-600 dark:text-gray-400" />
                  </motion.button>

                {/* Share Menu */}
                <AnimatePresence>
                  {showShareMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-2 z-50"
                    >
                      {[
                        { platform: 'facebook', icon: FaFacebook, color: 'text-blue-600' },
                        { platform: 'twitter', icon: FaTwitter, color: 'text-blue-400' },
                        { platform: 'pinterest', icon: FaPinterest, color: 'text-red-600' },
                        { platform: 'email', icon: FaEnvelope, color: 'text-gray-600' }
                      ].map(({ platform, icon: Icon, color }) => (
                        <motion.button
                          key={platform}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleShare(platform)}
                          className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Icon className={color} />
                          <span className="capitalize text-gray-700 dark:text-gray-300">
                            {platform}
                          </span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <FaTruck className="text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Free Shipping</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">On orders above ₹999</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <FaUndo className="text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Easy Returns</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <GlassCard className="p-8">
            <div className="flex space-x-8 border-b border-gray-200 dark:border-gray-700 mb-8">
              {['description', 'specifications', 'reviews'].map((tab) => (
                <motion.button
                  key={tab}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'pb-4 font-medium transition-colors border-b-2 -mb-0.5',
                    activeTab === tab
                      ? 'text-purple-600 border-purple-600'
                      : 'text-gray-600 dark:text-gray-400 border-transparent hover:text-gray-900 dark:hover:text-white'
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Description
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Features
                    </h3>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <FaCheck className="text-green-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === 'specifications' && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    Specifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                        <span className="text-gray-600 dark:text-gray-400">{key}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  {/* Review Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
                        {product.rating}
                      </div>
                      <div className="flex justify-center text-yellow-400 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={cn(
                              i < Math.floor(product.rating) ? 'fill-current' : ''
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Based on {product.reviews} reviews
                      </p>
                    </div>

                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div key={rating} className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                            {rating}
                          </span>
                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full"
                              style={{ width: `${rating === 5 ? 70 : rating === 4 ? 20 : 10}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                            {rating === 5 ? 70 : rating === 4 ? 20 : 10}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Write Review */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                      Write a Review
                    </h3>
                    <form onSubmit={handleReviewSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Rating
                        </label>
                        <div className="flex space-x-2">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <motion.button
                              key={rating}
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setReviewRating(rating)}
                              className="text-2xl"
                            >
                              <FaStar
                                className={cn(
                                  rating <= reviewRating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                )}
                              />
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Your Review
                        </label>
                        <textarea
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          rows={4}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                          placeholder="Share your experience with this product..."
                        />
                      </div>

                      <GradientButton type="submit">
                        Submit Review
                      </GradientButton>
                    </form>
                  </div>

                  {/* Reviews List */}
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                                <FaUser className="text-purple-600 dark:text-purple-400" />
                              </div>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-medium text-gray-900 dark:text-white">
                                    {review.user}
                                  </h4>
                                  {review.verified && (
                                    <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full">
                                      Verified Purchase
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {formatDate(review.date)}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={cn(
                                  i < review.rating ? 'fill-current' : ''
                                )}
                              />
                            ))}
                          </div>
                        </div>

                        <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                          {review.title}
                        </h5>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {review.content}
                        </p>

                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Helpful ({review.helpful})
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400"
                          >
                            <FaThumbsUp />
                            <span>Yes</span>
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400"
                          >
                            <FaThumbsDown />
                            <span>No</span>
                          </motion.button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <GlassCard key={relatedProduct.id} hover className="overflow-hidden">
                <div className="relative">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover"
                  />
                  {relatedProduct.badge && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {relatedProduct.badge}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {relatedProduct.name}
                  </h3>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={cn(
                            i < Math.floor(relatedProduct.rating) ? 'fill-current' : ''
                          )}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                      {relatedProduct.rating}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatPrice(relatedProduct.price)}
                      </span>
                      {relatedProduct.originalPrice > relatedProduct.price && (
                        <span className="ml-2 text-sm text-gray-500 line-through">
                          {formatPrice(relatedProduct.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <GradientButton className="w-full" size="sm">
                    View Product
                  </GradientButton>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
