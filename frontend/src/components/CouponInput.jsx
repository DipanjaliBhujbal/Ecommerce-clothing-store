import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import './CouponInput.css';

const CouponInput = ({ compact = false, onCouponApplied }) => {
  const [couponCode, setCouponCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAvailable, setShowAvailable] = useState(false);
  const [availableCoupons, setAvailableCoupons] = useState([]);
  
  const { cart, applyCoupon, removeCoupon, loading } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price || 0);
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    
    if (!couponCode.trim()) {
      setError('Please enter a coupon code');
      return;
    }

    setIsApplying(true);
    setError('');
    setSuccess('');

    try {
      const result = await applyCoupon(couponCode.trim());
      setSuccess('Coupon applied successfully!');
      setCouponCode('');
      if (onCouponApplied) {
        onCouponApplied(result);
      }
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to apply coupon');
    } finally {
      setIsApplying(false);
    }
  };

  const handleRemoveCoupon = async () => {
    setIsApplying(true);
    setError('');
    setSuccess('');

    try {
      await removeCoupon();
      setSuccess('Coupon removed successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to remove coupon');
    } finally {
      setIsApplying(false);
    }
  };

  const fetchAvailableCoupons = async () => {
    try {
      const response = await fetch('/api/coupons/available');
      const data = await response.json();
      setAvailableCoupons(data.coupons || []);
      setShowAvailable(true);
    } catch (error) {
      console.error('Failed to fetch available coupons:', error);
    }
  };

  const handleCouponClick = (coupon) => {
    setCouponCode(coupon.code);
    setShowAvailable(false);
  };

  const handleInputChange = (e) => {
    setCouponCode(e.target.value.toUpperCase());
    setError('');
    setSuccess('');
  };

  const hasCoupon = cart.couponCode;

  return (
    <div className={`coupon-input ${compact ? 'compact' : ''}`}>
      {hasCoupon ? (
        <div className="applied-coupon">
          <div className="coupon-info">
            <span className="coupon-code">{cart.couponCode}</span>
            <span className="coupon-applied">Applied</span>
          </div>
          <button 
            className="remove-coupon-btn"
            onClick={handleRemoveCoupon}
            disabled={isApplying || loading}
          >
            {isApplying ? 'Removing...' : 'Remove'}
          </button>
        </div>
      ) : (
        <div className="coupon-form">
          <form onSubmit={handleApplyCoupon}>
            <div className="input-group">
              <input
                type="text"
                value={couponCode}
                onChange={handleInputChange}
                placeholder="Enter coupon code"
                className="coupon-input-field"
                disabled={isApplying || loading}
                maxLength={20}
              />
              <button 
                type="submit"
                className="apply-coupon-btn"
                disabled={!couponCode.trim() || isApplying || loading}
              >
                {isApplying ? 'Applying...' : 'Apply'}
              </button>
            </div>
          </form>
          
          {error && (
            <div className="coupon-error">
              <span className="error-icon">⚠</span>
              {error}
            </div>
          )}
          
          {success && (
            <div className="coupon-success">
              <span className="success-icon">✓</span>
              {success}
            </div>
          )}
          
          {!compact && (
            <div className="coupon-actions">
              <button 
                className="view-coupons-btn"
                onClick={fetchAvailableCoupons}
                type="button"
              >
                View Available Coupons
              </button>
            </div>
          )}
        </div>
      )}

      {!compact && showAvailable && (
        <div className="available-coupons">
          <div className="coupons-header">
            <h4>Available Coupons</h4>
            <button 
              className="close-coupons-btn"
              onClick={() => setShowAvailable(false)}
            >
              ×
            </button>
          </div>
          
          {availableCoupons.length > 0 ? (
            <div className="coupons-list">
              {availableCoupons.map(coupon => (
                <div key={coupon.id} className="coupon-card">
                  <div className="coupon-details">
                    <div className="coupon-header">
                      <span className="coupon-code-display">{coupon.code}</span>
                      <span className="coupon-discount">
                        {coupon.discountType === 'PERCENTAGE' 
                          ? `${coupon.discountValue}% OFF`
                          : formatPrice(coupon.discountValue) + ' OFF'
                        }
                      </span>
                    </div>
                    <p className="coupon-description">{coupon.description}</p>
                    {coupon.minimumAmount && (
                      <p className="coupon-minimum">
                        Minimum order: {formatPrice(coupon.minimumAmount)}
                      </p>
                    )}
                    {coupon.endDate && (
                      <p className="coupon-expiry">
                        Expires: {new Date(coupon.endDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <button 
                    className="use-coupon-btn"
                    onClick={() => handleCouponClick(coupon)}
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-coupons">
              <p>No available coupons at the moment.</p>
            </div>
          )}
        </div>
      )}

      {!compact && !hasCoupon && (
        <div className="coupon-tips">
          <div className="tip">
            <span className="tip-icon">💡</span>
            <span>Enter a coupon code to get discounts on your order!</span>
          </div>
          <div className="tip">
            <span className="tip-icon">🎁</span>
            <span>Check our newsletter for exclusive coupon codes.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponInput;
