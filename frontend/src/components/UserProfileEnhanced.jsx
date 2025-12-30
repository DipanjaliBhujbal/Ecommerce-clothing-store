import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUser, FaShoppingBag, FaHeart, FaMapMarkerAlt, FaCog, 
  FaSignOutAlt, FaEdit, FaCamera, FaSave, FaTimes, FaBox,
  FaCreditCard, FaBell, FaShieldAlt, FaGlobe, FaPalette,
  FaEnvelope, FaPhone, FaCalendar, FaStar, FaTruck,
  FaArrowRight, FaPlus, FaTrash, FaEye, FaDownload
} from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard, GradientButton, ThemeToggle, SkeletonLoader } from './ui/Common';
import { cn, formatPrice, formatDate } from '../utils/cn';

const UserProfile = ({ showToast }) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    dateOfBirth: '1990-01-01',
    gender: 'male',
    bio: 'Fashion enthusiast and professional with a passion for quality formal wear.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'home',
      name: 'John Doe',
      street: '123 Fashion Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 234 567 8900',
      isDefault: true
    },
    {
      id: 2,
      type: 'work',
      name: 'John Doe',
      street: '456 Business Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10002',
      country: 'United States',
      phone: '+1 234 567 8900',
      isDefault: false
    }
  ]);

  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 12999,
      items: [
        { name: 'Executive Business Suit', quantity: 1, price: 12999, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }
      ]
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      status: 'shipped',
      total: 7999,
      items: [
        { name: 'Charcoal Gray Blazer', quantity: 1, price: 7999, image: 'https://images.unsplash.com/photo-1594930282638-08d9be12a55c?w=100&h=100&fit=crop' }
      ]
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      status: 'processing',
      total: 5498,
      items: [
        { name: 'Professional Dress Shirt', quantity: 2, price: 2499, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=100&fit=crop' }
      ]
    }
  ]);

  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: 'Oxford Formal Shoes',
      price: 5999,
      originalPrice: 7999,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Classic Polo Shirt',
      price: 1999,
      originalPrice: 2499,
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200&h=200&fit=crop'
    }
  ]);

  const sidebarItems = [
    { id: 'profile', label: 'Profile', icon: FaUser },
    { id: 'orders', label: 'Orders', icon: FaShoppingBag },
    { id: 'wishlist', label: 'Wishlist', icon: FaHeart },
    { id: 'addresses', label: 'Addresses', icon: FaMapMarkerAlt },
    { id: 'settings', label: 'Settings', icon: FaCog }
  ];

  const handleProfileUpdate = () => {
    setIsEditing(false);
    showToast('Profile updated successfully!', 'success');
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadingAvatar(true);
      // Simulate upload
      setTimeout(() => {
        setProfileData(prev => ({
          ...prev,
          avatar: URL.createObjectURL(file)
        }));
        setUploadingAvatar(false);
        showToast('Avatar updated!', 'success');
      }, 2000);
    }
  };

  const handleAddressUpdate = (addressId, field, value) => {
    setAddresses(prev => prev.map(addr => 
      addr.id === addressId ? { ...addr, [field]: value } : addr
    ));
  };

  const handleSetDefaultAddress = (addressId) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === addressId
    })));
    showToast('Default address updated!', 'success');
  };

  const handleDeleteAddress = (addressId) => {
    setAddresses(prev => prev.filter(addr => addr.id !== addressId));
    showToast('Address deleted!', 'info');
  };

  const handleRemoveFromWishlist = (itemId) => {
    setWishlist(prev => prev.filter(item => item.id !== itemId));
    showToast('Removed from wishlist!', 'info');
  };

  const handleAddToCart = (item) => {
    showToast(`${item.name} added to cart!`, 'success');
  };

  const getStatusColor = (status) => {
    const colors = {
      delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      shipped: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      processing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">My Account</h2>
            
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    'w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200',
                    activeTab === item.id
                      ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </nav>

            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <motion.button
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
              >
                <FaSignOutAlt className="w-5 h-5" />
                <span className="font-medium">Sign Out</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <AnimatePresence mode="wait">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <GlassCard className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Profile Information</h2>
                    <div className="flex items-center space-x-4">
                      <ThemeToggle />
                      <GradientButton
                        variant={isEditing ? 'secondary' : 'primary'}
                        onClick={() => isEditing ? handleProfileUpdate() : setIsEditing(true)}
                        icon={isEditing ? FaSave : FaEdit}
                      >
                        {isEditing ? 'Save Changes' : 'Edit Profile'}
                      </GradientButton>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Avatar Section */}
                    <div className="text-center">
                      <div className="relative inline-block">
                        <img
                          src={profileData.avatar}
                          alt="Profile"
                          className="w-32 h-32 rounded-full object-cover border-4 border-purple-200 dark:border-purple-800"
                        />
                        {isEditing && (
                          <label className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700 transition-colors">
                            <FaCamera className="w-4 h-4" />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleAvatarUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                        {uploadingAvatar && (
                          <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          </div>
                        )}
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                        {profileData.firstName} {profileData.lastName}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">Premium Member</p>
                    </div>

                    {/* Profile Form */}
                    <div className="lg:col-span-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            First Name
                          </label>
                          <input
                            type="text"
                            value={profileData.firstName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                            disabled={!isEditing}
                            className={cn(
                              'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                              isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                              'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                            )}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Last Name
                          </label>
                          <input
                            type="text"
                            value={profileData.lastName}
                            onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                            disabled={!isEditing}
                            className={cn(
                              'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                              isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                              'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                            )}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                            disabled={!isEditing}
                            className={cn(
                              'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                              isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                              'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                            )}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                            disabled={!isEditing}
                            className={cn(
                              'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                              isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                              'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                            )}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Date of Birth
                          </label>
                          <input
                            type="date"
                            value={profileData.dateOfBirth}
                            onChange={(e) => setProfileData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                            disabled={!isEditing}
                            className={cn(
                              'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                              isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                              'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                            )}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Gender
                          </label>
                          <select
                            value={profileData.gender}
                            onChange={(e) => setProfileData(prev => ({ ...prev, gender: e.target.value }))}
                            disabled={!isEditing}
                            className={cn(
                              'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                              isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                              'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                            )}
                          >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Bio
                        </label>
                        <textarea
                          value={profileData.bio}
                          onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                          disabled={!isEditing}
                          rows={4}
                          className={cn(
                            'w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent',
                            isEditing ? 'bg-white dark:bg-gray-700' : 'bg-gray-100 dark:bg-gray-800',
                            'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white'
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <GlassCard className="p-8">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Order History</h2>
                  
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              Order #{order.id}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Placed on {formatDate(order.date)}
                            </p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={cn(
                              'px-3 py-1 rounded-full text-sm font-medium',
                              getStatusColor(order.status)
                            )}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                            <span className="text-lg font-bold text-gray-900 dark:text-white">
                              {formatPrice(order.total)}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex items-center space-x-4">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  Quantity: {item.quantity} × {formatPrice(item.price)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex space-x-4">
                            <GradientButton variant="outline" size="sm">
                              <FaEye className="mr-2" />
                              View Details
                            </GradientButton>
                            {order.status === 'delivered' && (
                              <GradientButton variant="outline" size="sm">
                                <FaDownload className="mr-2" />
                                Download Invoice
                              </GradientButton>
                            )}
                          </div>
                          <GradientButton size="sm">
                            <FaShoppingBag className="mr-2" />
                            Buy Again
                          </GradientButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <motion.div
                key="wishlist"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <GlassCard className="p-8">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Wishlist</h2>
                  
                  {wishlist.length === 0 ? (
                    <div className="text-center py-12">
                      <FaHeart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        Your wishlist is empty
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Start adding items you love to see them here
                      </p>
                      <GradientButton>
                        <FaShoppingBag className="mr-2" />
                        Start Shopping
                      </GradientButton>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {wishlist.map((item) => (
                        <GlassCard key={item.id} hover className="overflow-hidden">
                          <div className="relative">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-48 object-cover"
                            />
                            <button
                              onClick={() => handleRemoveFromWishlist(item.id)}
                              className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                            >
                              <FaTimes className="text-red-500" />
                            </button>
                          </div>
                          
                          <div className="p-6">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {item.name}
                            </h3>
                            
                            <div className="flex items-center mb-3">
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar
                                    key={i}
                                    className={cn(
                                      i < Math.floor(item.rating) ? 'fill-current' : ''
                                    )}
                                  />
                                ))}
                              </div>
                              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                                {item.rating}
                              </span>
                            </div>
                            
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <span className="text-lg font-bold text-gray-900 dark:text-white">
                                  {formatPrice(item.price)}
                                </span>
                                {item.originalPrice > item.price && (
                                  <span className="ml-2 text-sm text-gray-500 line-through">
                                    {formatPrice(item.originalPrice)}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            <GradientButton
                              className="w-full"
                              onClick={() => handleAddToCart(item)}
                            >
                              <FaShoppingBag className="mr-2" />
                              Add to Cart
                            </GradientButton>
                          </div>
                        </GlassCard>
                      ))}
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <GlassCard className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Shipping Addresses</h2>
                    <GradientButton>
                      <FaPlus className="mr-2" />
                      Add Address
                    </GradientButton>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {addresses.map((address) => (
                      <GlassCard key={address.id} className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white capitalize">
                              {address.type}
                            </h3>
                            {address.isDefault && (
                              <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-xs rounded-full mt-1">
                                Default
                              </span>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteAddress(address.id)}
                              className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <p className="text-gray-900 dark:text-white font-medium">{address.name}</p>
                          <p className="text-gray-600 dark:text-gray-400">{address.street}</p>
                          <p className="text-gray-600 dark:text-gray-400">
                            {address.city}, {address.state} {address.zipCode}
                          </p>
                          <p className="text-gray-600 dark:text-gray-400">{address.country}</p>
                          <p className="text-gray-600 dark:text-gray-400">{address.phone}</p>
                        </div>
                        
                        {!address.isDefault && (
                          <GradientButton
                            variant="outline"
                            size="sm"
                            className="mt-4"
                            onClick={() => handleSetDefaultAddress(address.id)}
                          >
                            Set as Default
                          </GradientButton>
                        )}
                      </GlassCard>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <GlassCard className="p-8">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h2>
                  
                  <div className="space-y-6">
                    {/* Notifications */}
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        <FaBell className="inline mr-2" />
                        Notifications
                      </h3>
                      <div className="space-y-4">
                        {[
                          { label: 'Email Notifications', description: 'Receive order updates and offers via email' },
                          { label: 'SMS Notifications', description: 'Get order status updates via SMS' },
                          { label: 'Push Notifications', description: 'Receive browser notifications for important updates' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked={index === 0} />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Privacy */}
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        <FaShieldAlt className="inline mr-2" />
                        Privacy & Security
                      </h3>
                      <div className="space-y-4">
                        {[
                          { label: 'Two-Factor Authentication', description: 'Add an extra layer of security to your account' },
                          { label: 'Privacy Mode', description: 'Hide your profile from other users' },
                          { label: 'Data Export', description: 'Download all your personal data' }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                            </div>
                            <GradientButton variant="outline" size="sm">
                              {index === 2 ? 'Export' : 'Configure'}
                            </GradientButton>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preferences */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        <FaPalette className="inline mr-2" />
                        Preferences
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Language</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Choose your preferred language</p>
                          </div>
                          <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                            <option>English</option>
                            <option>Spanish</option>
                            <option>French</option>
                          </select>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">Currency</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Display prices in your preferred currency</p>
                          </div>
                          <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                            <option>USD ($)</option>
                            <option>EUR (€)</option>
                            <option>GBP (£)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
