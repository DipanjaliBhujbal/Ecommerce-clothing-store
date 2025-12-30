import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExclamationTriangle, FaBell, FaSync, FaTimes, FaBox, FaChartLine, FaArrowUp, FaArrowDown, FaClock, FaFilter, FaSearch } from 'react-icons/fa';
import './LowStockAlerts.css';

const LowStockAlerts = ({ alerts, onReorder, onDismiss, autoRefresh = false, refreshInterval = 30000 }) => {
  const [localAlerts, setLocalAlerts] = useState([]);
  const [isAutoRefresh, setIsAutoRefresh] = useState(autoRefresh);
  const [lastRefresh, setLastRefresh] = useState(null);

  useEffect(() => {
    setLocalAlerts(alerts || []);
  }, [alerts]);

  useEffect(() => {
    setIsAutoRefresh(autoRefresh);
  }, [autoRefresh]);

  useEffect(() => {
    if (isAutoRefresh && refreshInterval > 0) {
      const interval = setInterval(() => {
        setLastRefresh(new Date());
        // In a real implementation, this would fetch fresh alerts from the API
        // For now, we'll just update the timestamp
        setLocalAlerts(prev => prev.map(alert => ({
          ...alert,
          lastUpdated: new Date()
        })));
      }, refreshInterval);

      return () => clearInterval(interval);
    }
  }, [isAutoRefresh, refreshInterval]);

  const getSeverityColor = (level) => {
    switch (level) {
      case 'CRITICAL':
        return '#dc2626';
      case 'HIGH':
        return '#f59e0b';
      case 'MEDIUM':
        return '#f97316';
      case 'LOW':
        return '#3b82f6';
      default:
        return '#6b7280';
    }
  };

  const getSeverityIcon = (level) => {
    switch (level) {
      case 'CRITICAL':
        return '🚨';
      case 'HIGH':
        return '⚠️';
      case 'MEDIUM':
        return '⚠️';
      case 'LOW':
        return '⚠️';
      default:
        return '📋';
    }
  };

  const getUrgencyAction = (level) => {
    switch (level) {
      case 'CRITICAL':
        return 'Reorder Immediately';
      case 'HIGH':
        return 'Reorder Soon';
      case 'MEDIUM':
        return 'Consider Reorder';
      case 'LOW':
        return 'Monitor Stock';
      default:
        return 'Normal';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount || 0);
  };

  const handleDismiss = (alertId) => {
    setLocalAlerts(prev => prev.filter(alert => alert.id !== alertId));
    if (onDismiss) {
      onDismiss(alertId);
    }
  };

  const handleReorder = (alert) => {
    if (onReorder) {
      onReorder(alert);
    }
  };

  const handleRefresh = () => {
    setLastRefresh(new Date());
    // In a real implementation, this would fetch fresh alerts from the API
    // For now, we'll just update the timestamp
    setLocalAlerts(prev => prev.map(alert => ({
      ...alert,
      lastUpdated: new Date()
    })));
  };

  const getAlertCountBySeverity = () => {
    const counts = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0
    };

    localAlerts.forEach(alert => {
      const level = alert.alertLevel?.toUpperCase();
      if (counts[level.toLowerCase()] !== undefined) {
        counts[level.toLowerCase()]++;
      }
    });

    return counts;
  };

  const alertCounts = getAlertCountBySeverity();

  return (
    <motion.div 
      className="low-stock-alerts"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="alerts-header"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="header-left">
          <motion.h3 
            className="alerts-title"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaBox className="title-icon" />
            Low Stock Alerts
          </motion.h3>
          <motion.span 
            className="alert-count-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <FaBell className="badge-icon" />
            {localAlerts.length} Active Alerts
          </motion.span>
        </div>
        <div className="header-right">
          <motion.div 
            className="alert-summary"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            {[
              { level: 'critical', count: alertCounts.critical, color: '#dc2626', bgColor: '#fef2f2' },
              { level: 'high', count: alertCounts.high, color: '#f59e0b', bgColor: '#fef3c7' },
              { level: 'medium', count: alertCounts.medium, color: '#f97316', bgColor: '#fff7ed' },
              { level: 'low', count: alertCounts.low, color: '#3b82f6', bgColor: '#eff6ff' }
            ].map((item, index) => (
              <motion.span
                key={item.level}
                className={`summary-item ${item.level}`}
                style={{ backgroundColor: item.bgColor, color: item.color }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="summary-count">{item.count}</span>
                {item.level.charAt(0).toUpperCase() + item.level.slice(1)}
              </motion.span>
            ))}
          </motion.div>
          <motion.div 
            className="header-actions"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button
              className={`refresh-button ${isAutoRefresh ? 'active' : ''}`}
              onClick={handleRefresh}
              title={isAutoRefresh ? 'Auto-refresh is enabled' : 'Refresh now'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSync className={isAutoRefresh ? 'spinning' : ''} />
              Refresh
            </motion.button>
            <motion.button
              className={`auto-refresh-toggle ${isAutoRefresh ? 'active' : ''}`}
              onClick={() => setIsAutoRefresh(!isAutoRefresh)}
              title={isAutoRefresh ? 'Disable auto-refresh' : 'Enable auto-refresh'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaClock />
              Auto
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {localAlerts.length === 0 ? (
        <div className="no-alerts">
          <div className="no-alerts-icon">✅</div>
          <h4>No Low Stock Alerts</h4>
          <p>All products have sufficient stock levels.</p>
          {lastRefresh && (
            <p className="last-refresh">
              Last checked: {lastRefresh.toLocaleTimeString()}
            </p>
          )}
        </div>
      ) : (
        <div className="alerts-list">
          {localAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`alert-item ${alert.alertLevel.toLowerCase()}`}
            >
              <div className="alert-left">
                <div className="alert-icon">
                  {getSeverityIcon(alert.alertLevel)}
                </div>
                <div className="alert-content">
                  <div className="alert-title">
                    <h4>{alert.productName}</h4>
                    <span className={`severity-badge ${alert.alertLevel.toLowerCase()}`}>
                      {alert.alertLevel}
                    </span>
                  </div>
                  <div className="alert-details">
                    <div className="detail-row">
                      <span className="detail-label">Current Stock:</span>
                      <span className="detail-value">{alert.currentStock}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Reorder Level:</span>
                      <span className="detail-value">{alert.reorderLevel}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Recommended Order:</span>
                      <span className="detail-value">{alert.recommendedOrder}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Estimated Cost:</span>
                      <span className="detail-value">{formatCurrency(alert.estimatedCost)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Supplier:</span>
                      <span className="detail-value">{alert.supplier || 'Default'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Lead Time:</span>
                      <span className="detail-value">{alert.leadTime || '3-5 days'}</span>
                    </div>
                  </div>
                  <div className="alert-actions">
                    <button
                      className="action-button reorder-button"
                      onClick={() => handleReorder(alert)}
                      title={getUrgencyAction(alert.alertLevel)}
                    >
                      🔄 Reorder
                    </button>
                    <button
                      className="action-button dismiss-button"
                      onClick={() => handleDismiss(alert.id)}
                      title="Dismiss alert"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
              <div className="alert-right">
                <div className="alert-urgency">
                  <span
                    className={`urgency-indicator ${alert.alertLevel.toLowerCase()}`}
                    style={{ backgroundColor: getSeverityColor(alert.alertLevel) }}
                  >
                    {getUrgencyAction(alert.alertLevel)}
                  </span>
                </div>
                <div className="alert-time">
                  <span className="time-label">Last Updated:</span>
                  <span className="time-value">
                    {alert.lastUpdated
                      ? new Date(alert.lastUpdated).toLocaleString()
                      : 'Never'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Alert Statistics */}
      {localAlerts.length > 0 && (
        <div className="alert-statistics">
          <h4>Alert Statistics</h4>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{alertCounts.critical}</div>
              <div className="stat-label">Critical</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{alertCounts.high}</div>
              <div className="stat-label">High Priority</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{alertCounts.medium}</div>
              <div className="stat-label">Medium Priority</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{alertCounts.low}</div>
              <div className="stat-label">Low Priority</div>
            </div>
          </div>
          <div className="total-value">
            <div className="total-number">
              {formatCurrency(
                localAlerts.reduce((sum, alert) => sum + (alert.estimatedCost || 0), 0)
              )}
            </div>
            <div className="total-label">Total Reorder Value</div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default LowStockAlerts;
