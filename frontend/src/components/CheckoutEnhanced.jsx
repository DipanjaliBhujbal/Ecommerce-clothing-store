import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaMapMarkerAlt, FaCreditCard, FaCheck, FaArrowRight, FaArrowLeft,
  FaLock, FaShieldAlt, FaTruck, FaUndo, FaPlus, FaMinus,
  FaEye, FaEyeSlash, FaGoogle, FaFacebook, FaApple,
  FaRegCreditCard, FaMoneyBillWave, FaWallet
} from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle, FloatingLabelInput } from './ui/Common';
import { cn, formatPrice } from '../utils/cn';

const Checkout = ({ showToast }) => {
  const { isDark } = useTheme() = useTheme();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    address: '123 Fashion Street',
    apartment: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
    saveAddress: true
  });

  const [billingAddress, setBillingAddress] = useState({
    sameAsShipping: true,
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveCard: true
  });

  const [orderItems] = useState([
    {
      id: 1,
      name: 'Executive Business Suit',
      price: 12999,
      quantity: 1,
      size: '42',
      color: 'Navy',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop'
    },
    {
      id: 2,
      name: 'Charcoal Gray Blazer',
      price: 7999,
      quantity: 2,
      size: '40',
      color: 'Charcoal',
      image: 'https://images.unsplash.com/photo-1594930282638-08d9be12a55c?w=80&h=80&fit=crop'
    }
  ]);

  const steps = [
    { id: 1, name: 'Shipping', icon: FaMapMarkerAlt },
    { id: 2, name: 'Payment', icon: FaCreditCard },
    { id: 3, name: 'Review', icon: FaCheck }
  ];

  const subtotal = 28997;
  const discount = 0;
  const shipping = 0; // Free shipping
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      showToast('Order placed successfully!', 'success');
    }, 3000);
  };

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        return shippingAddress.firstName && shippingAddress.lastName && 
               shippingAddress.email && shippingAddress.phone && 
               shippingAddress.address && shippingAddress.city && 
               shippingAddress.state && shippingAddress.zipCode;
      case 2:
        if (paymentMethod === 'card') {
          return cardDetails.cardNumber && cardDetails.cardName && 
                 cardDetails.expiryDate && cardDetails.cvv;
        }
        return true;
      default:
        return true;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Shipping Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FloatingLabelInput
                label="First Name"
                value={shippingAddress.firstName}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, firstName: e.target.value }))}
              />
              <FloatingLabelInput
                label="Last Name"
                value={shippingAddress.lastName}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, lastName: e.target.value }))}
              />
            </div>

            <FloatingLabelInput
              label="Email Address"
              type="email"
              value={shippingAddress.email}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, email: e.target.value }))}
            />

            <FloatingLabelInput
              label="Phone Number"
              type="tel"
              value={shippingAddress.phone}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, phone: e.target.value }))}
            />

            <FloatingLabelInput
              label="Street Address"
              value={shippingAddress.address}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, address: e.target.value }))}
            />

            <FloatingLabelInput
              label="Apartment, suite, etc. (optional)"
              value={shippingAddress.apartment}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, apartment: e.target.value }))}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FloatingLabelInput
                label="City"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
              />
              <FloatingLabelInput
                label="State"
                value={shippingAddress.state}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, state: e.target.value }))}
              />
              <FloatingLabelInput
                label="ZIP Code"
                value={shippingAddress.zipCode}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, zipCode: e.target.value }))}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="saveAddress"
                checked={shippingAddress.saveAddress}
                onChange={(e) => setShippingAddress(prev => ({ ...prev, saveAddress: e.target.checked }))}
                className="rounded"
              />
              <label htmlFor="saveAddress" className="text-sm text-gray-600 dark:text-gray-400">
                Save this address for future orders
              </label>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Payment Method
            </h3>

            {/* Payment Method Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { id: 'card', name: 'Credit Card', icon: FaRegCreditCard },
                { id: 'wallet', name: 'Digital Wallet', icon: FaWallet },
                { id: 'cod', name: 'Cash on Delivery', icon: FaMoneyBillWave }
              ].map((method) => (
                <motion.button
                  key={method.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPaymentMethod(method.id)}
                  className={cn(
                    'p-4 rounded-xl border-2 transition-all',
                    paymentMethod === method.id
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  )}
                >
                  <method.icon className={cn(
                    'text-2xl mx-auto mb-2',
                    paymentMethod === method.id ? 'text-purple-600' : 'text-gray-600 dark:text-gray-400'
                  )} />
                  <p className={cn(
                    'font-medium',
                    paymentMethod === method.id ? 'text-purple-600' : 'text-gray-700 dark:text-gray-300'
                  )}>
                    {method.name}
                  </p>
                </motion.button>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4 mb-6">
                  <FaGoogle className="text-2xl text-red-500" />
                  <FaFacebook className="text-2xl text-blue-600" />
                  <FaApple className="text-2xl text-gray-800" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Or pay with card
                  </span>
                </div>

                <FloatingLabelInput
                  label="Card Number"
                  value={cardDetails.cardNumber}
                  onChange={(e) => setCardDetails(prev => ({ ...prev, cardNumber: e.target.value }))}
                  placeholder="1234 5678 9012 3456"
                />

                <FloatingLabelInput
                  label="Cardholder Name"
                  value={cardDetails.cardName}
                  onChange={(e) => setCardDetails(prev => ({ ...prev, cardName: e.target.value }))}
                  placeholder="John Doe"
                />

                <div className="grid grid-cols-2 gap-6">
                  <FloatingLabelInput
                    label="Expiry Date"
                    value={cardDetails.expiryDate}
                    onChange={(e) => setCardDetails(prev => ({ ...prev, expiryDate: e.target.value }))}
                    placeholder="MM/YY"
                  />
                  <div className="relative">
                    <FloatingLabelInput
                      label="CVV"
                      type={showPassword ? 'text' : 'password'}
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))}
                      placeholder="123"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="saveCard"
                    checked={cardDetails.saveCard}
                    onChange={(e) => setCardDetails(prev => ({ ...prev, saveCard: e.target.checked }))}
                    className="rounded"
                  />
                  <label htmlFor="saveCard" className="text-sm text-gray-600 dark:text-gray-400">
                    Save card for future purchases
                  </label>
                </div>
              </div>
            )}

            {paymentMethod === 'wallet' && (
              <div className="text-center py-8">
                <FaWallet className="text-6xl text-purple-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Digital Wallet Payment
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  You'll be redirected to complete your payment securely
                </p>
                <GradientButton>
                  Continue to Payment
                </GradientButton>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="text-center py-8">
                <FaMoneyBillWave className="text-6xl text-green-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Cash on Delivery
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Pay when you receive your order
                </p>
                <p className="text-sm text-gray-500">
                  Additional ₹50 handling fee applies
                </p>
              </div>
            )}

            {/* Security Badge */}
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <FaLock className="text-green-600" />
              <FaShieldAlt className="text-green-600" />
              <span>Your payment information is secure and encrypted</span>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Review Order
            </h3>

            {/* Order Items */}
            <div className="space-y-4">
              {orderItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Shipping Address */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Shipping Address
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {shippingAddress.firstName} {shippingAddress.lastName}<br />
                {shippingAddress.address}<br />
                {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
                {shippingAddress.country}
              </p>
            </div>

            {/* Payment Method */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Payment Method
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {paymentMethod === 'card' ? 'Credit Card' : 
                 paymentMethod === 'wallet' ? 'Digital Wallet' : 'Cash on Delivery'}
              </p>
            </div>

            {/* Order Summary */}
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Tax</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatPrice(tax)}
                </span>
              </div>
              <div className="border-t border-purple-200 dark:border-purple-800 pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    Total
                  </span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start space-x-2">
              <input type="checkbox" id="terms" className="mt-1 rounded" defaultChecked />
              <label htmlFor="terms" className="text-sm text-gray-600 dark:text-gray-400">
                I agree to the Terms of Service and Privacy Policy. I understand that this order is subject to the return policy.
              </label>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  if (orderComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900"
      >
        <GlassCard className="max-w-md w-full p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <FaCheck className="text-3xl text-green-600 dark:text-green-400" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Order Confirmed!
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Thank you for your order. We've sent a confirmation email with your order details.
          </p>
          
          <div className="text-left bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Order Number</p>
            <p className="font-mono font-bold text-gray-900 dark:text-white mb-4">
              ORD-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Estimated Delivery</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </p>
          </div>
          
          <div className="space-y-3">
            <GradientButton className="w-full">
              Track Order
            </GradientButton>
            <GradientButton variant="outline" className="w-full">
              Continue Shopping
            </GradientButton>
          </div>
        </GlassCard>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              Checkout
            </h1>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-4 md:space-x-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentStep(step.id)}
                  className={cn(
                    'flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all cursor-pointer',
                    currentStep >= step.id
                      ? 'bg-purple-600 border-purple-600 text-white'
                      : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400'
                  )}
                >
                  <step.icon className="text-lg" />
                </motion.div>
                
                <span className={cn(
                  'ml-3 font-medium hidden md:block',
                  currentStep >= step.id
                    ? 'text-purple-600 dark:text-purple-400'
                    : 'text-gray-600 dark:text-gray-400'
                )}>
                  {step.name}
                </span>
                
                {index < steps.length - 1 && (
                  <div className={cn(
                    'w-8 md:w-16 h-0.5 mx-4',
                    currentStep > step.id ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <GlassCard className="p-8">
              <AnimatePresence mode="wait">
                {renderStepContent()}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className={cn(
                    'flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-colors',
                    currentStep === 1
                      ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  )}
                >
                  <FaArrowLeft />
                  <span>Previous</span>
                </motion.button>

                {currentStep < steps.length ? (
                  <GradientButton
                    onClick={handleNext}
                    disabled={!validateStep()}
                  >
                    <span>Next</span>
                    <FaArrowRight className="ml-2" />
                  </GradientButton>
                ) : (
                  <GradientButton
                    onClick={handlePlaceOrder}
                    loading={isProcessing}
                    disabled={!validateStep()}
                  >
                    {isProcessing ? 'Processing...' : 'Place Order'}
                  </GradientButton>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  {orderItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="font-medium text-green-600">
                      FREE
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Tax</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatPrice(tax)}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        Total
                      </span>
                      <span className="text-lg font-bold text-purple-600">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaLock className="text-green-600" />
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaTruck className="text-purple-600" />
                    <span>Free Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaUndo className="text-blue-600" />
                    <span>Easy Returns</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
