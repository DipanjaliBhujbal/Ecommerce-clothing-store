import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaFilter, FaSort, FaHeart, FaShoppingCart, FaEye, FaStar, 
  FaTimes, FaSlidersH, FaSearch, FaGrid, FaList, FaChevronDown,
  FaTag, FaTshirt, FaShoePrints, FaHatCowboy, FaGem
} from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle, SkeletonLoader } from './ui/Common';
import { cn, formatPrice, calculateDiscount } from '../utils/cn';

const ProductListing = ({ showToast }) => {
  const { isDark } = useTheme();
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [cart, setCart] = useState(new Set());

  const categories = [
    { id: 'all', name: 'All Products', icon: FaTshirt },
    { id: 'suits', name: 'Suits & Blazers', icon: FaTshirt },
    { id: 'shirts', name: 'Shirts', icon: FaTshirt },
    { id: 'pants', name: 'Pants & Trousers', icon: FaTshirt },
    { id: 'shoes', name: 'Shoes', icon: FaShoePrints },
    { id: 'accessories', name: 'Accessories', icon: FaHatCowboy }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Navy', value: '#000080' },
    { name: 'Gray', value: '#808080' },
    { name: 'Brown', value: '#8B4513' },
    { name: 'Blue', value: '#0000FF' },
    { name: 'Red', value: '#FF0000' },
    { name: 'Green', value: '#008000' }
  ];

  const products = [
    {
      id: 1,
      name: 'Executive Business Suit',
      category: 'suits',
      price: 12999,
      originalPrice: 15999,
      rating: 4.8,
      reviews: 128,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
      badge: 'Premium',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Black', 'Navy', 'Gray'],
      description: 'Premium wool blend business suit perfect for executive meetings'
    },
    {
      id: 2,
      name: 'Charcoal Gray Blazer',
      category: 'suits',
      price: 7999,
      originalPrice: 9999,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1594930282638-08d9be12a55c?w=400&h=500&fit=crop',
      badge: 'Bestseller',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Gray', 'Black', 'Navy'],
      description: 'Versatile charcoal blazer for any professional occasion'
    },
    {
      id: 3,
      name: 'Professional Dress Shirt',
      category: 'shirts',
      price: 2499,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
      badge: 'Sale',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Blue', 'Gray'],
      description: 'Crisp cotton dress shirt with modern fit'
    },
    {
      id: 4,
      name: 'Oxford Formal Shoes',
      category: 'shoes',
      price: 5999,
      originalPrice: 7999,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
      badge: 'Trending',
      sizes: ['7', '8', '9', '10', '11', '12'],
      colors: ['Black', 'Brown'],
      description: 'Classic Oxford shoes in genuine leather'
    },
    {
      id: 5,
      name: 'Classic Polo Shirt',
      category: 'shirts',
      price: 1999,
      originalPrice: 2499,
      rating: 4.4,
      reviews: 92,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
      badge: 'New',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Navy', 'Red', 'Green'],
      description: 'Comfortable polo shirt for smart casual occasions'
    },
    {
      id: 6,
      name: 'Modern Dress Pants',
      category: 'pants',
      price: 3499,
      originalPrice: 4299,
      rating: 4.6,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
      badge: 'Popular',
      sizes: ['28', '30', '32', '34', '36', '38'],
      colors: ['Black', 'Navy', 'Gray', 'Brown'],
      description: 'Modern fit dress pants with stretch comfort'
    },
    {
      id: 7,
      name: 'Leather Belt',
      category: 'accessories',
      price: 1299,
      originalPrice: 1599,
      rating: 4.3,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=400&h=500&fit=crop',
      badge: 'Essential',
      sizes: ['One Size'],
      colors: ['Black', 'Brown'],
      description: 'Genuine leather belt with classic buckle'
    },
    {
      id: 8,
      name: 'Silk Tie',
      category: 'accessories',
      price: 899,
      originalPrice: 1299,
      rating: 4.2,
      reviews: 23,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
      badge: 'Classic',
      sizes: ['One Size'],
      colors: ['Navy', 'Red', 'Burgundy'],
      description: 'Luxurious silk tie for formal occasions'
    }
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' },
    { value: 'discount', label: 'Best Discount' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesSize = selectedSizes.length === 0 || selectedSizes.some(size => product.sizes.includes(size));
    const matchesColor = selectedColors.length === 0 || selectedColors.some(color => product.colors.includes(color));
    
    return matchesCategory && matchesSearch && matchesPrice && matchesSize && matchesColor;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      case 'discount':
        return calculateDiscount(b.originalPrice, b.price) - calculateDiscount(a.originalPrice, a.price);
      default:
        return 0;
    }
  });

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

  const toggleCart = (productId) => {
    const newCart = new Set(cart);
    if (newCart.has(productId)) {
      newCart.delete(productId);
      showToast('Removed from cart', 'info');
    } else {
      newCart.add(productId);
      showToast('Added to cart!', 'success');
    }
    setCart(newCart);
  };

  const toggleSize = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors(prev => 
      prev.includes(color) 
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setPriceRange([0, 20000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSearchQuery('');
  };

  const ProductCard = ({ product, layout = 'grid' }) => {
    const discount = calculateDiscount(product.originalPrice, product.price);
    
    if (layout === 'list') {
      return (
        <GlassCard className="p-6">
          <div className="flex gap-6">
            <div className="relative w-48 h-48 flex-shrink-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute top-4 left-4 space-y-2">
                {product.badge && (
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {product.badge}
                  </span>
                )}
                {discount > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    -{discount}%
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center mb-4">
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
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-lg text-gray-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleWishlist(product.id)}
                    className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    <FaHeart className={cn(
                      'text-xl',
                      wishlist.has(product.id) ? 'text-red-500 fill-current' : 'text-gray-600 dark:text-gray-400'
                    )} />
                  </motion.button>
                  
                  <GradientButton
                    onClick={() => toggleCart(product.id)}
                    className={cn(
                      cart.has(product.id) ? 'bg-green-600 hover:bg-green-700' : ''
                    )}
                  >
                    {cart.has(product.id) ? 'In Cart' : 'Add to Cart'}
                  </GradientButton>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      );
    }

    return (
      <GlassCard hover className="overflow-hidden group">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 space-y-2">
            {product.badge && (
              <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                -{discount}%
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
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
            >
              <FaEye className="text-lg text-gray-600" />
            </motion.button>
          </div>

          {/* Quick Add */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <GradientButton
              className="w-full"
              onClick={() => toggleCart(product.id)}
            >
              {cart.has(product.id) ? 'In Cart' : 'Quick Add'}
            </GradientButton>
          </motion.div>
        </div>
        
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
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
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="ml-2 text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Shop</h1>
              
              {/* Search Bar */}
              <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-2 w-96">
                <FaSearch className="text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none text-gray-700 dark:text-gray-300 flex-1"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <FaSort className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    viewMode === 'grid' ? 'bg-white dark:bg-gray-700 text-purple-600' : 'text-gray-600 dark:text-gray-400'
                  )}
                >
                  <FaGrid />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    viewMode === 'list' ? 'bg-white dark:bg-gray-700 text-purple-600' : 'text-gray-600 dark:text-gray-400'
                  )}
                >
                  <FaList />
                </motion.button>
              </div>

              {/* Filter Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  'flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors',
                  showFilters ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                )}
              >
                <FaSlidersH />
                <span className="hidden md:inline">Filters</span>
                {(selectedCategory !== 'all' || selectedSizes.length > 0 || selectedColors.length > 0) && (
                  <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                    {selectedCategory !== 'all' ? 1 : 0} + {selectedSizes.length} + {selectedColors.length}
                  </span>
                )}
              </motion.button>

              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Filters Sidebar */}
        <AnimatePresence>
          {showFilters && (
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen sticky top-16 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Filters</h2>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-purple-600 hover:text-purple-700 dark:text-purple-400"
                  >
                    Clear All
                  </button>
                </div>

                {/* Categories */}
                <div className="mb-8">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-4">Category</h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <motion.button
                        key={category.id}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedCategory(category.id)}
                        className={cn(
                          'w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors',
                          selectedCategory === category.id
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        )}
                      >
                        <category.icon className="w-5 h-5" />
                        <span>{category.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-8">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {formatPrice(priceRange[0])}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {formatPrice(priceRange[1])}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="20000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Sizes */}
                <div className="mb-8">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-4">Size</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {sizes.map(size => (
                      <motion.button
                        key={size}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleSize(size)}
                        className={cn(
                          'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                          selectedSizes.includes(size)
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        )}
                      >
                        {size}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div className="mb-8">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-4">Color</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {colors.map(color => (
                      <motion.button
                        key={color.name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleColor(color.name)}
                        className={cn(
                          'relative p-3 rounded-lg border-2 transition-colors',
                          selectedColors.includes(color.name)
                            ? 'border-purple-600'
                            : 'border-gray-200 dark:border-gray-600'
                        )}
                        title={color.name}
                      >
                        <div
                          className="w-full h-6 rounded"
                          style={{ backgroundColor: color.value }}
                        />
                        {selectedColors.includes(color.name) && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2 h-2 bg-purple-600 rounded-full" />
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        <main className="flex-1 p-6">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              Showing {sortedProducts.length} of {products.length} products
            </p>
            
            {/* Mobile Filter Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-xl"
            >
              <FaSlidersH />
              <span>Filters</span>
            </motion.button>
          </div>

          {/* Products */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-12">
              <FaSearch className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No products found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try adjusting your filters or search terms
              </p>
              <GradientButton onClick={clearFilters}>
                Clear Filters
              </GradientButton>
            </div>
          ) : (
            <div className={cn(
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                : 'space-y-6'
            )}>
              {sortedProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} layout={viewMode} />
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListing;
