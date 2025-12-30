import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import CartItem from './CartItem';
import CartPriceBreakdown from './CartPriceBreakdown';
import CouponInput from './CouponInput';
import './CartSidebar.css';

const CartSidebar = ({ isOpen, onClose, onCheckout }) => {
  const { cart, loading, removeFromCart, updateCartItem, clearCart, getTotalItems, getTotal } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price || 0);
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
    } catch (error) {
      console.error('Failed to remove item:', error);
    }
  };

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, quantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCart();
      } catch (error) {
        console.error('Failed to clear cart:', error);
      }
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      if (onCheckout) {
        await onCheckout();
      }
    } catch (error) {
      console.error('Checkout failed:', error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleCheckoutClick = () => {
    if (cart.items && cart.items.length > 0) {
      onClose(); // Close sidebar before checkout
      handleCheckout();
    }
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (isOpen && !event.target.closest('.cart-sidebar') && !event.target.closest('.cart-sidebar-toggle')) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen, onClose]);

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [isOpen, onClose]);

  const itemCount = getTotalItems();
  const cartTotal = getTotal();
  const hasItems = cart.items && cart.items.length > 0;

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="cart-sidebar-overlay" onClick={onClose} />}
      
      {/* Sidebar */}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-sidebar-header">
          <h2 className="cart-title">
            Shopping Cart
            {itemCount > 0 && (
              <span className="item-count">({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
            )}
          </h2>
          <button 
            className="close-btn"
            onClick={onClose}
            title="Close cart"
          >
            ×
          </button>
        </div>

        <div className="cart-sidebar-content">
          {loading ? (
            <div className="cart-loading">
              <div className="loading-spinner"></div>
              <p>Loading your cart...</p>
            </div>
          ) : !hasItems ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some items to get started!</p>
              <button className="continue-shopping-btn" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="cart-items">
                <div className="cart-items-header">
                  <span className="items-count">{itemCount} items</span>
                  <button 
                    className="clear-cart-btn"
                    onClick={handleClearCart}
                    title="Clear cart"
                  >
                    Clear All
                  </button>
                </div>
                
                <div className="cart-items-list">
                  {cart.items.map(item => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onRemove={handleRemoveItem}
                      onUpdateQuantity={handleUpdateQuantity}
                      compact={true}
                    />
                  ))}
                </div>
              </div>

              {/* Coupon Section */}
              <div className="cart-coupon-section">
                <CouponInput compact={true} />
              </div>

              {/* Price Breakdown */}
              <div className="cart-pricing-section">
                <CartPriceBreakdown 
                  pricing={cart.pricing} 
                  compact={true}
                  onRemoveCoupon={() => {/* Handle coupon removal */}}
                />
              </div>

              {/* Checkout Section */}
              <div className="cart-checkout-section">
                <div className="checkout-summary">
                  <div className="total-row">
                    <span className="total-label">Total</span>
                    <span className="total-amount">{formatPrice(cartTotal)}</span>
                  </div>
                  
                  {cart.pricing?.discount > 0 && (
                    <div className="savings-message">
                      You saved {formatPrice(cart.pricing.discount)} with coupons!
                    </div>
                  )}
                </div>

                <button 
                  className="checkout-btn"
                  onClick={handleCheckoutClick}
                  disabled={isCheckingOut || loading}
                >
                  {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                </button>

                <button 
                  className="continue-shopping-btn"
                  onClick={onClose}
                >
                  Continue Shopping
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="cart-sidebar-footer">
          <div className="footer-links">
            <a href="/help" className="footer-link">Help</a>
            <a href="/shipping" className="footer-link">Shipping Info</a>
            <a href="/returns" className="footer-link">Returns</a>
          </div>
          <div className="footer-text">
            <span>Secure checkout powered by SSL</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
