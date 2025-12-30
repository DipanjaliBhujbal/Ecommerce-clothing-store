import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import OrderTimeline from '../components/OrderTimeline';
import DownloadInvoice from '../components/DownloadInvoice';
import './TrackOrder.css';

const TrackOrder = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState(orderNumber || '');
  const [activeTab, setActiveTab] = useState('timeline');

  useEffect(() => {
    if (orderNumber) {
      fetchOrderDetails();
    }
  }, [orderNumber]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch order details
      const orderResponse = await fetch(`/api/orders/number/${orderNumber}`);
      
      if (!orderResponse.ok) {
        throw new Error('Order not found');
      }
      
      const orderData = await orderResponse.json();
      setOrder(orderData);
      
      // Fetch tracking details
      const trackingResponse = await fetch(`/api/orders/${orderData.id}/tracking`);
      
      if (trackingResponse.ok) {
        const trackingData = await trackingResponse.json();
        setTracking(trackingData);
      }
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchInput.trim()) {
      setError('Please enter an order number');
      return;
    }
    
    // Navigate to the new order number
    navigate(`/track-order/${searchInput.trim()}`);
  };

  const getStatusColor = (status) => {
    const colors = {
      'PLACED': '#3b82f6',
      'CONFIRMED': '#10b981',
      'SHIPPED': '#f59e0b',
      'DELIVERED': '#059669',
      'CANCELLED': '#ef4444',
      'RETURNED': '#8b5cf6'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'PLACED': '📝',
      'CONFIRMED': '✅',
      'SHIPPED': '📦',
      'DELIVERED': '🏠',
      'CANCELLED': '❌',
      'RETURNED': '🔄'
    };
    return icons[status] || '📋';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount || 0);
  };

  if (loading) {
    return (
      <div className="track-order-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="track-order-page">
        <div className="search-section">
          <div className="search-container">
            <h1>Track Your Order</h1>
            <p>Enter your order number to track your package</p>
            
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-group">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Enter order number (e.g., ORD-2024-001)"
                  className="search-input"
                />
                <button type="submit" className="search-button">
                  🔍 Track
                </button>
              </div>
            </form>
            
            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
              </div>
            )}
            
            <div className="help-section">
              <h3>Need Help?</h3>
              <ul>
                <li>Check your email for the order confirmation</li>
                <li>Order number format: ORD-YYYY-NNN</li>
                <li>Contact support if you can't find your order</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="track-order-page">
      {/* Header Section */}
      <div className="order-header">
        <div className="header-content">
          <div className="order-info">
            <h1>Order #{order.orderNumber}</h1>
            <div className="order-status">
              <span 
                className="status-badge"
                style={{ backgroundColor: getStatusColor(order.status) }}
              >
                {getStatusIcon(order.status)} {order.status.replace('_', ' ')}
              </span>
            </div>
          </div>
          
          <div className="order-actions">
            <DownloadInvoice 
              orderId={order.id} 
              orderNumber={order.orderNumber}
              buttonStyle="secondary"
            />
            <button 
              className="back-button"
              onClick={() => navigate('/my-orders')}
            >
              ← My Orders
            </button>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="order-summary">
        <div className="summary-grid">
          <div className="summary-item">
            <label>Order Date</label>
            <value>{formatDate(order.createdAt)}</value>
          </div>
          <div className="summary-item">
            <label>Total Amount</label>
            <value>{formatCurrency(order.totalAmount)}</value>
          </div>
          <div className="summary-item">
            <label>Payment Method</label>
            <value>{order.methodOfPayment || 'N/A'}</value>
          </div>
          <div className="summary-item">
            <label>Estimated Delivery</label>
            <value>{formatDate(tracking?.estimatedDelivery)}</value>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="order-tabs">
        <div className="tab-buttons">
          <button
            className={`tab-button ${activeTab === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('timeline')}
          >
            📅 Timeline
          </button>
          <button
            className={`tab-button ${activeTab === 'tracking' ? 'active' : ''}`}
            onClick={() => setActiveTab('tracking')}
          >
            📦 Tracking
          </button>
          <button
            className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            📋 Details
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'timeline' && (
          <div className="timeline-section">
            <OrderTimeline 
              orderId={order.id} 
              orderNumber={order.orderNumber}
              compact={false}
            />
          </div>
        )}

        {activeTab === 'tracking' && (
          <div className="tracking-section">
            {tracking ? (
              <div className="tracking-details">
                <div className="tracking-info">
                  <div className="tracking-number">
                    <label>Tracking Number</label>
                    <value>
                      {tracking.trackingNumber || 'Not available'}
                    </value>
                    {tracking.trackingUrl && (
                      <a 
                        href={tracking.trackingUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="track-link"
                      >
                        Track on courier website →
                      </a>
                    )}
                  </div>
                  
                  <div className="courier-info">
                    <label>Courier</label>
                    <value>{tracking.courierName || 'N/A'}</value>
                  </div>
                  
                  <div className="delivery-info">
                    <label>Delivery Status</label>
                    <value className={tracking.deliveryStatus?.toLowerCase()}>
                      {tracking.deliveryStatus || 'In Transit'}
                    </value>
                  </div>
                  
                  {tracking.trackingLocation && (
                    <div className="location-info">
                      <label>Current Location</label>
                      <value>{tracking.trackingLocation}</value>
                    </div>
                  )}
                  
                  {tracking.trackingDescription && (
                    <div className="status-description">
                      <label>Latest Update</label>
                      <value>{tracking.trackingDescription}</value>
                    </div>
                  )}
                </div>

                {tracking.trackingHistory && tracking.trackingHistory.length > 0 && (
                  <div className="tracking-history">
                    <h3>Tracking History</h3>
                    <div className="history-list">
                      {tracking.trackingHistory.map((event, index) => (
                        <div key={index} className="history-item">
                          <div className="history-time">
                            {formatDate(event.timestamp)}
                          </div>
                          <div className="history-status">
                            <span className="status-icon">{getStatusIcon(event.status)}</span>
                            <span className="status-text">{event.status.replace('_', ' ')}</span>
                          </div>
                          <div className="history-location">{event.location}</div>
                          <div className="history-description">{event.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="no-tracking">
                <div className="no-tracking-icon">📦</div>
                <h3>Tracking Not Available</h3>
                <p>Tracking information will be available once your order is shipped.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'details' && (
          <div className="details-section">
            <div className="order-details-grid">
              {/* Shipping Address */}
              <div className="detail-card">
                <h3>📍 Shipping Address</h3>
                <div className="address-content">
                  <p>{order.shippingAddress || 'N/A'}</p>
                </div>
              </div>

              {/* Billing Address */}
              <div className="detail-card">
                <h3>💳 Billing Address</h3>
                <div className="address-content">
                  <p>{order.billingAddress || 'Same as shipping'}</p>
                </div>
              </div>

              {/* Order Items */}
              <div className="detail-card full-width">
                <h3>🛍️ Order Items</h3>
                <div className="items-list">
                  {order.orderItems && order.orderItems.length > 0 ? (
                    order.orderItems.map((item, index) => (
                      <div key={index} className="order-item">
                        <div className="item-info">
                          <div className="item-name">{item.productName || 'Product'}</div>
                          <div className="item-details">
                            {item.variant && <span>Variant: {item.variant}</span>}
                            {item.quantity && <span>Qty: {item.quantity}</span>}
                          </div>
                        </div>
                        <div className="item-price">
                          {formatCurrency(item.price || 0)}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p>No items found</p>
                  )}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="detail-card">
                <h3>💰 Price Breakdown</h3>
                <div className="price-breakdown">
                  <div className="price-row">
                    <span>Subtotal</span>
                    <span>{formatCurrency(order.subtotal || order.totalAmount)}</span>
                  </div>
                  <div className="price-row">
                    <span>Shipping</span>
                    <span>{formatCurrency(order.shippingCost || 0)}</span>
                  </div>
                  <div className="price-row">
                    <span>Tax</span>
                    <span>{formatCurrency(order.tax || 0)}</span>
                  </div>
                  {order.discount && (
                    <div className="price-row discount">
                      <span>Discount</span>
                      <span>-{formatCurrency(order.discount)}</span>
                    </div>
                  )}
                  <div className="price-row total">
                    <span>Total</span>
                    <span>{formatCurrency(order.totalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="detail-card">
                <h3>💳 Payment Information</h3>
                <div className="payment-info">
                  <div className="payment-row">
                    <span>Method</span>
                    <span>{order.methodOfPayment || 'N/A'}</span>
                  </div>
                  <div className="payment-row">
                    <span>Status</span>
                    <span className={`payment-status ${order.paymentStatus?.toLowerCase()}`}>
                      {order.paymentStatus || 'Pending'}
                    </span>
                  </div>
                  {order.paidAt && (
                    <div className="payment-row">
                      <span>Paid On</span>
                      <span>{formatDate(order.paidAt)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <div className="actions-container">
          <DownloadInvoice 
            orderId={order.id} 
            orderNumber={order.orderNumber}
            showPreview={true}
          />
          
          {order.status === 'DELIVERED' && (
            <button className="action-button return-button">
              🔄 Return Order
            </button>
          )}
          
          {order.status === 'PLACED' || order.status === 'CONFIRMED' ? (
            <button className="action-button cancel-button">
              ❌ Cancel Order
            </button>
          ) : null}
          
          <button className="action-button support-button">
              💬 Contact Support
            </button>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
