package com.eiadss.store.rest;

import com.eiadss.store.entity.Coupon;
import com.eiadss.store.dao.CouponRepo;
import com.eiadss.store.service.PricingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/coupons")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class CouponController {

    @Autowired
    private CouponRepo couponRepo;

    @Autowired
    private PricingService pricingService;

    @GetMapping("")
    public ResponseEntity<?> getAllCoupons(
            @RequestParam(defaultValue = "true") Boolean activeOnly,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        try {
            List<Coupon> coupons;
            
            if (activeOnly) {
                coupons = couponRepo.findValidCoupons(LocalDateTime.now());
            } else {
                coupons = couponRepo.findAll();
            }
            
            // Apply sorting
            switch (sortBy) {
                case "discountValue":
                    if (sortDir.equals("desc")) {
                        coupons.sort((a, b) -> b.getDiscountValue().compareTo(a.getDiscountValue()));
                    } else {
                        coupons.sort((a, b) -> a.getDiscountValue().compareTo(b.getDiscountValue()));
                    }
                    break;
                case "usedCount":
                    if (sortDir.equals("desc")) {
                        coupons.sort((a, b) -> b.getUsedCount().compareTo(a.getUsedCount()));
                    } else {
                        coupons.sort((a, b) -> a.getUsedCount().compareTo(b.getUsedCount()));
                    }
                    break;
                case "endDate":
                    if (sortDir.equals("desc")) {
                        coupons.sort((a, b) -> b.getEndDate().compareTo(a.getEndDate()));
                    } else {
                        coupons.sort((a, b) -> a.getEndDate().compareTo(b.getEndDate()));
                    }
                    break;
                default:
                    // Default sorting by createdAt
                    if (sortDir.equals("desc")) {
                        coupons.sort((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()));
                    } else {
                        coupons.sort((a, b) -> a.getCreatedAt().compareTo(b.getCreatedAt()));
                    }
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("coupons", coupons);
            response.put("count", coupons.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch coupons: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCouponById(@PathVariable Long id) {
        try {
            Coupon coupon = couponRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Coupon not found"));
            
            return ResponseEntity.ok(coupon);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Coupon not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @GetMapping("/code/{code}")
    public ResponseEntity<?> getCouponByCode(@PathVariable String code) {
        try {
            Optional<Coupon> couponOpt = couponRepo.findActiveCouponByCode(code.toUpperCase());
            
            if (couponOpt.isPresent()) {
                return ResponseEntity.ok(couponOpt.get());
            } else {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Coupon not found or inactive");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/valid")
    public ResponseEntity<?> getValidCoupons() {
        try {
            List<Coupon> coupons = couponRepo.findValidCoupons(LocalDateTime.now());
            
            Map<String, Object> response = new HashMap<>();
            response.put("coupons", coupons);
            response.put("count", coupons.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch valid coupons: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/available")
    public ResponseEntity<?> getAvailableCoupons() {
        try {
            List<Coupon> coupons = couponRepo.findAvailableCoupons(LocalDateTime.now());
            
            Map<String, Object> response = new HashMap<>();
            response.put("coupons", coupons);
            response.put("count", coupons.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch available coupons: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/validate")
    public ResponseEntity<?> validateCoupon(@RequestBody Map<String, Object> request) {
        try {
            String couponCode = request.get("couponCode").toString();
            Double cartAmount = request.containsKey("cartAmount") ? 
                Double.parseDouble(request.get("cartAmount").toString()) : 0.0;
            Long userId = request.containsKey("userId") ? 
                Long.parseLong(request.get("userId").toString()) : null;
            
            Map<String, Object> validation = pricingService.validateCoupon(couponCode, cartAmount, userId);
            
            return ResponseEntity.ok(validation);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to validate coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createCoupon(@RequestBody Coupon coupon) {
        try {
            // Validate coupon code uniqueness
            if (couponRepo.findByCode(coupon.getCode()).isPresent()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Coupon code already exists");
                return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
            }
            
            // Validate coupon data
            if (coupon.getDiscountValue() <= 0) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Discount value must be greater than 0");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            if (coupon.getDiscountType() == Coupon.DiscountType.PERCENTAGE && coupon.getDiscountValue() > 100) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Percentage discount cannot exceed 100%");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            if (coupon.getStartDate() != null && coupon.getEndDate() != null && 
                coupon.getStartDate().isAfter(coupon.getEndDate())) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Start date must be before end date");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Coupon savedCoupon = couponRepo.save(coupon);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Coupon created successfully");
            response.put("coupon", savedCoupon);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateCoupon(@PathVariable Long id, @RequestBody Coupon couponDetails) {
        try {
            Coupon coupon = couponRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Coupon not found"));
            
            // Update coupon fields
            coupon.setDescription(couponDetails.getDescription());
            coupon.setDiscountType(couponDetails.getDiscountType());
            coupon.setDiscountValue(couponDetails.getDiscountValue());
            coupon.setMinimumAmount(couponDetails.getMinimumAmount());
            coupon.setMaximumDiscount(couponDetails.getMaximumDiscount());
            coupon.setUsageLimit(couponDetails.getUsageLimit());
            coupon.setUsageLimitPerUser(couponDetails.getUsageLimitPerUser());
            coupon.setStartDate(couponDetails.getStartDate());
            coupon.setEndDate(couponDetails.getEndDate());
            coupon.setApplicableProducts(couponDetails.getApplicableProducts());
            coupon.setApplicableCategories(couponDetails.getApplicableCategories());
            coupon.setIsActive(couponDetails.getIsActive());
            
            // Validate updated data
            if (coupon.getDiscountValue() <= 0) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Discount value must be greater than 0");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            if (coupon.getDiscountType() == Coupon.DiscountType.PERCENTAGE && coupon.getDiscountValue() > 100) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Percentage discount cannot exceed 100%");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            if (coupon.getStartDate() != null && coupon.getEndDate() != null && 
                coupon.getStartDate().isAfter(coupon.getEndDate())) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Start date must be before end date");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Coupon updatedCoupon = couponRepo.save(coupon);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Coupon updated successfully");
            response.put("coupon", updatedCoupon);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteCoupon(@PathVariable Long id) {
        try {
            Coupon coupon = couponRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Coupon not found"));
            
            couponRepo.delete(coupon);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Coupon deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/activate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> activateCoupon(@PathVariable Long id) {
        try {
            Coupon coupon = couponRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Coupon not found"));
            
            coupon.setIsActive(true);
            Coupon updatedCoupon = couponRepo.save(coupon);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Coupon activated successfully");
            response.put("coupon", updatedCoupon);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to activate coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/deactivate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deactivateCoupon(@PathVariable Long id) {
        try {
            Coupon coupon = couponRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Coupon not found"));
            
            coupon.setIsActive(false);
            Coupon updatedCoupon = couponRepo.save(coupon);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Coupon deactivated successfully");
            response.put("coupon", updatedCoupon);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to deactivate coupon: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getCouponStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            
            stats.put("totalCoupons", couponRepo.count());
            stats.put("activeCoupons", couponRepo.countActiveCoupons());
            stats.put("validCoupons", couponRepo.countValidCoupons(LocalDateTime.now()));
            stats.put("availableCoupons", couponRepo.countAvailableCoupons());
            stats.put("totalUsedCount", couponRepo.getTotalUsedCount());
            stats.put("totalUsageLimit", couponRepo.getTotalUsageLimit());
            stats.put("averagePercentageDiscount", couponRepo.getAveragePercentageDiscount());
            stats.put("averageFlatDiscount", couponRepo.getAverageFlatDiscount());
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch coupon stats: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchCoupons(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "code") String searchType) {
        
        try {
            List<Coupon> coupons;
            
            switch (searchType.toLowerCase()) {
                case "description":
                    coupons = couponRepo.searchCouponsByDescription(keyword);
                    break;
                case "code":
                default:
                    coupons = couponRepo.searchCouponsByCode(keyword);
                    break;
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("coupons", coupons);
            response.put("keyword", keyword);
            response.put("searchType", searchType);
            response.put("count", coupons.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to search coupons: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/types")
    public ResponseEntity<?> getDiscountTypes() {
        try {
            List<Coupon.DiscountType> types = couponRepo.findAllDiscountTypes();
            
            Map<String, Object> response = new HashMap<>();
            response.put("discountTypes", types);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch discount types: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
