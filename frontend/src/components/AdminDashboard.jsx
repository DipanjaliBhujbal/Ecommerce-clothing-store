import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChartLine, FaShoppingCart, FaUsers, FaBox, FaChartBar, FaCog, FaDownload, FaBell, FaSearch, FaFilter, FaPlus, FaEdit, FaTrash, FaEye, FaExclamationTriangle, FaCheckCircle, FaClock, FaTrendingUp, FaTrendingDown, FaPackage, FaTruck, FaUserShield } from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('today');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New order received', type: 'info', time: '2 min ago' },
    { id: 2, message: 'Low stock alert for Product XYZ', type: 'warning', time: '5 min ago' },
    { id: 3, message: 'System maintenance scheduled', type: 'info', time: '1 hour ago' }
  ]);

  useEffect(() => {
    fetchDashboardData();
  }, [timeRange]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/admin/dashboard');
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }
      
      const data = await response.json();
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount || 0);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num || 0);
  };

  const getPercentageChange = (current, previous) => {
    if (!previous || previous === 0) return 0;
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const getChangeColor = (change) => {
    const num = parseFloat(change);
    if (num > 0) return '#10b981';
    if (num < 0) return '#ef4444';
    return '#6b7280';
  };

  const getChangeIcon = (change) => {
    const num = parseFloat(change);
    if (num > 0) return '↑';
    if (num < 0) return '↓';
    return '→';
  };

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Failed to load dashboard</h3>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  const { salesOverview, orderStats, userStats, productStats, revenueAnalytics, topProducts, recentOrders } = dashboardData;

  return (
    <div className="admin-dashboard">
      {/* Enhanced Header */}
      <motion.div 
        className="dashboard-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-content">
          <div className="header-left">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="dashboard-title"
            >
              <FaUserShield className="title-icon" />
              Admin Dashboard
            </motion.h1>
            <motion.p 
              className="dashboard-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Welcome back! Here's what's happening with your store today.
            </motion.p>
          </div>
          
          <div className="header-actions">
            <motion.div 
              className="search-container"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </motion.div>
            
            <motion.div 
              className="notification-container"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <button 
                className="notification-button"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <FaBell />
                <span className="notification-badge">{notifications.length}</span>
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    className="notifications-dropdown"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="notifications-header">
                      <h4>Notifications</h4>
                      <button className="mark-all-read">Mark all read</button>
                    </div>
                    <div className="notifications-list">
                      {notifications.map(notification => (
                        <motion.div 
                          key={notification.id}
                          className={`notification-item ${notification.type}`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * notification.id }}
                        >
                          <div className="notification-icon">
                            {notification.type === 'warning' ? <FaExclamationTriangle /> : <FaCheckCircle />}
                          </div>
                          <div className="notification-content">
                            <p>{notification.message}</p>
                            <span className="notification-time">{notification.time}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            
            <motion.select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="time-range-selector"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </motion.select>
            
            <motion.button 
              className="refresh-button" 
              onClick={fetchDashboardData}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
            >
              <FaClock /> Refresh
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Enhanced Navigation Tabs */}
      <motion.div 
        className="dashboard-tabs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="tab-buttons">
          {[
            { id: 'overview', icon: FaChartLine, label: 'Overview' },
            { id: 'orders', icon: FaShoppingCart, label: 'Orders' },
            { id: 'users', icon: FaUsers, label: 'Users' },
            { id: 'products', icon: FaBox, label: 'Products' },
            { id: 'analytics', icon: FaChartBar, label: 'Analytics' }
          ].map((tab, index) => (
            <motion.button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <tab.icon className="tab-icon" />
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  className="tab-indicator"
                  layoutId="activeTab"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-content">
            {/* Enhanced Metrics Cards */}
            <div className="metrics-grid">
              {[
                { 
                  title: 'Revenue', 
                  value: formatCurrency(salesOverview[timeRange]?.revenue || 0),
                  change: getPercentageChange(salesOverview[timeRange]?.revenue, salesOverview[timeRange === 'today' ? 'week' : 'today']?.revenue),
                  icon: FaTrendingUp,
                  color: '#10b981',
                  bgColor: '#d1fae5'
                },
                { 
                  title: 'Orders', 
                  value: formatNumber(salesOverview[timeRange]?.orders || 0),
                  change: getPercentageChange(salesOverview[timeRange]?.orders, salesOverview[timeRange === 'today' ? 'week' : 'today']?.orders),
                  icon: FaShoppingCart,
                  color: '#3b82f6',
                  bgColor: '#dbeafe'
                },
                { 
                  title: 'Users', 
                  value: formatNumber(userStats?.newUsers?.[timeRange] || 0),
                  change: getPercentageChange(userStats?.newUsers?.[timeRange], userStats?.newUsers?.[timeRange === 'today' ? 'week' : 'today']),
                  icon: FaUsers,
                  color: '#8b5cf6',
                  bgColor: '#ede9fe'
                },
                { 
                  title: 'Avg Order Value', 
                  value: formatCurrency(salesOverview[timeRange]?.averageOrderValue || 0),
                  change: getPercentageChange(salesOverview[timeRange]?.averageOrderValue, salesOverview[timeRange === 'today' ? 'week' : 'today']?.averageOrderValue),
                  icon: FaChartLine,
                  color: '#f59e0b',
                  bgColor: '#fef3c7'
                }
              ].map((metric, index) => (
                <motion.div
                  key={metric.title}
                  className="metric-card enhanced"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  whileHover={{ 
                    scale: 1.02, 
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div className="metric-header">
                    <div className="metric-icon-container" style={{ backgroundColor: metric.bgColor }}>
                      <metric.icon className="metric-icon" style={{ color: metric.color }} />
                    </div>
                    <h3>{metric.title}</h3>
                  </div>
                  <div className="metric-value">
                    {metric.value}
                  </div>
                  <div className="metric-change">
                    <motion.div 
                      className="change-indicator"
                      style={{ color: getChangeColor(metric.change) }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      {getChangeIcon(metric.change)} {metric.change}%
                    </motion.div>
                    <span className="change-label">vs {timeRange === 'today' ? 'yesterday' : 'last period'}</span>
                  </div>
                  <div className="metric-sparkline">
                    <svg width="100%" height="40" viewBox="0 0 100 40">
                      <motion.path
                        d="M0,20 Q25,10 50,25 T100,15"
                        fill="none"
                        stroke={metric.color}
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                      />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="charts-section">
              <div className="chart-container">
                <h3>Revenue Trend</h3>
                <div className="chart-placeholder">
                  📈 Revenue chart will be displayed here
                </div>
              </div>
              <div className="chart-container">
                <h3>Order Status Distribution</h3>
                <div className="chart-placeholder">
                  📊 Order status chart will be displayed here
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="top-products-section">
              <h3>Top Selling Products</h3>
              <div className="products-list">
                {topProducts?.slice(0, 5).map((product, index) => (
                  <div key={index} className="product-item">
                    <div className="product-rank">#{index + 1}</div>
                    <div className="product-info">
                      <div className="product-name">{product.productName}</div>
                      <div className="product-sales">{formatNumber(product.totalSales)} sold</div>
                    </div>
                    <div className="product-revenue">{formatCurrency(product.revenue)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="recent-orders-section">
              <h3>Recent Orders</h3>
              <div className="orders-table">
                <table>
                  <thead>
                    <tr>
                      <th>Order #</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders?.slice(0, 10).map((order, index) => (
                      <tr key={index}>
                        <td>{order.orderNumber}</td>
                        <td>{order.customerName}</td>
                        <td>{formatCurrency(order.totalAmount)}</td>
                        <td>
                          <span className={`status-badge ${order.status.toLowerCase()}`}>
                            {order.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-content">
            <div className="section-header">
              <h3>Order Management</h3>
              <div className="section-actions">
                <button className="action-button">📊 Export Orders</button>
                <button className="action-button">🔄 Bulk Update</button>
              </div>
            </div>
            
            <div className="orders-stats">
              <div className="stat-card">
                <h4>Total Orders</h4>
                <p>{formatNumber(orderStats?.statusBreakdown?.PLACED || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>Pending</h4>
                <p>{formatNumber(orderStats?.statusBreakdown?.PLACED || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>Shipped</h4>
                <p>{formatNumber(orderStats?.statusBreakdown?.SHIPPED || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>Delivered</h4>
                <p>{formatNumber(orderStats?.statusBreakdown?.DELIVERED || 0)}</p>
              </div>
            </div>
            
            <div className="orders-table-container">
              <div className="table-filters">
                <input type="text" placeholder="Search orders..." className="search-input" />
                <select className="filter-select">
                  <option value="">All Status</option>
                  <option value="PLACED">Placed</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="SHIPPED">Shipped</option>
                  <option value="DELIVERED">Delivered</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
              
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders?.map((order, index) => (
                    <tr key={index}>
                      <td>{order.orderNumber}</td>
                      <td>{order.customerName}</td>
                      <td>{formatCurrency(order.totalAmount)}</td>
                      <td>
                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <span className={`payment-status ${order.paymentStatus.toLowerCase()}`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-view">👁️</button>
                          <button className="btn-edit">✏️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-content">
            <div className="section-header">
              <h3>User Management</h3>
              <div className="section-actions">
                <button className="action-button">👤 Add User</button>
                <button className="action-button">📊 Export Users</button>
              </div>
            </div>
            
            <div className="users-stats">
              <div className="stat-card">
                <h4>Total Users</h4>
                <p>{formatNumber(userStats?.totalUsers || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>Active Users</h4>
                <p>{formatNumber(userStats?.activeUsers || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>New Today</h4>
                <p>{formatNumber(userStats?.newUsers?.today || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>New This Week</h4>
                <p>{formatNumber(userStats?.newUsers?.week || 0)}</p>
              </div>
            </div>
            
            <div className="user-segments">
              <h3>User Segments</h3>
              <div className="segments-grid">
                <div className="segment-card">
                  <h4>New Users</h4>
                  <p>{formatNumber(150)}</p>
                  <div className="segment-bar" style={{ width: '15%' }}></div>
                </div>
                <div className="segment-card">
                  <h4>Active Users</h4>
                  <p>{formatNumber(600)}</p>
                  <div className="segment-bar" style={{ width: '60%' }}></div>
                </div>
                <div className="segment-card">
                  <h4>Inactive Users</h4>
                  <p>{formatNumber(200)}</p>
                  <div className="segment-bar" style={{ width: '20%' }}></div>
                </div>
                <div className="segment-card">
                  <h4>Churned Users</h4>
                  <p>{formatNumber(50)}</p>
                  <div className="segment-bar" style={{ width: '5%' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="products-content">
            <div className="section-header">
              <h3>Product Management</h3>
              <div className="section-actions">
                <button className="action-button">➕ Add Product</button>
                <button className="action-button">📤 Bulk Upload</button>
                <button className="action-button">📊 Low Stock Alert</button>
              </div>
            </div>
            
            <div className="products-stats">
              <div className="stat-card">
                <h4>Total Products</h4>
                <p>{formatNumber(productStats?.totalProducts || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>In Stock</h4>
                <p>{formatNumber(productStats?.statusBreakdown?.ACTIVE || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>Low Stock</h4>
                <p>{formatNumber(productStats?.statusBreakdown?.LOW_STOCK || 0)}</p>
              </div>
              <div className="stat-card">
                <h4>Out of Stock</h4>
                <p>{formatNumber(productStats?.statusBreakdown?.OUT_OF_STOCK || 0)}</p>
              </div>
            </div>
            
            <div className="low-stock-alerts">
              <h3>⚠️ Low Stock Alerts</h3>
              <div className="alerts-list">
                {productStats?.lowStockProducts?.slice(0, 5).map((product, index) => (
                  <div key={index} className="alert-item">
                    <div className="alert-icon">⚠️</div>
                    <div className="alert-info">
                      <div className="product-name">{product.productName}</div>
                      <div className="stock-info">Current: {product.currentStock} | Reorder at: {product.reorderLevel}</div>
                    </div>
                    <div className="alert-actions">
                      <button className="btn-reorder">🔄 Reorder</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="analytics-content">
            <div className="section-header">
              <h3>Analytics & Reports</h3>
              <div className="section-actions">
                <button className="action-button">📊 Generate Report</button>
                <button className="action-button">📤 Export Data</button>
              </div>
            </div>
            
            <div className="analytics-grid">
              <div className="analytics-card">
                <h4>Revenue Analytics</h4>
                <div className="chart-placeholder">📈 Revenue chart</div>
              </div>
              <div className="analytics-card">
                <h4>Customer Analytics</h4>
                <div className="chart-placeholder">👥 Customer chart</div>
              </div>
              <div className="analytics-card">
                <h4>Product Performance</h4>
                <div className="chart-placeholder">🛍️ Product chart</div>
              </div>
              <div className="analytics-card">
                <h4>Conversion Metrics</h4>
                <div className="chart-placeholder">📊 Conversion chart</div>
              </div>
            </div>
            
            <div className="performance-metrics">
              <h3>Performance Metrics</h3>
              <div className="metrics-grid">
                <div className="metric-item">
                  <span className="metric-label">Conversion Rate</span>
                  <span className="metric-value">3.2%</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Customer Retention</span>
                  <span className="metric-value">78%</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Average Order Value</span>
                  <span className="metric-value">{formatCurrency(salesOverview[timeRange]?.averageOrderValue || 0)}</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Gross Margin</span>
                  <span className="metric-value">42%</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
