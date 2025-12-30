import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, getCurrentUser } = useAuth();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const details = await getCurrentUser();
        setUserDetails(details);
      } catch (error) {
        console.error('Failed to fetch user details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [getCurrentUser]);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="dashboard-nav">
          <h1>My Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.username || 'User'}</span>
            <button onClick={logout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <i className="icon">👤</i>
              Profile
            </button>
            <button
              className={`nav-item ${activeTab === 'addresses' ? 'active' : ''}`}
              onClick={() => setActiveTab('addresses')}
            >
              <i className="icon">📍</i>
              Addresses
            </button>
            <button
              className={`nav-item ${activeTab === 'wishlist' ? 'active' : ''}`}
              onClick={() => setActiveTab('wishlist')}
            >
              <i className="icon">❤️</i>
              Wishlist
            </button>
            <button
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <i className="icon">📦</i>
              Orders
            </button>
            {user?.role === 'ADMIN' && (
              <button
                className={`nav-item ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin')}
              >
                <i className="icon">⚙️</i>
                Admin Panel
              </button>
            )}
          </nav>
        </div>

        <div className="dashboard-main">
          {activeTab === 'profile' && (
            <div className="dashboard-section">
              <h2>Profile Information</h2>
              {userDetails && (
                <div className="profile-card">
                  <div className="profile-header">
                    <div className="profile-avatar">
                      <img src="/default-avatar.png" alt="Profile" />
                    </div>
                    <div className="profile-info">
                      <h3>{userDetails.firstName} {userDetails.lastName}</h3>
                      <p className="profile-role">{userDetails.role}</p>
                      <div className="verification-status">
                        <span className={`status ${userDetails.emailVerified ? 'verified' : 'unverified'}`}>
                          Email: {userDetails.emailVerified ? '✓ Verified' : '✗ Not Verified'}
                        </span>
                        <span className={`status ${userDetails.phoneVerified ? 'verified' : 'unverified'}`}>
                          Phone: {userDetails.phoneVerified ? '✓ Verified' : '✗ Not Verified'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="profile-details">
                    <div className="detail-row">
                      <label>Username:</label>
                      <span>{userDetails.username}</span>
                    </div>
                    <div className="detail-row">
                      <label>Email:</label>
                      <span>{userDetails.email}</span>
                    </div>
                    <div className="detail-row">
                      <label>Full Name:</label>
                      <span>{userDetails.firstName} {userDetails.lastName}</span>
                    </div>
                    <div className="detail-row">
                      <label>Role:</label>
                      <span>{userDetails.role}</span>
                    </div>
                  </div>
                  <button className="btn btn-primary">Edit Profile</button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="dashboard-section">
              <h2>Address Book</h2>
              <AddressManager />
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="dashboard-section">
              <h2>My Wishlist</h2>
              <WishlistManager />
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="dashboard-section">
              <h2>Order History</h2>
              <OrderHistory />
            </div>
          )}

          {activeTab === 'admin' && user?.role === 'ADMIN' && (
            <div className="dashboard-section">
              <h2>Admin Panel</h2>
              <AdminPanel />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AddressManager = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch addresses logic here
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="section-loading">Loading addresses...</div>;
  }

  return (
    <div className="address-manager">
      <button className="btn btn-primary">Add New Address</button>
      {addresses.length === 0 ? (
        <p className="empty-state">No addresses saved yet.</p>
      ) : (
        <div className="address-list">
          {/* Address items will be rendered here */}
        </div>
      )}
    </div>
  );
};

const WishlistManager = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch wishlist logic here
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="section-loading">Loading wishlist...</div>;
  }

  return (
    <div className="wishlist-manager">
      {wishlistItems.length === 0 ? (
        <p className="empty-state">Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-grid">
          {/* Wishlist items will be rendered here */}
        </div>
      )}
    </div>
  );
};

const OrderHistory = () => {
  return (
    <div className="order-history">
      <p className="empty-state">No orders yet.</p>
    </div>
  );
};

const AdminPanel = () => {
  return (
    <div className="admin-panel">
      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">0</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">0</p>
        </div>
        <div className="stat-card">
          <h3>Total Products</h3>
          <p className="stat-number">0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
