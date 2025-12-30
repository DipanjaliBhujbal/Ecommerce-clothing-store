package com.eiadss.store.rest;

import com.eiadss.store.entity.Cart;
import com.eiadss.store.entity.CartItem;
import com.eiadss.store.entity.ProductVariant;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.CartRepo;
import com.eiadss.store.dao.CartItemRepo;
import com.eiadss.store.dao.ProductVariantRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.service.PricingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class CartController {

    @Autowired
    private CartRepo cartRepo;

    @Autowired
    private CartItemRepo cartItemRepo;

    @Autowired
    private ProductVariantRepo productVariantRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PricingService pricingService;

    private Cart getOrCreateCart(Authentication authentication, String sessionId) {
        if (authentication != null && authentication.isAuthenticated()) {
            // User is logged in
            String username = authentication.getName();
            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Cart> existingCart = cartRepo.findActiveCartByUserId(user.getId());
            if (existingCart.isPresent()) {
                return existingCart.get();
            } else {
                Cart newCart = new Cart(user);
                return cartRepo.save(newCart);
            }
        } else {
            // Guest user
            if (sessionId == null) {
                sessionId = UUID.randomUUID().toString();
            }
            
            Optional<Cart> existingCart = cartRepo.findActiveCartBySessionId(sessionId);
            if (existingCart.isPresent()) {
                return existingCart.get();
            } else {
                Cart newCart = new Cart(sessionId);
                return cartRepo.save(newCart);
            }
        }
    }

    @GetMapping("")
    public ResponseEntity<?> getCart(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> response = pricingService.getCartSummary(cart.getId());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch cart: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/items")
    public ResponseEntity<?> getCartItems(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            List<CartItem> items = cartItemRepo.findByCartId(cart.getId());
            
            Map<String, Object> response = new HashMap<>();
            response.put("items", items);
            response.put("cartId", cart.getId());
            response.put("totalItems", cart.getTotalItems());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch cart items: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/items")
    public ResponseEntity<?> addToCart(
            @RequestBody Map<String, Object> request,
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Long productVariantId = Long.parseLong(request.get("productVariantId").toString());
            Integer quantity = Integer.parseInt(request.get("quantity").toString());
            
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            ProductVariant variant = productVariantRepo.findById(productVariantId)
                    .orElseThrow(() -> new RuntimeException("Product variant not found"));
            
            // Check stock availability
            if (variant.getStock() < quantity) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Insufficient stock. Only " + variant.getStock() + " items available");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            // Create cart item
            CartItem cartItem = new CartItem(cart, variant, quantity);
            
            // Check if item already exists in cart
            Optional<CartItem> existingItem = cartItemRepo.findByCartIdAndProductVariantId(cart.getId(), productVariantId);
            if (existingItem.isPresent()) {
                CartItem item = existingItem.get();
                int newQuantity = item.getQuantity() + quantity;
                
                // Check stock again
                if (variant.getStock() < newQuantity) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Insufficient stock. Only " + variant.getStock() + " items available");
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
                }
                
                item.setQuantity(newQuantity);
                cartItemRepo.save(item);
            } else {
                cartItemRepo.save(cartItem);
            }
            
            // Update cart
            cart.setUpdatedAt(java.time.LocalDateTime.now());
            cartRepo.save(cart);
            
            Map<String, Object> response = pricingService.getCartSummary(cart.getId());
            response.put("message", "Item added to cart successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to add item to cart: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<?> updateCartItem(
            @PathVariable Long itemId,
            @RequestBody Map<String, Object> request,
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Integer quantity = Integer.parseInt(request.get("quantity").toString());
            
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            CartItem cartItem = cartItemRepo.findById(itemId)
                    .orElseThrow(() -> new RuntimeException("Cart item not found"));
            
            // Verify item belongs to this cart
            if (!cartItem.getCart().getId().equals(cart.getId())) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Cart item does not belong to this cart");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
            }
            
            // Check stock availability
            if (cartItem.getProductVariant().getStock() < quantity) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Insufficient stock. Only " + cartItem.getProductVariant().getStock() + " items available");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            if (quantity <= 0) {
                // Remove item if quantity is 0 or less
                cartItemRepo.delete(cartItem);
            } else {
                cartItem.setQuantity(quantity);
                cartItemRepo.save(cartItem);
            }
            
            // Update cart
            cart.setUpdatedAt(java.time.LocalDateTime.now());
            cartRepo.save(cart);
            
            Map<String, Object> response = pricingService.getCartSummary(cart.getId());
            response.put("message", "Cart item updated successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update cart item: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<?> removeFromCart(
            @PathVariable Long itemId,
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            CartItem cartItem = cartItemRepo.findById(itemId)
                    .orElseThrow(() -> new RuntimeException("Cart item not found"));
            
            // Verify item belongs to this cart
            if (!cartItem.getCart().getId().equals(cart.getId())) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Cart item does not belong to this cart");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
            }
            
            cartItemRepo.delete(cartItem);
            
            // Update cart
            cart.setUpdatedAt(java.time.LocalDateTime.now());
            cartRepo.save(cart);
            
            Map<String, Object> response = pricingService.getCartSummary(cart.getId());
            response.put("message", "Item removed from cart successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to remove item from cart: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            cartItemRepo.deleteAll(cart.getItems());
            cart.clearCart();
            cartRepo.save(cart);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Cart cleared successfully");
            response.put("cartId", cart.getId());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to clear cart: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/pricing")
    public ResponseEntity<?> getCartPricing(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> pricing = pricingService.calculateCartPricing(cart.getId());
            
            return ResponseEntity.ok(pricing);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to calculate pricing: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/apply-coupon")
    public ResponseEntity<?> applyCoupon(
            @RequestBody Map<String, String> request,
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            String couponCode = request.get("couponCode");
            
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> result = pricingService.applyCouponToCart(cart.getId(), couponCode);
            
            if (result.containsKey("error")) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
            }
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to apply coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/remove-coupon")
    public ResponseEntity<?> removeCoupon(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> result = pricingService.removeCouponFromCart(cart.getId());
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to remove coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/stock-check")
    public ResponseEntity<?> checkCartStock(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> stockCheck = pricingService.checkCartStock(cart.getId());
            
            return ResponseEntity.ok(stockCheck);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to check cart stock: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/merge")
    public ResponseEntity<?> mergeGuestCart(
            @RequestBody Map<String, Object> request,
            Authentication authentication) {
        
        try {
            if (authentication == null || !authentication.isAuthenticated()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "User must be logged in to merge cart");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
            }
            
            String sessionId = request.get("sessionId").toString();
            String username = authentication.getName();
            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Map<String, Object> result = pricingService.mergeGuestCart(sessionId, user.getId());
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to merge cart: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/update-prices")
    public ResponseEntity<?> updateCartPrices(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> result = pricingService.updateCartItemPrice(cart.getId());
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update cart prices: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/summary")
    public ResponseEntity<?> getCartSummary(
            @RequestParam(required = false) String sessionId,
            Authentication authentication) {
        
        try {
            Cart cart = getOrCreateCart(authentication, sessionId);
            
            Map<String, Object> summary = pricingService.getCartSummary(cart.getId());
            
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to get cart summary: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
