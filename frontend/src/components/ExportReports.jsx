import React, { useState } from 'react';
import './ExportReports.css';

const ExportReports = ({ reportType, onExport, loading = false }) => {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    format: 'csv',
    includeHeaders: true,
    dateRange: 'custom'
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleDateRangeChange = (range) => {
    const now = new Date();
    let startDate, endDate;

    switch (range) {
      case 'today':
        startDate = now.toISOString().split('T')[0];
        endDate = startDate;
        break;
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        endDate = now.toISOString().split('T')[0];
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1).toISOString().split('T')[0];
        endDate = new Date(now.getFullYear() + 1, 0, 1).toISOString().split('T')[0];
        break;
      default:
        return;
    }

    setFilters(prev => ({
      ...prev,
      startDate,
      endDate,
      dateRange: range
    }));
  };

  const handleExport = () => {
    if (onExport) {
      onExport(filters);
    }
  };

  const getReportConfig = () => {
    switch (reportType) {
      case 'orders':
        return {
          title: 'Orders Report',
          description: 'Export orders with details including status, payment, and customer information',
          availableFormats: ['csv', 'excel', 'pdf'],
          advancedFilters: [
            { key: 'status', label: 'Status', type: 'select', options: [
              { value: '', label: 'All Status' },
              { value: 'PLACED', label: 'Placed' },
              { value: 'CONFIRMED', label: 'Confirmed' },
              { value: 'SHIPPED', label: 'Shipped' },
              { value: 'DELIVERED', label: 'Delivered' },
              { value: 'CANCELLED', label: 'Cancelled' },
              { value: 'RETURNED', label: 'Returned' }
            ]},
            { key: 'paymentStatus', label: 'Payment Status', type: 'select', options: [
              { value: '', label: 'All Status' },
              { value: 'PENDING', label: 'Pending' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'FAILED', label: 'Failed' },
              { value: 'REFUNDED', label: 'Refunded' }
            ]},
            { key: 'minAmount', label: 'Min Amount', type: 'number' },
            { key: 'maxAmount', label: 'Max Amount', type: 'number' }
          ]
        };
      case 'products':
        return {
          title: 'Products Report',
          description: 'Export products with inventory, pricing, and sales information',
          availableFormats: ['csv', 'excel'],
          advancedFilters: [
            { key: 'category', label: 'Category', type: 'text' },
            { key: 'status', label: 'Status', type: 'select', options: [
              { value: '', label: 'All Status' },
              { value: 'ACTIVE', label: 'Active' },
              { value: 'INACTIVE', label: 'Inactive' },
              { value: 'OUT_OF_STOCK', label: 'Out of Stock' }
            ]},
            { key: 'stockLevel', label: 'Stock Level', type: 'select', options: [
              { value: '', label: 'All Levels' },
              { value: 'low', label: 'Low Stock (< 10)' },
              { value: 'out', label: 'Out of Stock' },
              { value: 'normal', label: 'Normal Stock' }
            ]},
            { key: 'minPrice', label: 'Min Price', type: 'number' },
            { key: 'maxPrice', label: 'Max Price', type: 'number' }
          ]
        };
      case 'users':
        return {
          title: 'Users Report',
          description: 'Export users with registration details and activity information',
          availableFormats: ['csv', 'excel'],
          advancedFilters: [
            { key: 'status', label: 'Status', type: 'select', options: [
              { value: '', label: 'All Status' },
              { value: 'ACTIVE', label: 'Active' },
              { value: 'INACTIVE', label: 'Inactive' },
              { value: 'SUSPENDED', label: 'Suspended' }
            ]},
            { key: 'role', label: 'Role', type: 'select', options: [
              { value: '', label: 'All Roles' },
              { value: 'USER', label: 'User' },
              { value: 'ADMIN', label: 'Admin' }
            ]},
            { key: 'registeredAfter', label: 'Registered After', type: 'date' },
            { key: 'registeredBefore', label: 'Registered Before', type: 'date' }
          ]
        };
      case 'payments':
        return {
          title: 'Payments Report',
          description: 'Export payments with gateway, method, and status information',
          availableFormats: ['csv', 'excel'],
          advancedFilters: [
            { key: 'status', label: 'Status', type: 'select', options: [
              { value: '', label: 'All Status' },
              { value: 'PENDING', label: 'Pending' },
              { value: 'PROCESSING', label: 'Processing' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'FAILED', label: 'Failed' },
              { value: 'REFUNDED', label: 'Refunded' }
            ]},
            { key: 'gateway', label: 'Gateway', type: 'select', options: [
              { value: '', label: 'All Gateways' },
              { value: 'RAZORPAY', label: 'Razorpay' },
              { value: 'STRIPE', label: 'Stripe' },
              { value: 'PAYPAL', label: 'PayPal' },
              { value: 'CASH_ON_DELIVERY', label: 'Cash on Delivery' }
            ]},
            { key: 'method', label: 'Payment Method', type: 'select', options: [
              { value: '', label: 'All Methods' },
              { value: 'CREDIT_CARD', label: 'Credit Card' },
              { value: 'DEBIT_CARD', label: 'Debit Card' },
              { value: 'NET_BANKING', label: 'Net Banking' },
              { value: 'UPI', label: 'UPI' },
              { value: 'WALLET', label: 'Wallet' }
            ]},
            { key: 'minAmount', label: 'Min Amount', type: 'number' },
            { key: 'maxAmount', label: 'Max Amount', type: 'number' }
          ]
        };
      case 'refunds':
        return {
          title: 'Refunds Report',
          description: 'Export refunds with status, reason, and processing information',
          availableFormats: ['csv', 'excel'],
          advancedFilters: [
            { key: 'status', label: 'Status', type: 'select', options: [
              { value: '', label: 'All Status' },
              { value: 'INITIATED', label: 'Initiated' },
              { value: 'APPROVED', label: 'Approved' },
              { value: 'PROCESSING', label: 'Processing' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'REJECTED', label: 'Rejected' },
              { value: 'CANCELLED', label: 'Cancelled' }
            ]},
            { key: 'reason', label: 'Reason', type: 'select', options: [
              { value: '', label: 'All Reasons' },
              { value: 'CUSTOMER_REQUEST', label: 'Customer Request' },
              { value: 'QUALITY_ISSUE', label: 'Quality Issue' },
              { value: 'WRONG_ITEM', label: 'Wrong Item' },
              { value: 'DAMAGED_IN_TRANSIT', label: 'Damaged in Transit' },
              { value: 'SIZE_ISSUE', label: 'Size Issue' }
            ]},
            { key: 'type', label: 'Type', type: 'select', options: [
              { value: '', label: 'All Types' },
              { value: 'FULL', label: 'Full Refund' },
              { value: 'PARTIAL', label: 'Partial Refund' }
            ]},
            { key: 'minAmount', label: 'Min Amount', type: 'number' },
            { key: 'maxAmount', label: 'Max Amount', type: 'number' }
          ]
        };
      default:
        return {
          title: 'General Report',
          description: 'Export data with customizable filters',
          availableFormats: ['csv', 'excel'],
          advancedFilters: []
        };
    }
  };

  const config = getReportConfig();

  return (
    <div className="export-reports">
      <div className="export-header">
        <h3>{config.title}</h3>
        <p className="export-description">{config.description}</p>
      </div>

      <div className="export-filters">
        {/* Date Range Selection */}
        <div className="filter-section">
          <h4>Date Range</h4>
          <div className="date-range-buttons">
            <button
              className={`range-button ${filters.dateRange === 'today' ? 'active' : ''}`}
              onClick={() => handleDateRangeChange('today')}
            >
              Today
            </button>
            <button
              className={`range-button ${filters.dateRange === 'week' ? 'active' : ''}`}
              onClick={() => handleDateRangeChange('week')}
            >
              This Week
            </button>
            <button
              className={`range-button ${filters.dateRange === 'month' ? 'active' : ''}`}
              onClick={() => handleDateRangeChange('month')}
            >
              This Month
            </button>
            <button
              className={`range-button ${filters.dateRange === 'year' ? 'active' : ''}`}
              onClick={() => handleDateRangeChange('year')}
            >
              This Year
            </button>
            <button
              className={`range-button ${filters.dateRange === 'custom' ? 'active' : ''}`}
              onClick={() => handleDateRangeChange('custom')}
            >
              Custom
            </button>
          </div>

          {filters.dateRange === 'custom' && (
            <div className="custom-dates">
              <div className="date-input">
                <label>From:</label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  className="date-field"
                />
              </div>
              <div className="date-input">
                <label>To:</label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  className="date-field"
                />
              </div>
            </div>
          )}
        </div>

        {/* Format Selection */}
        <div className="filter-section">
          <h4>Format</h4>
          <div className="format-options">
            {config.availableFormats.map(format => (
              <button
                key={format}
                className={`format-button ${filters.format === format ? 'active' : ''}`}
                onClick={() => handleFilterChange('format', format)}
              >
                {format.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Options */}
        <div className="filter-section">
          <h4>Options</h4>
          <div className="options">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={filters.includeHeaders}
                onChange={(e) => handleFilterChange('includeHeaders', e.target.checked)}
              />
              <span>Include Headers</span>
            </label>
          </div>
        </div>

        {/* Advanced Filters Toggle */}
        {config.advancedFilters.length > 0 && (
          <div className="advanced-toggle">
            <button
              className={`toggle-button ${showAdvanced ? 'active' : ''}`}
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
            </button>
          </div>
        )}

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="advanced-filters">
            <h4>Advanced Filters</h4>
            <div className="filters-grid">
              {config.advancedFilters.map(filter => (
                <div key={filter.key} className="advanced-filter">
                  <label>{filter.label}</label>
                  {filter.type === 'text' && (
                    <input
                      type="text"
                      placeholder={`Filter by ${filter.label}`}
                      value={filters[filter.key] || ''}
                      onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                      className="filter-input"
                    />
                  )}
                  {filter.type === 'select' && (
                    <select
                      value={filters[filter.key] || ''}
                      onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                      className="filter-select"
                    >
                      {filter.options.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  )}
                  {filter.type === 'number' && (
                    <input
                      type="number"
                      placeholder={`Filter by ${filter.label}`}
                      value={filters[filter.key] || ''}
                      onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                      className="filter-input"
                    />
                  )}
                  {filter.type === 'date' && (
                    <input
                      type="date"
                      value={filters[filter.key] || ''}
                      onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                      className="filter-input"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Export Action */}
      <div className="export-actions">
        <button
          className="export-button"
          onClick={handleExport}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="loading-spinner"></span>
              Exporting...
            </>
          ) : (
            <>
              <span className="export-icon">📤</span>
              Export {config.title}
            </>
          )}
        </button>
        
        <button
          className="reset-button"
          onClick={() => {
            setFilters({
              startDate: '',
              endDate: '',
              format: 'csv',
              includeHeaders: true,
              dateRange: 'today'
            });
            setShowAdvanced(false);
          }}
        >
          <span className="reset-icon">🔄</span>
          Reset
        </button>
      </div>

      {/* Export Summary */}
      <div className="export-summary">
        <h4>Export Summary</h4>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Report Type:</span>
            <span className="summary-value">{config.title}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Format:</span>
            <span className="summary-value">{filters.format.toUpperCase()}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Date Range:</span>
            <span className="summary-value">
              {filters.dateRange === 'custom' 
                ? `${filters.startDate || 'Not set'} to ${filters.endDate || 'Not set'}`
                : filters.dateRange.charAt(0).toUpperCase() + filters.dateRange.slice(1)
              }
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Headers:</span>
            <span className="summary-value">{filters.includeHeaders ? 'Included' : 'Excluded'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportReports;
