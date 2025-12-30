import React, { useState, useEffect } from 'react';
import './AdminTable.css';

const AdminTable = ({ 
  data, 
  columns, 
  loading = false, 
  pagination = {},
  onPageChange,
  onSort,
  onFilter,
  onRowAction,
  selectable = false,
  onSelectionChange,
  title,
  actions
}) => {
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setSelectedRows(new Set());
  }, [data]);

  const handleSort = (columnKey) => {
    let direction = 'asc';
    if (sortConfig.key === columnKey && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    const newSortConfig = { key: columnKey, direction };
    setSortConfig(newSortConfig);
    
    if (onSort) {
      onSort(columnKey, direction);
    }
  };

  const handleFilter = (columnKey, value) => {
    const newFilters = { ...filters, [columnKey]: value };
    setFilters(newFilters);
    
    if (onFilter) {
      onFilter(newFilters);
    }
  };

  const handleRowSelection = (rowId) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(rowId)) {
      newSelected.delete(rowId);
    } else {
      newSelected.add(rowId);
    }
    setSelectedRows(newSelected);
    
    if (onSelectionChange) {
      onSelectionChange(Array.from(newSelected));
    }
  };

  const handleSelectAll = () => {
    let newSelected;
    if (selectedRows.size === data.length) {
      newSelected = new Set();
    } else {
      newSelected = new Set(data.map(row => row.id));
    }
    setSelectedRows(newSelected);
    
    if (onSelectionChange) {
      onSelectionChange(Array.from(newSelected));
    }
  };

  const formatCellValue = (row, column) => {
    const value = row[column.key];
    
    if (column.formatter) {
      return column.formatter(value, row);
    }
    
    if (column.type === 'currency') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
      }).format(value || 0);
    }
    
    if (column.type === 'date') {
      return new Date(value).toLocaleDateString('en-IN');
    }
    
    if (column.type === 'datetime') {
      return new Date(value).toLocaleString('en-IN');
    }
    
    if (column.type === 'boolean') {
      return value ? '✓' : '✗';
    }
    
    return value || '-';
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return '↕';
    }
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const isRowSelected = (rowId) => selectedRows.has(rowId);

  const isAllSelected = data.length > 0 && selectedRows.size === data.length;

  return (
    <div className="admin-table">
      {/* Header */}
      <div className="table-header">
        <div className="header-left">
          {title && <h3 className="table-title">{title}</h3>}
          {selectable && (
            <div className="selection-info">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
                className="select-all-checkbox"
              />
              <span className="selection-count">
                {selectedRows.size} of {data.length} selected
              </span>
            </div>
          )}
        </div>
        
        <div className="header-right">
          <div className="table-actions">
            {actions && actions.map((action, index) => (
              <button
                key={index}
                onClick={action.onClick}
                className={`action-button ${action.className || ''}`}
                disabled={action.disabled}
              >
                {action.icon} {action.label}
              </button>
            ))}
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`filter-button ${showFilters ? 'active' : ''}`}
            >
              🔍 Filters
              {Object.keys(filters).length > 0 && (
                <span className="filter-count">{Object.keys(filters).length}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="filters-panel">
          <div className="filters-header">
            <h4>Filters</h4>
            <button
              onClick={() => {
                setFilters({});
                setShowFilters(false);
                if (onFilter) {
                  onFilter({});
                }
              }}
              className="clear-filters-button"
            >
              Clear All
            </button>
          </div>
          
          <div className="filters-content">
            {columns
              .filter(column => column.filterable)
              .map((column) => (
                <div key={column.key} className="filter-item">
                  <label>{column.label}</label>
                  {column.filterType === 'text' && (
                    <input
                      type="text"
                      placeholder={`Filter by ${column.label}`}
                      value={filters[column.key] || ''}
                      onChange={(e) => handleFilter(column.key, e.target.value)}
                      className="filter-input"
                    />
                  )}
                  {column.filterType === 'select' && (
                    <select
                      value={filters[column.key] || ''}
                      onChange={(e) => handleFilter(column.key, e.target.value)}
                      className="filter-select"
                    >
                      <option value="">All {column.label}</option>
                      {column.filterOptions?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  )}
                  {column.filterType === 'date' && (
                    <input
                      type="date"
                      value={filters[column.key] || ''}
                      onChange={(e) => handleFilter(column.key, e.target.value)}
                      className="filter-input"
                    />
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-container">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading data...</p>
          </div>
        ) : data.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No data available</h3>
            <p>Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                {selectable && (
                  <th className="select-column">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={handleSelectAll}
                      className="select-all-checkbox"
                    />
                  </th>
                )}
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={column.sortable ? 'sortable' : ''}
                    onClick={() => column.sortable && handleSort(column.key)}
                  >
                    <div className="column-header">
                      <span>{column.label}</span>
                      {column.sortable && (
                        <span className="sort-icon">{getSortIcon(column.key)}</span>
                      )}
                    </div>
                  </th>
                ))}
                {onRowAction && <th className="actions-column">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr
                  key={row.id}
                  className={isRowSelected(row.id) ? 'selected' : ''}
                >
                  {selectable && (
                    <td className="select-column">
                      <input
                        type="checkbox"
                        checked={isRowSelected(row.id)}
                        onChange={() => handleRowSelection(row.id)}
                        className="row-checkbox"
                      />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.key} className={column.className}>
                      {formatCellValue(row, column)}
                    </td>
                  ))}
                  {onRowAction && (
                    <td className="actions-column">
                      <div className="row-actions">
                        {onRowAction(row).map((action, index) => (
                          <button
                            key={index}
                            onClick={() => action.onClick(row)}
                            className={`row-action-button ${action.className || ''}`}
                            title={action.title}
                          >
                            {action.icon}
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="pagination">
          <div className="pagination-info">
            <span>
              Showing {((pagination.page - 1) * pagination.size) + 1} to{' '}
              {Math.min(pagination.page * pagination.size, pagination.total)} of{' '}
              {pagination.total} entries
            </span>
          </div>
          
          <div className="pagination-controls">
            <button
              onClick={() => onPageChange(1)}
              disabled={pagination.page === 1}
              className="pagination-button"
            >
              First
            </button>
            <button
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="pagination-button"
            >
              Previous
            </button>
            
            <div className="page-numbers">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum;
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1;
                } else if (pagination.page <= 3) {
                  pageNum = i + 1;
                } else if (pagination.page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i;
                } else {
                  pageNum = pagination.page - 2 + i;
                }
                
                return (
                  <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`page-number ${pagination.page === pageNum ? 'active' : ''}`}
                >
                  {pageNum}
                </button>
              );
            })}
            </div>
            
            <button
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="pagination-button"
            >
              Next
            </button>
            <button
              onClick={() => onPageChange(pagination.totalPages)}
              disabled={pagination.page === pagination.totalPages}
              className="pagination-button"
            >
              Last
            </button>
          </div>
          
          <div className="page-size-selector">
            <span>Show</span>
            <select
              value={pagination.size}
              onChange={(e) => onPageChange(1, parseInt(e.target.value))}
              className="page-size-select"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTable;
