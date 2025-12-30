package com.eiadss.store.rest;

import com.eiadss.store.dao.ProductRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.dao.WishlistRepo;
import com.eiadss.store.entity.Product;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Wishlist;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class WishlistController {

    @Autowired
    private WishlistRepo wishlistRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ProductRepo productRepo;

    @GetMapping("")
    public ResponseEntity<?> getUserWishlist(Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Wishlist> wishlistItems = wishlistRepo.findByUserIdOrderByAddedAtDesc(user.getId());
            
            Map<String, Object> response = new HashMap<>();
            response.put("wishlistItems", wishlistItems);
            response.put("count", wishlistItems.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch wishlist: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/add/{productId}")
    public ResponseEntity<?> addToWishlist(@PathVariable Long productId, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            if (wishlistRepo.existsByUserAndProduct(user, product)) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Product already in wishlist");
                return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
            }
            
            Wishlist wishlistItem = new Wishlist(user, product);
            Wishlist savedItem = wishlistRepo.save(wishlistItem);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Product added to wishlist successfully");
            response.put("wishlistItem", savedItem);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to add to wishlist: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<?> removeFromWishlist(@PathVariable Long productId, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            Wishlist wishlistItem = wishlistRepo.findByUserAndProduct(user, product)
                    .orElseThrow(() -> new RuntimeException("Product not found in wishlist"));
            
            wishlistRepo.delete(wishlistItem);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Product removed from wishlist successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to remove from wishlist: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clearWishlist(Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Wishlist> wishlistItems = wishlistRepo.findByUser(user);
            wishlistRepo.deleteAll(wishlistItems);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Wishlist cleared successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to clear wishlist: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @GetMapping("/check/{productId}")
    public ResponseEntity<?> checkProductInWishlist(@PathVariable Long productId, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            boolean isInWishlist = wishlistRepo.existsByUserAndProduct(user, product);
            
            Map<String, Object> response = new HashMap<>();
            response.put("isInWishlist", isInWishlist);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to check wishlist: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/count")
    public ResponseEntity<?> getWishlistCount(Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Wishlist> wishlistItems = wishlistRepo.findByUser(user);
            
            Map<String, Object> response = new HashMap<>();
            response.put("count", wishlistItems.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to get wishlist count: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
