package com.eiadss.store.service;

import com.eiadss.store.entity.Cart;
import com.eiadss.store.entity.CartItem;
import com.eiadss.store.entity.Coupon;
import com.eiadss.store.entity.ProductVariant;
import com.eiadss.store.dao.CartRepo;
import com.eiadss.store.dao.CartItemRepo;
import com.eiadss.store.dao.CouponRepo;
import com.eiadss.store.dao.ProductVariantRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
public class PricingService {

    @Autowired
    private CartRepo cartRepo;

    @Autowired
    private CartItemRepo cartItemRepo;

    @Autowired
    private CouponRepo couponRepo;

    @Autowired
    private ProductVariantRepo productVariantRepo;

    private static final Double TAX_RATE = 0.08; // 8% tax rate
    private static final Double SHIPPING_COST = 9.99; // Flat shipping cost

    public Map<String, Object> calculateCartPricing(Long cartId) {
        Map<String, Object> pricing = new HashMap<>();
        
        Optional<Cart> cartOpt = cartRepo.findById(cartId);
        if (!cartOpt.isPresent()) {
            pricing.put("error", "Cart not found");
            return pricing;
        }
        
        Cart cart = cartOpt.get();
        
        // Calculate subtotal
        Double subtotal = calculateSubtotal(cart);
        
        // Calculate tax
        Double tax = calculateTax(subtotal);
        
        // Calculate shipping
        Double shipping = calculateShipping(cart, subtotal);
        
        // Calculate discount
        Double discount = 0.0;
        String couponCode = null;
        if (cart.getCouponCode() != null) {
            Optional<Coupon> couponOpt = couponRepo.findByCode(cart.getCouponCode());
            if (couponOpt.isPresent() && couponOpt.get().isValid()) {
                Coupon coupon = couponOpt.get();
                discount = coupon.calculateDiscount(subtotal);
                couponCode = coupon.getCode();
            }
        }
        
        // Calculate total
        Double total = subtotal + tax + shipping - discount;
        
        // Round to 2 decimal places
        subtotal = Math.round(subtotal * 100.0) / 100.0;
        tax = Math.round(tax * 100.0) / 100.0;
        shipping = Math.round(shipping * 100.0) / 100.0;
        discount = Math.round(discount * 100.) / 100.0;
        total = Math.round(total * 100. / 100.0);
        
        pricing.put("subtotal", subtotal);
        pricing.put("tax", tax);
        pricing.put("taxRate", TAX_RATE);
        pricing.put("shipping", shipping);
        pricing.put("shippingCost", SHIPPING_COST);
        pricing.put("discount", discount);
        pricing.put("couponCode", couponCode);
        pricing.put("total", total);
        pricing.put("itemCount", cart.getTotalItems());
        
        return pricing;
    }

    public Double calculateSubtotal(Cart cart) {
        if (cart.getItems() == null || cart.getItems().isEmpty()) {
            return 0.0;
        }
        
        return cart.getItems().stream()
                .mapToDouble(CartItem::getTotalPrice)
                .sum();
    }

    public Double calculateTax(Double subtotal) {
        return subtotal * TAX_RATE;
    }

    public Double calculateShipping(Cart cart, Double subtotal) {
        // Free shipping for orders over $50
        if (subtotal >= 50.0) {
            return 0.0;
        }
        
        // Check for free shipping coupon
        if (cart.getCouponCode() != null) {
            Optional<Coupon> couponOpt = couponRepo.findByCode(cart.getCouponCode());
            if (couponOpt.isPresent() && couponOpt.get().isValid() && 
                couponOpt.get().getDiscountType() == Coupon.DiscountType.FREE_SHIPPING) {
                return 0.0;
            }
        }
        
        return SHIPPING_COST;
    }

    public Map<String, Object> validateCoupon(String couponCode, Double cartAmount, Long userId) {
        Map<String, Object> result = new HashMap<>();
        
        Optional<Coupon> couponOpt = couponRepo.findActiveCouponByCode(couponCode);
        
        if (!couponOpt.isPresent()) {
            result.put("valid", false);
            result.put("error", "Coupon not found or inactive");
            return result;
        }
        
        Coupon coupon = couponOpt.get();
        
        // Check if coupon is valid (date range)
        LocalDateTime now = LocalDateTime.now();
        if (!coupon.isValid()) {
            result.put("valid", false);
            result.put("error", "Coupon is expired or inactive");
            return result;
        }
        
        // Check minimum amount requirement
        if (coupon.getMinimumAmount() != null && cartAmount < coupon.getMinimumAmount()) {
            result.put("valid", false);
            result.put("error", "Minimum order amount of $" + coupon.getMinimumAmount() + " required");
            return result;
        }
        
        // Check usage limit
        if (coupon.getUsageLimit() != null && coupon.getUsedCount() >= coupon.getUsageLimit()) {
            result.put("valid", false);
            result.put("error", "Coupon usage limit reached");
            return result;
        }
        
        // Check user usage limit (if user is logged in)
        if (userId != null && coupon.getUsageLimitPerUser() != null) {
            // This would require tracking user coupon usage in a separate table
            // For now, we'll assume user hasn't used this coupon
        }
        
        // Calculate discount
        Double discount = coupon.calculateDiscount(cartAmount);
        
        result.put("valid", true);
        result.put("discount", discount);
        result.put("discountType", coupon.getDiscountType());
        result.put("coupon", coupon);
        
        return result;
    }

    public Map<String, Object> applyCouponToCart(Long cartId, String couponCode) {
        Map<String, Object> result = new HashMap<>();
        
        Optional<Cart> cartOpt = cartRepo.findById(cartId);
        if (!cartOpt.isPresent()) {
            result.put("error", "Cart not found");
            return result;
        }
        
        Cart cart = cartOpt.get();
        
        // Validate coupon
        Double cartAmount = calculateSubtotal(cart);
        Map<String, Object> couponValidation = validateCoupon(couponCode, cartAmount, cart.getUser() != null ? cart.getUser().getId() : null);
        
        if (!(Boolean) couponValidation.get("valid")) {
            result.put("error", couponValidation.get("error"));
            return result;
        }
        
        // Apply coupon to cart
        cart.setCouponCode(couponCode);
        cartRepo.save(cart);
        
        // Recalculate pricing
        Map<String, Object> pricing = calculateCartPricing(cartId);
        
        result.put("success", true);
        result.put("message", "Coupon applied successfully");
        result.put("pricing", pricing);
        result.put("coupon", couponValidation.get("coupon"));
        
        return result;
    }

    public Map<String, Object> removeCouponFromCart(Long cartId) {
        Map<String, Object> result = new HashMap<>();
        
        Optional<Cart> cartOpt = cartRepo.findById(cartId);
        if (!cartOpt.isPresent()) {
            result.put("error", "Cart not found");
            return result;
        }
        
        Cart cart = cartOpt.get();
        
        // Remove coupon from cart
        cart.setCouponCode(null);
        cartRepo.save(cart);
        
        // Recalculate pricing
        Map<String, Object> pricing = calculateCartPricing(cartId);
        
        result.put("success", true);
        result.put("message", "Coupon removed successfully");
        result.put("pricing", pricing);
        
        return result;
    }

    public Map<String, Object> updateCartItemPrice(Long cartId) {
        Map<String, String> result = new HashMap<>();
        
        Optional<Cart> cartOpt = cartRepo.findById(cartId);
        if (!cartOpt.isPresent()) {
            result.put("error", "Cart not found");
            return result;
        }
        
        Cart cart = cartOpt.get();
        
        if (cart.getItems() != null) {
            boolean priceUpdated = false;
            for (CartItem item : cart.getItems()) {
                ProductVariant variant = item.getProductVariant();
                if (variant != null) {
                    Double oldPrice = item.getUnitPrice();
                    Double newPrice = variant.getCurrentPrice();
                    
                    if (!oldPrice.equals(newPrice)) {
                        item.updatePrice();
                        cartItemRepo.save(item);
                        priceUpdated = true;
                    }
                }
            }
            
            if (priceUpdated) {
                cart.setUpdatedAt(LocalDateTime.now());
                cartRepo.save(cart);
                result.put("success", true);
                result.put("message", "Cart item prices updated");
            } else {
                result.put("message", "No price updates needed");
            }
        } else {
            result.put("message", "No items in cart");
        }
        
        return result;
    }

    public Map<String, Object> checkCartStock(Long cartId) {
        Map<String, Object> result = new HashMap<>();
        
        Optional<Cart> cartOpt = cartRepo.findById(cartId);
        if (!cartOpt.isPresent()) {
            result.put("error", "Cart not found");
            return result;
        }
        
        Cart cart = cartOpt.get();
        List<Map<String, Object>> stockIssues = new java.util.ArrayList<>();
        
        if (cart.getItems() != null) {
            for (CartItem item : cart.getItems()) {
                if (!item.isInStock()) {
                    Map<String, Object> issue = new HashMap<>();
                    issue.put("itemId", item.getId());
                    issue.put("productId", item.getProductVariant().getId());
                    issue.put("productName", item.getProductVariant().getProduct().getName());
                    issue.put("variant", item.getProductVariant().getSize() + " - " + item.getProductVariant().getColor());
                    issue.put("requestedQuantity", item.getQuantity());
                    issue.put("availableStock", item.getAvailableStock());
                    stockIssues.add(issue);
                }
            }
        }
        
        result.put("hasStockIssues", !stockIssues.isEmpty());
        result.put("stockIssues", stockIssues);
        result.put("cartId", cartId);
        result.put("totalItems", cart.getTotalItems());
        
        return result;
    }

    public Map<String, Object> getCartSummary(Long cartId) {
        Map<String, Object> summary = new HashMap<>();
        
        Optional<Cart> cartOpt = cartRepo.findById(cartId);
        if (!cartOpt.isPresent()) {
            summary.put("error", "Cart not found");
            return summary;
        }
        
        Cart cart = cartOpt.get();
        
        // Basic cart info
        summary.put("cartId", cartId);
        summary.put("userId", cart.getUser() != null ? cart.getUser().getId() : null);
        summary.put("sessionId", cart.getSessionId());
        summary.put("isGuestCart", cart.isGuestCart());
        summary.put("totalItems", cart.getTotalItems());
        summary.put("createdAt", cart.getCreatedAt());
        summary.put("updatedAt", cart.getUpdatedAt());
        summary.put("expiresAt", cart.getExpiresAt());
        
        // Pricing
        Map<String, Object> pricing = calculateCartPricing(cartId);
        summary.putAll(pricing);
        
        // Items summary
        if (cart.getItems() != null) {
            List<Map<String, Object>> itemsSummary = new java.util.ArrayList<>();
            for (CartItem item : cart.getItems()) {
                Map<String, Object> itemSummary = new HashMap<>();
                itemSummary.put("id", item.getId());
                itemSummary.put("productId", item.getProductVariant().getProduct().getId());
                itemSummary.put("productName", item.getProductVariant().getProduct().getName());
                itemSummary.put("variantId", item.getProductVariant().getId());
                itemSummary.put("variant", item.getProductVariant().getSize() + " - " + item.getProductVariant().getColor());
                itemSummary.put("quantity", item.getQuantity());
                itemSummary.put("unitPrice", item.getUnitPrice());
                itemSummary.put("totalPrice", item.getTotalPrice());
                itemSummary.put("hasDiscount", item.hasDiscount());
                itemSummary.put("discountAmount", item.getDiscountAmount());
                itemSummary.put("discountPercentage", item.getDiscountPercentage());
                itemSummary.put("inStock", item.isInStock());
                itemSummary.put("availableStock", item.getAvailableStock());
                itemSummary.put("addedAt", item.getAddedAt());
                itemSummary.put("updatedAt", item.getUpdatedAt());
                itemsSummary.add(itemSummary);
            }
            summary.put("items", itemsSummary);
        }
        
        return summary;
    }

    public void cleanupExpiredCarts() {
        LocalDateTime now = LocalDateTime.now();
        List<Cart> expiredCarts = cartRepo.findExpiredCarts(now);
        
        for (Cart cart : expiredCarts) {
            cart.setIsActive(false);
            cartRepo.save(cart);
        }
    }

    public void cleanupEmptyCarts() {
        List<Cart> emptyCarts = cartRepo.findAllActiveCarts().stream()
                .filter(cart -> cart.getItems() == null || cart.getItems().isEmpty())
                .toList();
        
        for (Cart cart : emptyCarts) {
            cart.setIsActive(false);
            cartRepo.save(cart);
        }
    }

    public Map<String, Object> mergeGuestCart(String sessionId, Long userId) {
        Map<String, Object> result = new HashMap<>();
        
        // Find guest cart
        Optional<Cart> guestCartOpt = cartRepo.findActiveCartBySessionId(sessionId);
        if (!guestCartOpt.isPresent()) {
            result.put("error", "Guest cart not found");
            return result;
        }
        
        Cart guestCart = guestCartOpt.get();
        
        // Find user cart
        Optional<Cart> userCartOpt = cartRepo.findActiveCartByUserId(userId);
        Cart userCart = userCartOpt.orElse(null);
        
        if (userCart == null) {
            // Convert guest cart to user cart
            guestCart.setUser(new User(userId));
            guestCart.setSessionId(null);
            cartRepo.save(guestCart);
            result.put("message", "Guest cart converted to user cart");
        } else {
            // Merge items from guest cart into user cart
            if (guestCart.getItems() != null && !guestCart.getItems().isEmpty()) {
                for (CartItem guestItem : guestCart.getItems()) {
                    userCart.addItem(guestItem);
                    guestItem.setCart(userCart);
                }
                cartItemRepo.saveAll(guestCart.getItems());
                cartRepo.save(userCart);
                result.put("message", "Guest cart merged with user cart");
            } else {
                result.put("message", "Guest cart was empty");
            }
            
            // Deactivate guest cart
            guestCart.setIsActive(false);
            cartRepo.save(guestCart);
        }
        
        result.put("userCartId", userCart.getId());
        return result;
    }
}
