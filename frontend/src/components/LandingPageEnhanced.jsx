import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShoppingBag, FaHeart, FaStar, FaTruck, FaShieldAlt, FaUndo, FaArrowRight, FaPlay, FaChevronDown, FaShoppingCart, FaUser, FaTags, FaShippingFast, FaAward, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle, SkeletonLoader } from './ui/Common';
import { cn, formatPrice } from '../utils/cn';

const LandingPage = ({ showToast }) => {
  const { isDark, colors } = useTheme();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(new Set());

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const heroSlides = [
    {
      id: 1,
      title: "Professional Collection 2024",
      subtitle: "Elevate Your Wardrobe",
      description: "Discover our premium formal wear collection designed for the modern professional. From boardroom meetings to business dinners.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=600&fit=crop",
      cta: "Shop Now",
      secondaryCta: "Explore Collections"
    },
    {
      id: 2,
      title: "Executive Excellence",
      subtitle: "Crafted for Success",
      description: "Experience premium quality formal wear with meticulous attention to detail and superior craftsmanship.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=600&fit=crop",
      cta: "Discover Premium",
      secondaryCta: "View Catalog"
    },
    {
      id: 3,
      title: "Timeless Elegance",
      subtitle: "Style That Lasts",
      description: "Shop our classic formal collection featuring timeless designs that never go out of style.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop",
      cta: "Shop Classics",
      secondaryCta: "Learn More"
    }
  ];

  const categories = [
    {
      id: 1,
      name: "Business Wear",
      icon: "👔",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      link: "/men",
      color: "#667eea",
      description: "Professional suits and blazers"
    },
    {
      id: 2,
      name: "Women's Formal",
      icon: "👗",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop",
      link: "/women",
      color: "#ec4899",
      description: "Elegant dresses and skirts"
    },
    {
      id: 3,
      name: "Formal Shoes",
      icon: "👞",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
      link: "/shoes",
      color: "#f59e0b",
      description: "Premium footwear collection"
    },
    {
      id: 4,
      name: "Dress Pants",
      icon: "👖",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=300&fit=crop",
      link: "/pants",
      color: "#10b981",
      description: "Tailored trousers and pants"
    },
    {
      id: 5,
      name: "Accessories",
      icon: "🎩",
      image: "https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=400&h=300&fit=crop",
      link: "/accessories",
      color: "#8b5cf6",
      description: "Ties, belts, and more"
    },
    {
      id: 6,
      name: "Casual Premium",
      icon: "👕",
      image: "https://images.unsplash.com/photo-1516252634198-4a1449700d45?w=400&h=300&fit=crop",
      link: "/casual",
      color: "#ef4444",
      description: "Smart casual collection"
    }
  ];

  const trendingProducts = [
    {
      id: 1,
      name: "Executive Business Suit",
      price: 12999,
      originalPrice: 15999,
      rating: 4.8,
      reviews: 128,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
      badge: "Premium"
    },
    {
      id: 2,
      name: "Charcoal Gray Blazer",
      price: 7999,
      originalPrice: 9999,
      rating: 4.6,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1594930282638-08d9be12a55c?w=300&h=400&fit=crop",
      badge: "Bestseller"
    },
    {
      id: 3,
      name: "Professional Dress Shirt",
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop",
      badge: "Sale"
    },
    {
      id: 4,
      name: "Oxford Formal Shoes",
      price: 5999,
      originalPrice: 7999,
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=400&fit=crop",
      badge: "Trending"
    },
    {
      id: 5,
      name: "Classic Polo Shirt",
      price: 1999,
      originalPrice: 2499,
      rating: 4.4,
      reviews: 92,
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop",
      badge: "New"
    },
    {
      id: 6,
      name: "Modern Casual Wear",
      price: 3499,
      originalPrice: 4299,
      rating: 4.6,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1516252634198-4a1449700d45?w=300&h=400&fit=crop",
      badge: "Popular"
    }
  ];

  const trustBadges = [
    { 
      icon: FaShippingFast, 
      title: "Free Shipping", 
      description: "On orders above ₹999", 
      color: "#10b981"
    },
    { 
      icon: FaShieldAlt, 
      title: "Secure Payment", 
      description: "100% secure transactions", 
      color: "#6366f1"
    },
    { 
      icon: FaUndo, 
      title: "Easy Returns", 
      description: "30-day return policy", 
      color: "#f59e0b"
    },
    { 
      icon: FaAward, 
      title: "Quality Guarantee", 
      description: "Premium quality assured", 
      color: "#8b5cf6"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const toggleWishlist = (productId) => {
    const newWishlist = new Set(wishlist);
    if (newWishlist.has(productId)) {
      newWishlist.delete(productId);
      showToast('Removed from wishlist', 'info');
    } else {
      newWishlist.add(productId);
      showToast('Added to wishlist!', 'success');
    }
    setWishlist(newWishlist);
  };

  const addToCart = (product) => {
    showToast(`${product.name} added to cart!`, 'success');
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SkeletonLoader lines={3} height="h-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Navigation Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-black/40 border-b border-white/20 dark:border-white/10"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <motion.div 
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                👔 FormalWear
              </motion.div>
              
              <nav className="hidden md:flex space-x-6">
                {['Home', 'Shop', 'Collections', 'About', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    whileHover={{ y: -2 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-2">
                <FaSearch className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none text-gray-700 dark:text-gray-300 w-48"
                />
              </div>

              {/* Action Buttons */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <FaUser className="text-gray-700 dark:text-gray-300" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
              >
                <FaShoppingCart className="text-gray-700 dark:text-gray-300" />
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </motion.button>

              <ThemeToggle />

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/20 dark:border-white/10"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {['Home', 'Shop', 'Collections', 'About', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="absolute inset-0"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative h-full">
              <img 
                src={heroSlides[currentSlide].image} 
                alt={heroSlides[currentSlide].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
            </div>
          </motion.div>
        </AnimatePresence>
        
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {heroSlides[currentSlide].title}
            </motion.h1>
            
            <motion.h2 
              className="text-2xl md:text-3xl mb-4 text-purple-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {heroSlides[currentSlide].subtitle}
            </motion.h2>
            
            <motion.p 
              className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {heroSlides[currentSlide].description}
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <GradientButton
                size="lg"
                onClick={() => showToast('Shopping soon!', 'info')}
              >
                {heroSlides[currentSlide].cta}
                <FaArrowRight />
              </GradientButton>
              
              <GradientButton
                variant="outline"
                size="lg"
                onClick={() => showToast('Explore collections!', 'info')}
              >
                {heroSlides[currentSlide].secondaryCta}
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
          <button 
            onClick={prevSlide}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
            aria-label="Previous slide"
          >
            <FaArrowRight className="rotate-180" />
          </button>
          
          <div className="flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all duration-300',
                  index === currentSlide 
                    ? 'bg-white w-8' 
                    : 'bg-white/50 hover:bg-white/75'
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          
          <button 
            onClick={nextSlide}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
            aria-label="Next slide"
          >
            <FaArrowRight />
          </button>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FaChevronDown className="text-2xl" />
        </motion.div>
      </section>

      {/* Category Tiles */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Shop by Category</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Explore our curated collections</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => showToast(`Browsing ${category.name}`, 'info')}
              >
                <GlassCard hover className="overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <div className="text-4xl mb-2">{category.icon}</div>
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-sm text-center px-4">{category.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Trending Now</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Discover what's hot this season</p>
          </motion.div>

          <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
            {trendingProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="flex-shrink-0 w-72"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard hover className="overflow-hidden">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-80 object-cover"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 space-y-2">
                      <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {product.badge}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="absolute top-4 right-4 space-y-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleWishlist(product.id)}
                        className="p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                      >
                        <FaHeart className={cn(
                          'text-lg',
                          wishlist.has(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'
                        )} />
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center mb-3">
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
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="ml-2 text-lg text-gray-500 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <GradientButton
                      className="w-full"
                      onClick={() => addToCart(product)}
                    >
                      <FaShoppingCart />
                      Add to Cart
                    </GradientButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="text-center p-8">
                  <badge.icon 
                    className="text-4xl mx-auto mb-4"
                    style={{ color: badge.color }}
                  />
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                    {badge.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {badge.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 text-white">Stay in Style</h2>
            <p className="text-xl mb-8 text-purple-100">
              Get exclusive offers and be the first to know about new collections
            </p>
            <form 
              className="max-w-md mx-auto flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                showToast('Successfully subscribed!', 'success');
              }}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/50"
                required
              />
              <GradientButton type="submit" className="bg-white text-purple-600 hover:bg-gray-100">
                Subscribe
                <FaArrowRight />
              </GradientButton>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
