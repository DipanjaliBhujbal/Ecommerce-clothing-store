import React from 'react';
import './CartPriceBreakdown.css';

const CartPriceBreakdown = ({ pricing, coupon, onRemoveCoupon, compact = false }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price || 0);
  };

  const formatPercentage = (percentage) => {
    return `${Math.round(percentage * 100)}%`;
  };

  if (!pricing) {
    return (
      <div className="price-breakdown loading">
        <div className="loading-skeleton"></div>
      </div>
    );
  }

  const {
    subtotal = 0,
    tax = 0,
    taxRate = 0.08,
    shipping = 0,
    shippingCost = 9.99,
    discount = 0,
    couponCode = null,
    total = 0
  } = pricing;

  const hasDiscount = discount > 0;
  const hasFreeShipping = shipping === 0 && subtotal < 50;
  const qualifiesForFreeShipping = subtotal >= 50;

  return (
    <div className={`price-breakdown ${compact ? 'compact' : ''}`}>
      <div className="price-row">
        <span className="price-label">Subtotal</span>
        <span className="price-value">{formatPrice(subtotal)}</span>
      </div>

      <div className="price-row">
        <span className="price-label">
          Tax
          <span className="tax-rate">({formatPercentage(taxRate)})</span>
        </span>
        <span className="price-value">{formatPrice(tax)}</span>
      </div>

      <div className="price-row">
        <span className="price-label">
          Shipping
          {qualifiesForFreeShipping && (
            <span className="free-shipping-badge">FREE</span>
          )}
        </span>
        <span className={`price-value ${hasFreeShipping ? 'free-shipping' : ''}`}>
          {hasFreeShipping ? 'FREE' : formatPrice(shipping)}
        </span>
      </div>

      {hasDiscount && (
        <div className="price-row discount-row">
          <span className="price-label">
            Discount
            {couponCode && (
              <span className="coupon-code">{couponCode}</span>
            )}
          </span>
          <div className="discount-value-container">
            <span className="price-value discount-value">
              -{formatPrice(discount)}
            </span>
            {couponCode && onRemoveCoupon && (
              <button 
                className="remove-coupon-btn"
                onClick={onRemoveCoupon}
                title="Remove coupon"
              >
                ×
              </button>
            )}
          </div>
        </div>
      )}

      <div className="price-divider"></div>

      <div className="price-row total-row">
        <span className="price-label total-label">Total</span>
        <span className="price-value total-value">{formatPrice(total)}</span>
      </div>

      {!compact && (
        <div className="price-summary">
          {qualifiesForFreeShipping ? (
            <div className="savings-message">
              ✓ You qualify for free shipping!
            </div>
          ) : subtotal > 0 && (
            <div className="free-shipping-progress">
              <div className="progress-info">
                <span>Add {formatPrice(50 - subtotal)} more for free shipping</span>
                <span>{formatPrice(subtotal)} / {formatPrice(50)}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          )}

          {hasDiscount && coupon && (
            <div className="coupon-details">
              <div className="coupon-info">
                <strong>{coupon.code}</strong> - {coupon.description}
              </div>
              {coupon.discountType === 'PERCENTAGE' && (
                <div className="coupon-savings">
                  {formatPercentage(coupon.discountValue / 100)} off your order
                </div>
              )}
              {coupon.discountType === 'FLAT_AMOUNT' && (
                <div className="coupon-savings">
                  {formatPrice(coupon.discountValue)} off your order
                </div>
              )}
              {coupon.minimumAmount && (
                <div className="coupon-requirement">
                  Minimum order: {formatPrice(coupon.minimumAmount)}
                </div>
              )}
            </div>
          )}

          {subtotal > 0 && !hasDiscount && (
            <div className="savings-tip">
              <span className="tip-icon">💡</span>
              <span>Use a coupon code to save on your order!</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CartPriceBreakdown;
