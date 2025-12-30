import React, { useState, useEffect } from 'react';
import './VariantSelector.css';

const VariantSelector = ({ variants, onVariantChange, selectedVariant }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [availableSizes, setAvailableSizes] = useState([]);
  const [availableColors, setAvailableColors] = useState([]);
  const [currentVariant, setCurrentVariant] = useState(null);

  useEffect(() => {
    if (variants && variants.length > 0) {
      // Extract unique sizes and colors
      const sizes = [...new Set(variants.map(v => v.size).filter(Boolean))];
      const colors = [...new Set(variants.map(v => v.color).filter(Boolean))];
      
      setAvailableSizes(sizes);
      setAvailableColors(colors);
      
      // Set initial selections if provided
      if (selectedVariant) {
        setSelectedSize(selectedVariant.size);
        setSelectedColor(selectedVariant.color);
        setCurrentVariant(selectedVariant);
      } else if (sizes.length > 0 && colors.length > 0) {
        // Find first available variant
        const firstVariant = variants.find(v => v.size === sizes[0] && v.color === colors[0]);
        if (firstVariant) {
          setSelectedSize(sizes[0]);
          setSelectedColor(colors[0]);
          setCurrentVariant(firstVariant);
          onVariantChange(firstVariant);
        }
      }
    }
  }, [variants, selectedVariant, onVariantChange]);

  const handleSizeChange = (size) => {
    setSelectedSize(size);
    
    // Find available variant with new size and current color
    const variant = variants.find(v => v.size === size && v.color === selectedColor);
    
    if (variant) {
      setCurrentVariant(variant);
      onVariantChange(variant);
    } else {
      // If current color is not available with new size, find first available color
      const availableVariant = variants.find(v => v.size === size);
      if (availableVariant) {
        setSelectedColor(availableVariant.color);
        setCurrentVariant(availableVariant);
        onVariantChange(availableVariant);
      }
    }
  };

  const handleColorChange = (color) => {
    setSelectedColor(color);
    
    // Find available variant with current size and new color
    const variant = variants.find(v => v.size === selectedSize && v.color === color);
    
    if (variant) {
      setCurrentVariant(variant);
      onVariantChange(variant);
    } else {
      // If current size is not available with new color, find first available size
      const availableVariant = variants.find(v => v.color === color);
      if (availableVariant) {
        setSelectedSize(availableVariant.size);
        setCurrentVariant(availableVariant);
        onVariantChange(availableVariant);
      }
    }
  };

  const getVariantForSizeColor = (size, color) => {
    return variants.find(v => v.size === size && v.color === color);
  };

  const isVariantAvailable = (size, color) => {
    const variant = getVariantForSizeColor(size, color);
    return variant && variant.stock > 0;
  };

  const getStockStatus = (size, color) => {
    const variant = getVariantForSizeColor(size, color);
    if (!variant) return null;
    if (variant.stock === 0) return 'out-of-stock';
    if (variant.stock < 5) return 'low-stock';
    return 'in-stock';
  };

  const renderSizeOptions = () => {
    return availableSizes.map(size => {
      const stockStatus = selectedColor ? getStockStatus(size, selectedColor) : null;
      const isAvailable = !selectedColor || isVariantAvailable(size, selectedColor);
      const isSelected = selectedSize === size;
      
      return (
        <button
          key={size}
          className={`size-option ${isSelected ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''} ${stockStatus}`}
          onClick={() => isAvailable && handleSizeChange(size)}
          disabled={!isAvailable}
          title={stockStatus === 'out-of-stock' ? 'Out of stock' : stockStatus === 'low-stock' ? 'Low stock' : 'Available'}
        >
          {size}
          {stockStatus === 'low-stock' && <span className="stock-indicator low">!</span>}
        </button>
      );
    });
  };

  const renderColorOptions = () => {
    return availableColors.map(color => {
      const stockStatus = selectedSize ? getStockStatus(selectedSize, color) : null;
      const isAvailable = !selectedSize || isVariantAvailable(selectedSize, color);
      const isSelected = selectedColor === color;
      
      return (
        <button
          key={color}
          className={`color-option ${isSelected ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''} ${stockStatus}`}
          onClick={() => isAvailable && handleColorChange(color)}
          disabled={!isAvailable}
          title={color + (stockStatus === 'out-of-stock' ? ' - Out of stock' : stockStatus === 'low-stock' ? ' - Low stock' : ' - Available')}
          style={{ backgroundColor: getColorHex(color) }}
        >
          {isSelected && <span className="checkmark">✓</span>}
          {stockStatus === 'low-stock' && <span className="stock-indicator low">!</span>}
        </button>
      );
    });
  };

  const getColorHex = (colorName) => {
    const colors = {
      'red': '#FF0000',
      'blue': '#0000FF',
      'green': '#008000',
      'yellow': '#FFFF00',
      'black': '#000000',
      'white': '#FFFFFF',
      'gray': '#808080',
      'grey': '#808080',
      'brown': '#964B00',
      'pink': '#FFC0CB',
      'purple': '#800080',
      'orange': '#FFA500',
      'navy': '#000080',
      'beige': '#F5F5DC',
      'cream': '#FFFDD0',
      'khaki': '#C3B091',
      'maroon': '#800000',
      'olive': '#808000',
      'teal': '#008080',
      'silver': '#C0C0C0',
      'gold': '#FFD700',
      'indigo': '#4B0082',
      'coral': '#FF7F50',
      'salmon': '#FA8072',
      'turquoise': '#40E0D0',
      'lavender': '#E6E6FA',
      'magenta': '#FF00FF',
      'cyan': '#00FFFF'
    };
    
    return colors[colorName?.toLowerCase()] || colorName || '#CCCCCC';
  };

  if (!variants || variants.length === 0) {
    return null;
  }

  return (
    <div className="variant-selector">
      {availableSizes.length > 0 && (
        <div className="variant-group">
          <h3 className="variant-label">Size</h3>
          <div className="variant-options size-options">
            {renderSizeOptions()}
          </div>
        </div>
      )}
      
      {availableColors.length > 0 && (
        <div className="variant-group">
          <h3 className="variant-label">Color</h3>
          <div className="variant-options color-options">
            {renderColorOptions()}
          </div>
        </div>
      )}
      
      {currentVariant && (
        <div className="variant-info">
          <div className="stock-status">
            {currentVariant.stock > 0 ? (
              <span className="in-stock">
                ✓ {currentVariant.stock} items in stock
              </span>
            ) : (
              <span className="out-of-stock">
                ✗ Out of stock
              </span>
            )}
          </div>
          
          <div className="variant-details">
            <span className="variant-sku">SKU: {currentVariant.sku || 'N/A'}</span>
            {currentVariant.stock > 0 && currentVariant.stock < 5 && (
              <span className="low-stock-warning">
                Only {currentVariant.stock} left!
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VariantSelector;
