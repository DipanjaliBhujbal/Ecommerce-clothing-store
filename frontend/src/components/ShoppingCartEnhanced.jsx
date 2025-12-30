import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaShoppingCart, FaTimes, FaPlus, FaMinus, FaTrash, FaHeart, 
  FaTag, FaTruck, FaShieldAlt, FaArrowRight, FaCheck, FaGift
} from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle } from './ui/Common';
import { cn, formatPrice } from '../utils/cn';

const ShoppingCart = ({ showToast, isOpen, onClose }) => {
  const { isDark } = useTheme();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Executive Business Suit',
      price: 12999,
      originalPrice: 15999,
      quantity: 1,
      size: '42',
      color: 'Navy',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      inStock: true
    },
    {
      id: 2,
      name: 'Charcoal Gray Blazer',
      price: 7999,
      originalPrice: 9999,
      quantity: 2,
      size: '40',
      color: 'Charcoal',
      image: 'https://images.unsplash.com/photo-1594930282638-08d9be12a55c?w=100&h=100&fit=crop',
      inStock: true
    },
    {
      id: 3,
      name: 'Professional Dress Shirt',
      price: 2499,
      originalPrice: 2999,
      quantity: 1,
      size: 'M',
      color: 'White',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=100&fit=crop',
      inStock: false
    }
  ]);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    showToast('Item removed from cart', 'info');
  };

  const moveToWishlist = (itemId) => {
    const item = cartItems.find(item => item.id === itemId);
    if (item) {
      removeItem(itemId);
      showToast(`${item.name} moved to wishlist!`, 'success');
    }
  };

  const applyPromoCode = () => {
    if (!promoCode.trim()) {
      showToast('Please enter a promo code', 'error');
      return;
    }

    setIsApplyingPromo(true);
    
    // Simulate API call
    setTimeout(() => {
      if (promoCode.toUpperCase() === 'SAVE10') {
        setAppliedPromo({ code: promoCode.toUpperCase(), discount: 10 });
        showToast('Promo code applied successfully!', 'success');
      } else if (promoCode.toUpperCase() === 'SAVE20') {
        setAppliedPromo({ code: promoCode.toUpperCase(), discount: 20 });
        showToast('Promo code applied successfully!', 'success');
      } else {
        showToast('Invalid promo code', 'error');
      }
      setIsApplyingPromo(false);
    }, 1000);
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    setPromoCode('');
    showToast('Promo code removed', 'info');
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateDiscount = () => {
    const subtotal = calculateSubtotal();
    return appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0;
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal >= 999 ? 0 : 99;
  };

  const calculateTax = () => {
    return (calculateSubtotal() - calculateDiscount()) * 0.18; // 18% GST
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount() + calculateShipping() + calculateTax();
  };

  const handleCheckout = () => {
    const outOfStockItems = cartItems.filter(item => !item.inStock);
    if (outOfStockItems.length > 0) {
      showToast('Please remove out of stock items', 'error');
      return;
    }
    
    showToast('Proceeding to checkout...', 'success');
    onClose();
  };

  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const shipping = calculateShipping();
  const tax = calculateTax();
  const total = calculateTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Cart Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <FaShoppingCart className="text-xl text-purple-600" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Shopping Cart ({cartItems.length})
                </h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <FaTimes className="text-gray-600 dark:text-gray-400" />
              </motion.button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <FaShoppingCart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Add some items to get started!
                  </p>
                  <GradientButton onClick={onClose}>
                    Continue Shopping
                  </GradientButton>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            Size: {item.size} | Color: {item.color}
                          </p>
                          
                          {!item.inStock && (
                            <div className="inline-flex items-center space-x-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 px-2 py-1 rounded text-xs mb-2">
                              <FaTimes />
                              <span>Out of Stock</span>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-gray-900 dark:text-white">
                                {formatPrice(item.price)}
                              </span>
                              {item.originalPrice > item.price && (
                                <span className="text-sm text-gray-500 line-through">
                                  {formatPrice(item.originalPrice)}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                              >
                                <FaMinus className="text-xs text-gray-600 dark:text-gray-400" />
                              </motion.button>
                              
                              <span className="w-8 text-center font-medium text-gray-900 dark:text-white">
                                {item.quantity}
                              </span>
                              
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                              >
                                <FaPlus className="text-xs text-gray-600 dark:text-gray-400" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => moveToWishlist(item.id)}
                          className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700 dark:text-purple-400"
                        >
                          <FaHeart />
                          <span>Move to Wishlist</span>
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeItem(item.id)}
                          className="flex items-center space-x-2 text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                        >
                          <FaTrash />
                          <span>Remove</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-200 dark:border-gray-700 p-6 space-y-4">
                {/* Promo Code */}
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter promo code"
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                    <GradientButton
                      onClick={applyPromoCode}
                      loading={isApplyingPromo}
                      disabled={appliedPromo !== null}
                    >
                      {appliedPromo ? 'Applied' : 'Apply'}
                    </GradientButton>
                  </div>
                  
                  {appliedPromo && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 p-3 rounded-lg"
                    >
                      <div className="flex items-center space-x-2">
                        <FaTag />
                        <span className="text-sm font-medium">
                          {appliedPromo.code} applied ({appliedPromo.discount}% off)
                        </span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={removePromoCode}
                        className="text-green-600 hover:text-green-700"
                      >
                        <FaTimes />
                      </motion.button>
                    </motion.div>
                  )}
                </div>

                {/* Price Details */}
                <GlassCard className="p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600">Discount</span>
                      <span className="font-medium text-green-600">
                        -{formatPrice(discount)}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Tax (18%)</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatPrice(tax)}
                    </span>
                  </div>
                  
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        Total
                      </span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </GlassCard>

                {/* Free Shipping Banner */}
                {subtotal < 999 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-4"
                  >
                    <div className="flex items-center space-x-3">
                      <FaTruck className="text-purple-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
                          Add {formatPrice(999 - subtotal)} more for FREE shipping!
                        </p>
                        <div className="mt-2 bg-purple-200 dark:bg-purple-800 rounded-full h-2">
                          <div
                            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(subtotal / 999) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaShieldAlt className="text-purple-600" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaUndo className="text-purple-600" />
                    <span>Easy Returns</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <GradientButton
                  className="w-full"
                  onClick={handleCheckout}
                  disabled={cartItems.length === 0}
                >
                  Proceed to Checkout
                  <FaArrowRight className="ml-2" />
                </GradientButton>

                {/* Continue Shopping */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="w-full py-3 text-center text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  Continue Shopping
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ShoppingCart;
