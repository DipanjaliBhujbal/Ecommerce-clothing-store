package com.eiadss.store.rest;

import com.eiadss.store.entity.ProductVariant;
import com.eiadss.store.entity.Product;
import com.eiadss.store.dao.ProductVariantRepo;
import com.eiadss.store.dao.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/product-variants")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class ProductVariantController {

    @Autowired
    private ProductVariantRepo productVariantRepo;

    @Autowired
    private ProductRepo productRepo;

    @GetMapping("/product/{productId}")
    public ResponseEntity<?> getVariantsByProductId(@PathVariable Long productId) {
        try {
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            List<ProductVariant> variants = productVariantRepo.findByProductIdAndIsActive(productId, true);
            
            Map<String, Object> response = new HashMap<>();
            response.put("variants", variants);
            response.put("productId", productId);
            response.put("count", variants.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch variants: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getVariantById(@PathVariable Long id) {
        try {
            ProductVariant variant = productVariantRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Variant not found"));
            
            return ResponseEntity.ok(variant);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Variant not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @GetMapping("/product/{productId}/sizes")
    public ResponseEntity<?> getAvailableSizes(@PathVariable Long productId) {
        try {
            List<String> sizes = productVariantRepo.findDistinctSizesByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("sizes", sizes);
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch sizes: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/colors")
    public ResponseEntity<?> getAvailableColors(@PathVariable Long productId) {
        try {
            List<String> colors = productVariantRepo.findDistinctColorsByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("colors", colors);
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch colors: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/available")
    public ResponseEntity<?> getAvailableVariants(@PathVariable Long productId) {
        try {
            List<ProductVariant> variants = productVariantRepo.findAvailableVariantsByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("variants", variants);
            response.put("productId", productId);
            response.put("count", variants.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch available variants: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/price-range")
    public ResponseEntity<?> getPriceRange(@PathVariable Long productId) {
        try {
            Float minPrice = productVariantRepo.findMinPriceByProductId(productId);
            Float maxPrice = productVariantRepo.findMaxPriceByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("minPrice", minPrice);
            response.put("maxPrice", maxPrice);
            response.put("productId", productId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch price range: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/product/{productId}/stock-count")
    public ResponseEntity<?> getStockCount(@PathVariable Long productId) {
        try {
            Long count = productVariantRepo.countAvailableVariantsByProductId(productId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("availableVariantCount", count);
            response.put("productId", productId);
            response.put("hasStock", count > 0);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch stock count: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/find")
    public ResponseEntity<?> findVariant(
            @RequestParam Long productId,
            @RequestParam String size,
            @RequestParam String color) {
        
        try {
            Optional<ProductVariant> variant = productVariantRepo.findByProductIdAndSizeAndColorAndIsActive(
                productId, size, color, true);
            
            if (variant.isPresent()) {
                return ResponseEntity.ok(variant.get());
            } else {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Variant not found with specified size and color");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to find variant: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SELLER')")
    public ResponseEntity<?> createVariant(@RequestBody ProductVariant variant) {
        try {
            // Validate product exists
            Product product = productRepo.findById(variant.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            variant.setProduct(product);
            
            // Check if variant already exists
            Optional<ProductVariant> existingVariant = productVariantRepo.findByProductAndSizeAndColorAndIsActive(
                product, variant.getSize(), variant.getColor(), true);
            
            if (existingVariant.isPresent()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Variant with this size and color already exists");
                return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
            }
            
            ProductVariant savedVariant = productVariantRepo.save(variant);
            
            // Update product stock count
            product.updateStockCount();
            productRepo.save(product);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(savedVariant);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create variant: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SELLER')")
    public ResponseEntity<?> updateVariant(@PathVariable Long id, @RequestBody ProductVariant variantDetails) {
        try {
            ProductVariant variant = productVariantRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Variant not found"));
            
            variant.setSize(variantDetails.getSize());
            variant.setColor(variantDetails.getColor());
            variant.setSku(variantDetails.getSku());
            variant.setStock(variantDetails.getStock());
            variant.setPrice(variantDetails.getPrice());
            variant.setDiscountPrice(variantDetails.getDiscountPrice());
            variant.setImage(variantDetails.getImage());
            variant.setIsActive(variantDetails.getIsActive());
            
            ProductVariant updatedVariant = productVariantRepo.save(variant);
            
            // Update product stock count
            Product product = variant.getProduct();
            product.updateStockCount();
            productRepo.save(product);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Variant updated successfully");
            response.put("variant", updatedVariant);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update variant: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SELLER')")
    public ResponseEntity<?> deleteVariant(@PathVariable Long id) {
        try {
            ProductVariant variant = productVariantRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Variant not found"));
            
            Product product = variant.getProduct();
            
            // Soft delete by setting isActive to false
            variant.setIsActive(false);
            productVariantRepo.save(variant);
            
            // Update product stock count
            product.updateStockCount();
            productRepo.save(product);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Variant deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete variant: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}/stock")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SELLER')")
    public ResponseEntity<?> updateStock(@PathVariable Long id, @RequestBody Map<String, Integer> stockRequest) {
        try {
            Integer newStock = stockRequest.get("stock");
            if (newStock == null || newStock < 0) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Valid stock quantity is required");
                return ResponseEntity.badRequest().body(error);
            }
            
            ProductVariant variant = productVariantRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Variant not found"));
            
            variant.setStock(newStock);
            ProductVariant updatedVariant = productVariantRepo.save(variant);
            
            // Update product stock count
            Product product = variant.getProduct();
            product.updateStockCount();
            productRepo.save(product);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Stock updated successfully");
            response.put("variant", updatedVariant);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update stock: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}
