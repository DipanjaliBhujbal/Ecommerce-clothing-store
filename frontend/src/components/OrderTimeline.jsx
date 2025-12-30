import React, { useState, useEffect } from 'react';
import './OrderTimeline.css';

const OrderTimeline = ({ orderId, orderNumber, compact = false }) => {
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrderTimeline();
  }, [orderId]);

  const fetchOrderTimeline = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/orders/${orderId}/tracking`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch order timeline');
      }
      
      const data = await response.json();
      setTimeline(data.timeline || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isCompleted = (status) => {
    return timeline.some(event => event.status === status);
  };

  const isCurrent = (status) => {
    const statusOrder = ['PLACED', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];
    const currentIndex = statusOrder.indexOf(status);
    const completedStatuses = timeline.map(event => event.status);
    
    return completedStatuses.includes(status) && 
           currentIndex === completedStatuses.length - 1;
  };

  if (loading) {
    return (
      <div className="order-timeline loading">
        <div className="timeline-spinner"></div>
        <p>Loading order timeline...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-timeline error">
        <div className="error-icon">⚠️</div>
        <p>Unable to load order timeline</p>
        <button onClick={fetchOrderTimeline} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  const statusOrder = ['PLACED', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];
  const currentStatusIndex = Math.max(
    ...timeline.map(event => statusOrder.indexOf(event.status))
  );

  return (
    <div className={`order-timeline ${compact ? 'compact' : ''}`}>
      <div className="timeline-header">
        <h3>Order Timeline</h3>
        {orderNumber && (
          <span className="order-number">#{orderNumber}</span>
        )}
      </div>
      
      <div className="timeline-container">
        {statusOrder.map((status, index) => {
          const event = timeline.find(e => e.status === status);
          const completed = isCompleted(status);
          const current = isCurrent(status);
          const isFuture = index > currentStatusIndex;
          
          return (
            <div
              key={status}
              className={`timeline-item ${completed ? 'completed' : ''} ${current ? 'current' : ''} ${isFuture ? 'future' : ''}`}
            >
              <div className="timeline-marker">
                <div 
                  className="timeline-icon"
                  style={{ 
                    backgroundColor: completed ? getStatusColor(status) : '#e5e7eb',
                    color: completed ? '#ffffff' : '#9ca3af'
                  }}
                >
                  {getStatusIcon(status)}
                </div>
                {index < statusOrder.length - 1 && (
                  <div 
                    className={`timeline-connector ${completed ? 'completed' : ''}`}
                    style={{ 
                      backgroundColor: completed ? getStatusColor(status) : '#e5e7eb'
                    }}
                  />
                )}
              </div>
              
              <div className="timeline-content">
                <div className="timeline-status">
                  <h4>{status.replace('_', ' ')}</h4>
                  {current && (
                    <span className="current-indicator">Current</span>
                  )}
                </div>
                
                {event && (
                  <div className="timeline-details">
                    <p className="timeline-description">{event.description}</p>
                    <p className="timeline-timestamp">
                      {formatTimestamp(event.timestamp)}
                    </p>
                  </div>
                )}
                
                {isFuture && (
                  <div className="timeline-future">
                    <p className="future-text">Pending</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {timeline.some(event => event.status === 'CANCELLED') && (
        <div className="timeline-cancellation">
          <div className="cancellation-notice">
            <div className="cancellation-icon">❌</div>
            <div className="cancellation-details">
              <h4>Order Cancelled</h4>
              <p>This order was cancelled and will not be processed further.</p>
            </div>
          </div>
        </div>
      )}
      
      {timeline.some(event => event.status === 'RETURNED') && (
        <div className="timeline-return">
          <div className="return-notice">
            <div className="return-icon">🔄</div>
            <div className="return-details">
              <h4>Return Initiated</h4>
              <p>A return has been initiated for this order.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTimeline;
