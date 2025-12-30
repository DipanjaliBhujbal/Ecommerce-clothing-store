import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCheckCircle, FaTruck, FaBox, FaHome, FaDownload, FaTimes,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaRoute,
  FaExclamationTriangle, FaUndo, FaArrowRight, FaInfoCircle
} from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle } from './ui/Common';
import { cn, formatPrice, formatDate } from '../utils/cn';

const OrderTracking = ({ showToast }) => {
  const { isDark } = useTheme();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [returnReason, setReturnReason] = useState('');

  const orderData = {
    id: 'ORD-2024-001234',
    orderDate: '2024-01-20',
    estimatedDelivery: '2024-01-25',
    status: 'shipped',
    trackingNumber: 'TRK123456789',
    carrier: 'Express Delivery',
    totalAmount: 28997,
    paymentMethod: 'Credit Card',
    shippingAddress: {
      name: 'John Doe',
      address: '123 Fashion Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      phone: '+1 234 567 8900'
    },
    items: [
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
    ]
  };

  const timeline = [
    {
      id: 1,
      status: 'ordered',
      title: 'Order Placed',
      description: 'Your order has been successfully placed',
      time: '2024-01-20 10:30 AM',
      completed: true,
      icon: FaBox
    },
    {
      id: 2,
      status: 'confirmed',
      title: 'Order Confirmed',
      description: 'Your order has been confirmed and is being processed',
      time: '2024-01-20 11:15 AM',
      completed: true,
      icon: FaCheckCircle
    },
    {
      id: 3,
      status: 'shipped',
      title: 'Shipped',
      description: 'Your order has been shipped and is on its way',
      time: '2024-01-21 02:00 PM',
      completed: true,
      icon: FaTruck,
      trackingInfo: {
        location: 'New York Distribution Center',
        estimatedArrival: '2024-01-25'
      }
    },
    {
      id: 4,
      status: 'out-for-delivery',
      title: 'Out for Delivery',
      description: 'Your order is out for delivery',
      time: 'Estimated: 2024-01-25 09:00 AM',
      completed: false,
      icon: FaTruck
    },
    {
      id: 5,
      status: 'delivered',
      title: 'Delivered',
      description: 'Your order has been delivered successfully',
      time: 'Estimated: 2024-01-25 02:00 PM',
      completed: false,
      icon: FaHome
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      ordered: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      confirmed: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      shipped: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'out-for-delivery': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const handleDownloadInvoice = () => {
    showToast('Invoice downloaded successfully!', 'success');
  };

  const handleCancelOrder = () => {
    if (!cancelReason.trim()) {
      showToast('Please provide a reason for cancellation', 'error');
      return;
    }
    showToast('Order cancellation request submitted', 'info');
    setShowCancelModal(false);
    setCancelReason('');
  };

  const handleReturnOrder = () => {
    if (!returnReason.trim()) {
      showToast('Please provide a reason for return', 'error');
      return;
    }
    showToast('Return request submitted successfully', 'success');
    setShowReturnModal(false);
    setReturnReason('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              Order Tracking
            </h1>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Order Summary */}
        <GlassCard className="mb-8 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Order #{orderData.id}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Placed on {formatDate(orderData.orderDate)}
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className={cn(
                'px-4 py-2 rounded-full text-sm font-medium',
                getStatusColor(orderData.status)
              )}>
                {orderData.status.charAt(0).toUpperCase() + orderData.status.slice(1)}
              </span>
              <GradientButton
                variant="outline"
                size="sm"
                onClick={handleDownloadInvoice}
              >
                <FaDownload className="mr-2" />
                Invoice
              </GradientButton>
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <FaTruck className="text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Tracking Number</p>
                <p className="font-medium text-gray-900 dark:text-white">{orderData.trackingNumber}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <FaClock className="text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Estimated Delivery</p>
                <p className="font-medium text-gray-900 dark:text-white">{formatDate(orderData.estimatedDelivery)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <FaRoute className="text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Carrier</p>
                <p className="font-medium text-gray-900 dark:text-white">{orderData.carrier}</p>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <GlassCard className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Order Timeline
              </h3>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
                
                {/* Timeline Items */}
                <div className="space-y-8">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative flex items-start space-x-6"
                    >
                      {/* Status Icon */}
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className={cn(
                          'relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-colors',
                          item.completed
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                        )}
                      >
                        <item.icon className="text-lg" />
                        
                        {/* Completion Check */}
                        {item.completed && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: index * 0.1 + 0.2 }}
                            className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
                          >
                            <FaCheckCircle className="text-xs text-white" />
                          </motion.div>
                        )}
                      </motion.div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {item.title}
                          </h4>
                          {item.completed && (
                            <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded-full">
                              Completed
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {item.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center space-x-1">
                            <FaClock className="text-xs" />
                            <span>{item.time}</span>
                          </span>
                          {item.trackingInfo && (
                            <span className="flex items-center space-x-1">
                              <FaMapMarkerAlt className="text-xs" />
                              <span>{item.trackingInfo.location}</span>
                            </span>
                          )}
                        </div>
                        
                        {/* Additional Tracking Info */}
                        {item.trackingInfo && (
                          <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <p className="text-sm text-blue-700 dark:text-blue-300">
                              <FaInfoCircle className="inline mr-2" />
                              Estimated arrival: {formatDate(item.trackingInfo.estimatedArrival)}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Order Items */}
            <GlassCard className="p-6 mt-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Order Items
              </h3>
              
              <div className="space-y-4">
                {orderData.items.map((item) => (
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

              {/* Order Total */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    Total Amount
                  </span>
                  <span className="text-lg font-bold text-purple-600">
                    {formatPrice(orderData.totalAmount)}
                  </span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Shipping Address */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Shipping Address
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FaMapMarkerAlt className="text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {orderData.shippingAddress.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {orderData.shippingAddress.address}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <FaPhone className="text-purple-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {orderData.shippingAddress.phone}
                  </span>
                </div>
              </div>
            </GlassCard>

            {/* Delivery Map Placeholder */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Delivery Map
              </h3>
              
              <div className="relative h-48 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=200&fit=crop"
                  alt="Delivery Map"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium">Live Tracking</p>
                  <p className="text-xs opacity-90">Your package is on the way</p>
                </div>
              </div>
            </GlassCard>

            {/* Actions */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Actions
              </h3>
              
              <div className="space-y-3">
                {orderData.status !== 'delivered' && (
                  <GradientButton
                    variant="outline"
                    className="w-full"
                    onClick={() => setShowCancelModal(true)}
                  >
                    <FaTimes className="mr-2" />
                    Cancel Order
                  </GradientButton>
                )}
                
                {orderData.status === 'delivered' && (
                  <GradientButton
                    variant="outline"
                    className="w-full"
                    onClick={() => setShowReturnModal(true)}
                  >
                    <FaUndo className="mr-2" />
                    Return Order
                  </GradientButton>
                )}
                
                <GradientButton className="w-full">
                  <FaArrowRight className="mr-2" />
                  Contact Support
                </GradientButton>
              </div>
            </GlassCard>

            {/* Help Section */}
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div className="flex items-start space-x-3">
                <FaInfoCircle className="text-blue-600 mt-1" />
                <div>
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                    Need Help?
                  </h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    If you have any questions about your order, our customer support team is here to help.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Order Modal */}
      <AnimatePresence>
        {showCancelModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCancelModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 m-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Cancel Order
                </h3>
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <FaTimes className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              <div className="mb-4">
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg mb-4">
                  <FaExclamationTriangle className="text-yellow-600" />
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    Are you sure you want to cancel this order? This action cannot be undone.
                  </p>
                </div>

                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reason for cancellation
                </label>
                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Please let us know why you're cancelling..."
                />
              </div>

              <div className="flex space-x-3">
                <GradientButton
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCancelModal(false)}
                >
                  Keep Order
                </GradientButton>
                <GradientButton
                  className="flex-1"
                  onClick={handleCancelOrder}
                >
                  Cancel Order
                </GradientButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Return Order Modal */}
      <AnimatePresence>
        {showReturnModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setShowReturnModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 m-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Return Order
                </h3>
                <button
                  onClick={() => setShowReturnModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <FaTimes className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              <div className="mb-4">
                <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-4">
                  <FaInfoCircle className="text-blue-600" />
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    You can return this order within 30 days of delivery.
                  </p>
                </div>

                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reason for return
                </label>
                <textarea
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Please let us know why you're returning this order..."
                />
              </div>

              <div className="flex space-x-3">
                <GradientButton
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowReturnModal(false)}
                >
                  Cancel
                </GradientButton>
                <GradientButton
                  className="flex-1"
                  onClick={handleReturnOrder}
                >
                  Submit Return
                </GradientButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrderTracking;
