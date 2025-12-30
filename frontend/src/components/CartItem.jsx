import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import './CartItem.css';

const CartItemComponent = ({ item, onRemove, onUpdateQuantity, compact = false }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [quantity, setQuantity] = useState(item.quantity);
  const { loading } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price || 0);
  };

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1 || newQuantity > item.availableStock) return;
    
    setIsUpdating(true);
    try {
      await onUpdateQuantity(item.id, newQuantity);
      setQuantity(newQuantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
      // Revert to original quantity on error
      setQuantity(item.quantity);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsUpdating(true);
    try {
      await onRemove(item.id);
    } catch (error) {
      console.error('Failed to remove item:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const incrementQuantity = () => {
    if (quantity < item.availableStock) {
      handleQuantityChange(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      handleQuantityChange(quantity - 1);
    }
  };

  const isInStock = item.inStock;
  const hasDiscount = item.hasDiscount;
  const discountAmount = item.discountAmount;
  const originalPrice = item.unitPrice + discountAmount;

  return (
    <div className={`cart-item ${compact ? 'compact' : ''} ${!isInStock ? 'out-of-stock' : ''}`}>
      <div className="item-image">
        <img 
          src={item.productVariant?.image || '/placeholder-product.jpg'} 
          alt={item.productName}
          onError={(e) => {
            e.target.src = '/placeholder-product.jpg';
          }}
        />
        {!isInStock && (
          <div className="stock-overlay">
            <span>Out of Stock</span>
          </div>
        )}
      </div>

      <div className="item-details">
        <div className="item-header">
          <h3 className="item-name">{item.productName}</h3>
          {!compact && (
            <button 
              className="remove-btn"
              onClick={handleRemove}
              disabled={isUpdating || loading}
              title="Remove item"
            >
              ×
            </button>
          )}
        </div>

        <div className="item-variant">
          <span className="variant-info">
            {item.productVariant?.size} - {item.productVariant?.color}
          </span>
          <span className="variant-sku">
            SKU: {item.productVariant?.sku || 'N/A'}
          </span>
        </div>

        <div className="item-price">
          <div className="price-info">
            <span className="current-price">{formatPrice(item.unitPrice)}</span>
            {hasDiscount && (
              <span className="original-price">{formatPrice(originalPrice)}</span>
            )}
          </div>
          {hasDiscount && (
            <div className="discount-badge">
              -{formatPrice(discountAmount)} ({Math.round(item.discountPercentage * 100)}% OFF)
            </div>
          )}
        </div>

        <div className="item-stock">
          {isInStock ? (
            <span className="in-stock">
              ✓ {item.availableStock} available
            </span>
          ) : (
            <span className="out-of-stock-text">
              ✗ Out of stock
            </span>
          )}
        </div>
      </div>

      <div className="item-actions">
        <div className="quantity-control">
          <label className="quantity-label">Quantity</label>
          <div className="quantity-selector">
            <button 
              className="quantity-btn decrement"
              onClick={decrementQuantity}
              disabled={quantity <= 1 || isUpdating || loading || !isInStock}
            >
              −
            </button>
            <input 
              type="number" 
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                if (val >= 1 && val <= item.availableStock) {
                  handleQuantityChange(val);
                }
              }}
              min="1"
              max={item.availableStock}
              disabled={isUpdating || loading || !isInStock}
              className="quantity-input"
            />
            <button 
              className="quantity-btn increment"
              onClick={incrementQuantity}
              disabled={quantity >= item.availableStock || isUpdating || loading || !isInStock}
            >
              +
            </button>
          </div>
          {quantity > item.availableStock && (
            <span className="stock-warning">
              Only {item.availableStock} available
            </span>
          )}
        </div>

        <div className="item-total">
          <span className="total-label">Total</span>
          <span className="total-price">{formatPrice(item.totalPrice)}</span>
        </div>

        {compact && (
          <button 
            className="remove-btn-compact"
            onClick={handleRemove}
            disabled={isUpdating || loading}
          >
            Remove
          </button>
        )}
      </div>

      {isUpdating && (
        <div className="updating-overlay">
          <div className="updating-spinner"></div>
        </div>
      )}
    </div>
  );
};

export default CartItemComponent;
