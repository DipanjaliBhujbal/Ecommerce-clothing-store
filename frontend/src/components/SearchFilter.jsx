import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SearchFilter.css';

const SearchFilter = ({ onFilterChange, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    keyword: '',
    gender: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
    inStock: false,
    sortBy: 'name',
    sortDir: 'asc',
    ...initialFilters
  });
  
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/products/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const fetchBrands = async () => {
    try {
      const response = await axios.get('/api/products/brands');
      setBrands(response.data);
    } catch (error) {
      console.error('Failed to fetch brands:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = () => {
    setIsLoading(true);
    // The parent component will handle the actual search
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleReset = () => {
    setFilters({
      keyword: '',
      gender: '',
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
      inStock: false,
      sortBy: 'name',
      sortDir: 'asc'
    });
  };

  const hasActiveFilters = () => {
    return filters.keyword || 
           filters.gender || 
           filters.category || 
           filters.brand || 
           filters.minPrice || 
           filters.maxPrice || 
           filters.minRating || 
           filters.inStock;
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.keyword) count++;
    if (filters.gender) count++;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.minPrice) count++;
    if (filters.maxPrice) count++;
    if (filters.minRating) count++;
    if (filters.inStock) count++;
    return count;
  };

  return (
    <div className="search-filter">
      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={filters.keyword}
            onChange={(e) => handleInputChange('keyword', e.target.value)}
            className="search-input"
          />
          <button 
            className="search-button"
            onClick={handleSearch}
            disabled={isLoading}
          >
            {isLoading ? '🔍' : '🔍'}
          </button>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-header">
          <h3>Filters</h3>
          <div className="filter-actions">
            {hasActiveFilters() && (
              <button 
                className="reset-button"
                onClick={handleReset}
              >
                Reset
              </button>
            )}
            <button 
              className={`toggle-button ${isExpanded ? 'expanded' : ''}`}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? '▼' : '▶'}
            </button>
          </div>
        </div>

        {hasActiveFilters() && (
          <div className="active-filters">
            <span className="filter-count">{getActiveFilterCount()} filters applied</span>
          </div>
        )}

        <div className={`filter-content ${isExpanded ? 'expanded' : ''}`}>
          {/* Gender Filter */}
          <div className="filter-group">
            <label>Gender</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value=""
                  checked={filters.gender === ''}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                />
                <span>All</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value="1"
                  checked={filters.gender === '1'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                />
                <span>Men</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value="2"
                  checked={filters.gender === '2'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                />
                <span>Women</span>
              </label>
            </div>
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <label>Category</label>
            <select
              value={filters.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div className="filter-group">
            <label>Brand</label>
            <select
              value={filters.brand}
              onChange={(e) => handleInputChange('brand', e.target.value)}
              className="filter-select"
            >
              <option value="">All Brands</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="filter-group">
            <label>Price Range</label>
            <div className="price-range">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => handleInputChange('minPrice', e.target.value)}
                className="price-input"
                min="0"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => handleInputChange('maxPrice', e.target.value)}
                className="price-input"
                min="0"
              />
            </div>
          </div>

          {/* Rating Filter */}
          <div className="filter-group">
            <label>Minimum Rating</label>
            <div className="rating-filter">
              {[4, 3, 2, 1].map(rating => (
                <button
                  key={rating}
                  className={`rating-button ${filters.minRating == rating ? 'active' : ''}`}
                  onClick={() => handleInputChange('minRating', filters.minRating == rating ? '' : rating)}
                >
                  {'⭐'.repeat(rating)} {rating}+ Stars
                </button>
              ))}
            </div>
          </div>

          {/* Stock Filter */}
          <div className="filter-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={filters.inStock}
                onChange={(e) => handleInputChange('inStock', e.target.checked)}
              />
              <span>In Stock Only</span>
            </label>
          </div>

          {/* Sort Options */}
          <div className="filter-group">
            <label>Sort By</label>
            <div className="sort-options">
              <select
                value={filters.sortBy}
                onChange={(e) => handleInputChange('sortBy', e.target.value)}
                className="filter-select"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
                <option value="createdAt">Newest</option>
                <option value="reviewCount">Popular</option>
              </select>
              <select
                value={filters.sortDir}
                onChange={(e) => handleInputChange('sortDir', e.target.value)}
                className="filter-select"
              >
                <option value="asc">A-Z</option>
                <option value="desc">Z-A</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
