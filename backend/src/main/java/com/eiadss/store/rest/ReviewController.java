package com.eiadss.store.rest;

import com.eiadss.store.entity.Review;
import com.eiadss.store.entity.Product;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.ReviewRepo;
import com.eiadss.store.dao.ProductRepo;
import com.eiadss.store.dao.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class ReviewController {

    @Autowired
    private ReviewRepo reviewRepo;

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private UserRepo userRepo;

    @GetMapping("/product/{productId}")
    public ResponseEntity<?> getReviewsByProductId(
            @PathVariable Long productId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        try {
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            Pageable pageable = PageRequest.of(page, size);
            Page<Review> reviews = reviewRepo.findByProductIdAndIsApproved(productId, true, pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("reviews", reviews.getContent());
            response.put("currentPage", reviews.getNumber());
            response.put("totalItems", reviews.getTotalElements());
            response.put("totalPages", reviews.getTotalPages());
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch reviews: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/summary")
    public ResponseEntity<?> getReviewSummary(@PathVariable Long productId) {
        try {
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            Double averageRating = reviewRepo.findAverageRatingByProductId(productId);
            Long reviewCount = reviewRepo.countApprovedReviewsByProductId(productId);
            List<Object[]> ratingDistribution = reviewRepo.getRatingDistributionByProductId(productId);
            
            Map<String, Object> distribution = new HashMap<>();
            for (Object[] row : ratingDistribution) {
                Integer rating = (Integer) row[0];
                Long count = (Long) row[1];
                distribution.put(rating.toString(), count);
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("averageRating", averageRating != null ? averageRating : 0.0);
            response.put("reviewCount", reviewCount != null ? reviewCount : 0);
            response.put("ratingDistribution", distribution);
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch review summary: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/most-helpful")
    public ResponseEntity<?> getMostHelpfulReviews(@PathVariable Long productId, @RequestParam(defaultValue = "5") int limit) {
        try {
            List<Review> reviews = reviewRepo.findMostHelpfulReviewsByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("reviews", reviews.stream().limit(limit).toList());
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch helpful reviews: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/latest")
    public ResponseEntity<?> getLatestReviews(@PathVariable Long productId, @RequestParam(defaultValue = "5") int limit) {
        try {
            List<Review> reviews = reviewRepo.findLatestReviewsByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("reviews", reviews.stream().limit(limit).toList());
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch latest reviews: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('ADMIN') or #userId == authentication.principal.id")
    public ResponseEntity<?> getReviewsByUserId(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        try {
            User user = userRepo.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Pageable pageable = PageRequest.of(page, size);
            Page<Review> reviews = reviewRepo.findByUserId(userId, pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("reviews", reviews.getContent());
            response.put("currentPage", reviews.getNumber());
            response.put("totalItems", reviews.getTotalElements());
            response.put("totalPages", reviews.getTotalPages());
            response.put("userId", userId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch user reviews: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getReviewById(@PathVariable Long id) {
        try {
            Review review = reviewRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Review not found"));
            
            return ResponseEntity.ok(review);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Review not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @PostMapping("")
    public ResponseEntity<?> createReview(@RequestBody Review review, Authentication authentication) {
        try {
            String username = authentication.getName();
            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Product product = productRepo.findById(review.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            // Check if user already reviewed this product
            Optional<Review> existingReview = reviewRepo.findByProductAndUser(product, user);
            if (existingReview.isPresent()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "You have already reviewed this product");
                return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
            }
            
            // Validate rating
            if (!review.isValidRating()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Rating must be between 1 and 5");
                return ResponseEntity.badRequest().body(error);
            }
            
            review.setUser(user);
            review.setProduct(product);
            review.setIsVerified(true); // Auto-verify for now
            review.setIsApproved(true); // Auto-approve for now
            
            Review savedReview = reviewRepo.save(review);
            
            // Update product rating stats
            product.updateRatingStats();
            productRepo.save(product);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Review created successfully");
            response.put("review", savedReview);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create review: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    public ResponseEntity<?> updateReview(@PathVariable Long id, @RequestBody Review reviewDetails) {
        try {
            Review review = reviewRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Review not found"));
            
            // Check ownership or admin role
            if (!review.getUser().getUserName().equals(authentication.getName()) && 
                !authentication.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "You can only update your own reviews");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
            }
            
            review.setTitle(reviewDetails.getTitle());
            review.setComment(reviewDetails.getComment());
            review.setRating(reviewDetails.getRating());
            
            // Validate rating
            if (!review.isValidRating()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Rating must be between 1 and 5");
                return ResponseEntity.badRequest().body(error);
            }
            
            Review updatedReview = reviewRepo.save(review);
            
            // Update product rating stats
            Product product = review.getProduct();
            product.updateRatingStats();
            productRepo.save(product);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Review updated successfully");
            response.put("review", updatedReview);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update review: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    public ResponseEntity<?> deleteReview(@PathVariable Long id, Authentication authentication) {
        try {
            Review review = reviewRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Review not found"));
            
            // Check ownership or admin role
            if (!review.getUser().getUserName().equals(authentication.getName()) && 
                !authentication.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "You can only delete your own reviews");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
            }
            
            Product product = review.getProduct();
            
            reviewRepo.delete(review);
            
            // Update product rating stats
            product.updateRatingStats();
            productRepo.save(product);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Review deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete review: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}/helpful")
    public ResponseEntity<?> markAsHelpful(@PathVariable Long id) {
        try {
            Review review = reviewRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Review not found"));
            
            review.incrementHelpfulCount();
            Review updatedReview = reviewRepo.save(review);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Review marked as helpful");
            response.put("helpfulCount", updatedReview.getHelpfulCount());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to mark review as helpful: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getPendingReviews() {
        try {
            List<Review> reviews = reviewRepo.findPendingReviews();
            
            Map<String, Object> response = new HashMap<>();
            response.put("reviews", reviews);
            response.put("count", reviews.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch pending reviews: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PutMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approveReview(@PathVariable Long id) {
        try {
            Review review = reviewRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Review not found"));
            
            review.setIsApproved(true);
            Review updatedReview = reviewRepo.save(review);
            
            // Update product rating stats
            Product product = review.getProduct();
            product.updateRatingStats();
            productRepo.save(product);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Review approved successfully");
            response.put("review", updatedReview);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to approve review: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchReviews(
            @RequestParam Long productId,
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        try {
            List<Review> reviews = reviewRepo.searchReviewsByProductId(productId, keyword);
            
            Map<String, Object> response = new HashMap<>();
            response.put("reviews", reviews);
            response.put("productId", productId);
            response.put("keyword", keyword);
            response.put("count", reviews.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Search failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
