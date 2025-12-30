import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUser, FaShoppingBag, FaHeart, FaMapMarkerAlt, FaCog, 
  FaSignOutAlt, FaEdit, FaCamera, FaBell, FaShieldAlt, 
  FaCreditCard, FaHistory, FaStar, FaBox, FaTruck, FaChevronRight,
  FaPlus, FaTrash, FaSave, FaTimes, FaCheck, FaEnvelope, FaPhone
} from 'react-icons/fa';
import './UserProfile.css';

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState('light');

  const [userProfile, setUserProfile] = useState({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 9876543210',
    avatar: '/api/placeholder/150/150',
    dateOfBirth: '1990-01-01',
    gender: 'male'
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'home',
      name: 'John Doe',
      phone: '+91 9876543210',
      address: '123 Main Street, Apt 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      isDefault: true
    },
    {
      id: 2,
      type: 'work',
      name: 'John Doe',
      phone: '+91 9876543210',
      address: '456 Business Park, Building 2',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      isDefault: false
    }
  ]);

  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 2999,
      items: 3,
      tracking: 'TRACK123456'
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      status: 'shipped',
      total: 4999,
      items: 2,
      tracking: 'TRACK123457'
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      status: 'processing',
      total: 1999,
      items: 1,
      tracking: 'TRACK123458'
    }
  ]);

  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: 'Classic White Shirt',
      price: 2999,
      image: '/api/placeholder/200/250',
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      name: 'Denim Jacket',
      price: 4999,
      image: '/api/placeholder/200/250',
      rating: 4.8,
      inStock: false
    }
  ]);

  const [newAddress, setNewAddress] = useState({
    type: 'home',
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false
  });

  const sidebarItems = [
    { id: 'profile', icon: FaUser, label: 'Profile' },
    { id: 'orders', icon: FaShoppingBag, label: 'Orders' },
    { id: 'wishlist', icon: FaHeart, label: 'Wishlist' },
    { id: 'addresses', icon: FaMapMarkerAlt, label: 'Addresses' },
    { id: 'settings', icon: FaCog, label: 'Settings' }
  ];

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }, []);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // API call to update profile
    console.log('Profile updated:', userProfile);
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    const address = {
      ...newAddress,
      id: Date.now()
    };
    setAddresses([...addresses, address]);
    setShowAddAddress(false);
    setNewAddress({
      type: 'home',
      name: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false
    });
  };

  const handleDeleteAddress = (id) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
  };

  const handleSetDefaultAddress = (id) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return '#10b981';
      case 'shipped': return '#3b82f6';
      case 'processing': return '#f59e0b';
      case 'cancelled': return '#ef4444';
      default: return '#64748b';
    }
  };

  const renderProfileTab = () => (
    <motion.div
      className="profile-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="profile-header">
        <div className="avatar-section">
          <div className="avatar-container">
            <img src={userProfile.avatar} alt="Profile" className="avatar" />
            <button className="avatar-edit-btn">
              <FaCamera />
            </button>
          </div>
          <div className="avatar-info">
            <h2>{userProfile.fullName}</h2>
            <p>Member since January 2024</p>
          </div>
        </div>
        
        <button
          className={`btn ${isEditing ? 'btn-success' : 'btn-primary'}`}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? <FaSave /> : <FaEdit />}
          {isEditing ? 'Save' : 'Edit Profile'}
        </button>
      </div>

      <form onSubmit={handleProfileUpdate} className="profile-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={userProfile.fullName}
              onChange={(e) => setUserProfile({...userProfile, fullName: e.target.value})}
              disabled={!isEditing}
              className={!isEditing ? 'disabled' : ''}
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={userProfile.email}
              onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
              disabled={!isEditing}
              className={!isEditing ? 'disabled' : ''}
            />
          </div>
          
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              value={userProfile.phone}
              onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
              disabled={!isEditing}
              className={!isEditing ? 'disabled' : ''}
            />
          </div>
          
          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              value={userProfile.dateOfBirth}
              onChange={(e) => setUserProfile({...userProfile, dateOfBirth: e.target.value})}
              disabled={!isEditing}
              className={!isEditing ? 'disabled' : ''}
            />
          </div>
          
          <div className="form-group">
            <label>Gender</label>
            <select
              value={userProfile.gender}
              onChange={(e) => setUserProfile({...userProfile, gender: e.target.value})}
              disabled={!isEditing}
              className={!isEditing ? 'disabled' : ''}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        
        {isEditing && (
          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              <FaCheck /> Save Changes
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setIsEditing(false)}
            >
              <FaTimes /> Cancel
            </button>
          </div>
        )}
      </form>
    </motion.div>
  );

  const renderOrdersTab = () => (
    <motion.div
      className="orders-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2>Order History</h2>
      
      <div className="orders-list">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            className="order-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="order-header">
              <div className="order-info">
                <h3>{order.id}</h3>
                <p>{new Date(order.date).toLocaleDateString()}</p>
              </div>
              <div className="order-status">
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status}
                </span>
              </div>
            </div>
            
            <div className="order-details">
              <div className="order-items">
                <FaBox className="icon" />
                <span>{order.items} items</span>
              </div>
              <div className="order-total">
                <span className="total-amount">{formatPrice(order.total)}</span>
              </div>
            </div>
            
            <div className="order-tracking">
              <FaTruck className="icon" />
              <span>Tracking: {order.tracking}</span>
            </div>
            
            <div className="order-actions">
              <button className="btn btn-outline btn-sm">
                View Details
                <FaChevronRight />
              </button>
              {order.status === 'delivered' && (
                <button className="btn btn-primary btn-sm">
                  Buy Again
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderWishlistTab = () => (
    <motion.div
      className="wishlist-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2>My Wishlist</h2>
      
      <div className="wishlist-grid">
        {wishlist.map((item, index) => (
          <motion.div
            key={item.id}
            className="wishlist-item"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="wishlist-image">
              <img src={item.image} alt={item.name} />
              <button
                className="remove-btn"
                onClick={() => handleRemoveFromWishlist(item.id)}
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="wishlist-info">
              <h3>{item.name}</h3>
              <div className="wishlist-rating">
                <FaStar className="star" />
                <span>{item.rating}</span>
              </div>
              <div className="wishlist-price">
                {formatPrice(item.price)}
              </div>
              <div className="wishlist-stock">
                <span className={`stock-status ${item.inStock ? 'in-stock' : 'out-of-stock'}`}>
                  {item.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
            
            <div className="wishlist-actions">
              <button
                className={`btn ${item.inStock ? 'btn-primary' : 'btn-outline'} btn-sm`}
                disabled={!item.inStock}
              >
                {item.inStock ? 'Add to Cart' : 'Notify Me'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderAddressesTab = () => (
    <motion.div
      className="addresses-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="addresses-header">
        <h2>My Addresses</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddAddress(true)}
        >
          <FaPlus /> Add Address
        </button>
      </div>
      
      <div className="addresses-list">
        {addresses.map((address, index) => (
          <motion.div
            key={address.id}
            className={`address-card ${address.isDefault ? 'default' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {address.isDefault && (
              <div className="default-badge">
                <FaStar /> Default
              </div>
            )}
            
            <div className="address-header">
              <h3>{address.type.charAt(0).toUpperCase() + address.type.slice(1)}</h3>
              <div className="address-actions">
                {!address.isDefault && (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => handleSetDefaultAddress(address.id)}
                  >
                    Set Default
                  </button>
                )}
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => handleDeleteAddress(address.id)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
            
            <div className="address-details">
              <p><strong>{address.name}</strong></p>
              <p>{address.address}</p>
              <p>{address.city}, {address.state} - {address.pincode}</p>
              <p><FaPhone /> {address.phone}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <AnimatePresence>
        {showAddAddress && (
          <motion.div
            className="address-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddAddress(false)}
          >
            <motion.div
              className="address-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>Add New Address</h3>
                <button
                  className="close-btn"
                  onClick={() => setShowAddAddress(false)}
                >
                  <FaTimes />
                </button>
              </div>
              
              <form onSubmit={handleAddressSubmit} className="address-form">
                <div className="form-group">
                  <label>Address Type</label>
                  <select
                    value={newAddress.type}
                    onChange={(e) => setNewAddress({...newAddress, type: e.target.value})}
                    required
                  >
                    <option value="home">Home</option>
                    <option value="work">Work</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={newAddress.name}
                    onChange={(e) => setNewAddress({...newAddress, name: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({...newAddress, phone: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    value={newAddress.address}
                    onChange={(e) => setNewAddress({...newAddress, address: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    value={newAddress.pincode}
                    onChange={(e) => setNewAddress({...newAddress, pincode: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group checkbox">
                  <label>
                    <input
                      type="checkbox"
                      checked={newAddress.isDefault}
                      onChange={(e) => setNewAddress({...newAddress, isDefault: e.target.checked})}
                    />
                    Set as default address
                  </label>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <FaCheck /> Add Address
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setShowAddAddress(false)}
                  >
                    <FaTimes /> Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const renderSettingsTab = () => (
    <motion.div
      className="settings-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2>Settings</h2>
      
      <div className="settings-sections">
        <div className="settings-section">
          <h3><FaBell /> Notifications</h3>
          <div className="setting-item">
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
            <div className="setting-info">
              <h4>Email Notifications</h4>
              <p>Receive updates about your orders and promotions</p>
            </div>
          </div>
        </div>
        
        <div className="settings-section">
          <h3><FaShieldAlt /> Privacy & Security</h3>
          <div className="setting-item">
            <button className="btn btn-outline">
              Change Password
            </button>
          </div>
          <div className="setting-item">
            <button className="btn btn-outline">
              Two-Factor Authentication
            </button>
          </div>
        </div>
        
        <div className="settings-section">
          <h3><FaCreditCard /> Payment Methods</h3>
          <div className="setting-item">
            <button className="btn btn-outline">
              Manage Payment Methods
            </button>
          </div>
        </div>
        
        <div className="settings-section danger">
          <h3>Danger Zone</h3>
          <div className="setting-item">
            <button className="btn btn-error">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileTab();
      case 'orders': return renderOrdersTab();
      case 'wishlist': return renderWishlistTab();
      case 'addresses': return renderAddressesTab();
      case 'settings': return renderSettingsTab();
      default: return renderProfileTab();
    }
  };

  return (
    <div className={`user-profile ${theme}`}>
      <div className="profile-container">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="sidebar-header">
            <div className="user-avatar">
              <img src={userProfile.avatar} alt="Profile" />
            </div>
            <h3>{userProfile.fullName}</h3>
            <p>{userProfile.email}</p>
          </div>
          
          <nav className="sidebar-nav">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon />
                <span>{item.label}</span>
                <FaChevronRight className="arrow" />
              </button>
            ))}
          </nav>
          
          <div className="sidebar-footer">
            <button className="btn btn-outline logout-btn">
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </aside>
        
        {/* Main Content */}
        <main className="profile-main">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default UserProfile;
