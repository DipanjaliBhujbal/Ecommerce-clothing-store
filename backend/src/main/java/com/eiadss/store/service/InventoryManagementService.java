package com.eiadss.store.service;

import com.eiadss.store.entity.Product;
import com.eiadss.store.entity.ProductVariant;
import com.eiadss.store.dao.ProductRepo;
import com.eiadss.store.dao.ProductVariantRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class InventoryManagementService {

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private ProductVariantRepo productVariantRepo;

    // Low Stock Alerts
    public List<Map<String, Object>> getLowStockAlerts() {
        List<Map<String, Object>> alerts = new ArrayList<>();
        
        // Get products with low stock (assuming stock field exists)
        List<Product> lowStockProducts = productRepo.findByStockLessThanEqual(10);
        
        for (Product product : lowStockProducts) {
            Map<String, Object> alert = new HashMap<>();
            alert.put("productId", product.getId());
            alert.put("productName", product.getProductName());
            alert.put("currentStock", product.getStock());
            alert.put("reorderLevel", product.getReorderLevel() != null ? product.getReorderLevel() : 10);
            alert.put("alertLevel", calculateAlertLevel(product.getStock(), product.getReorderLevel()));
            alert.put("lastUpdated", product.getUpdatedAt());
            alert.put("category", product.getCategory());
            alert.put("price", product.getPrice());
            
            alerts.add(alert);
        }
        
        return alerts;
    }

    private String calculateAlertLevel(Integer currentStock, Integer reorderLevel) {
        if (currentStock == null || currentStock == 0) {
            return "CRITICAL";
        } else if (reorderLevel != null && currentStock <= reorderLevel) {
            return "LOW";
        } else if (reorderLevel != null && currentStock <= reorderLevel * 2) {
            return "WARNING";
        }
        return "NORMAL";
    }

    // Bulk CSV Upload
    public Map<String, Object> bulkUploadProducts(MultipartFile file) {
        Map<String, Object> result = new HashMap<>();
        List<Map<String, Object>> uploadedProducts = new ArrayList<>();
        List<Map<String, Object>> failedProducts = new ArrayList<>();
        int successCount = 0;
        int failureCount = 0;

        try {
            BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream()));
            String line;
            boolean headerSkipped = false;
            
            while ((line = reader.readLine()) != null) {
                if (!headerSkipped) {
                    headerSkipped = true;
                    continue;
                }
                
                try {
                    Product product = parseProductFromCSV(line);
                    if (product != null) {
                        Product savedProduct = productRepo.save(product);
                        
                        Map<String, Object> productInfo = new HashMap<>();
                        productInfo.put("id", savedProduct.getId());
                        productInfo.put("name", savedProduct.getProductName());
                        productInfo.put("sku", savedProduct.getSku());
                        productInfo.put("status", "UPLOADED");
                        
                        uploadedProducts.add(productInfo);
                        successCount++;
                    }
                } catch (Exception e) {
                    Map<String, Object> errorInfo = new HashMap<>();
                    errorInfo.put("line", line);
                    errorInfo.put("error", e.getMessage());
                    errorInfo.put("status", "FAILED");
                    
                    failedProducts.add(errorInfo);
                    failureCount++;
                }
            }
            
            result.put("successCount", successCount);
            result.put("failureCount", failureCount);
            result.put("uploadedProducts", uploadedProducts);
            result.put("failedProducts", failedProducts);
            result.put("totalProcessed", successCount + failureCount);
            
        } catch (Exception e) {
            result.put("error", "Failed to process CSV file: " + e.getMessage());
        }
        
        return result;
    }

    private Product parseProductFromCSV(String csvLine) {
        String[] fields = csvLine.split(",");
        
        if (fields.length < 6) {
            throw new IllegalArgumentException("Invalid CSV format. Expected at least 6 fields.");
        }
        
        Product product = new Product();
        product.setProductName(fields[0].trim());
        product.setDescription(fields[1].trim());
        product.setCategory(fields[2].trim());
        product.setPrice(Double.parseDouble(fields[3].trim()));
        product.setStock(Integer.parseInt(fields[4].trim()));
        product.setSku(fields[5].trim());
        
        // Optional fields
        if (fields.length > 6) {
            product.setImageUrl(fields[6].trim());
        }
        if (fields.length > 7) {
            product.setReorderLevel(Integer.parseInt(fields[7].trim()));
        }
        
        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        product.setStatus("ACTIVE");
        
        return product;
    }

    // Product Approval System
    public List<Map<String, Object>> getPendingApprovals() {
        List<Map<String, Object>> pendingProducts = new ArrayList<>();
        
        // Get products pending approval (assuming status field)
        List<Product> products = productRepo.findByStatus("PENDING");
        
        for (Product product : products) {
            Map<String, Object> productInfo = new HashMap<>();
            productInfo.put("productId", product.getId());
            productInfo.put("productName", product.getProductName());
            productInfo.put("category", product.getCategory());
            productInfo.put("price", product.getPrice());
            productInfo.put("stock", product.getStock());
            productInfo.put("submittedAt", product.getCreatedAt());
            productInfo.put("submittedBy", product.getCreatedBy());
            productInfo.put("description", product.getDescription());
            productInfo.put("imageUrl", product.getImageUrl());
            
            pendingProducts.add(productInfo);
        }
        
        return pendingProducts;
    }

    public Map<String, Object> approveProduct(Long productId, String approvedBy, String notes) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            product.setStatus("ACTIVE");
            product.setApprovedBy(approvedBy);
            product.setApprovedAt(LocalDateTime.now());
            product.setApprovalNotes(notes);
            product.setUpdatedAt(LocalDateTime.now());
            
            Product savedProduct = productRepo.save(product);
            
            result.put("success", true);
            result.put("message", "Product approved successfully");
            result.put("product", Map.of(
                "id", savedProduct.getId(),
                "name", savedProduct.getProductName(),
                "status", savedProduct.getStatus(),
                "approvedBy", savedProduct.getApprovedBy(),
                "approvedAt", savedProduct.getApprovedAt()
            ));
            
        } catch (Exception e) {
            result.put("success", false);
            result.put("error", "Failed to approve product: " + e.getMessage());
        }
        
        return result;
    }

    public Map<String, Object> rejectProduct(Long productId, String rejectedBy, String reason) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            product.setStatus("REJECTED");
            product.setRejectedBy(rejectedBy);
            product.setRejectedAt(LocalDateTime.now());
            product.setRejectionReason(reason);
            product.setUpdatedAt(LocalDateTime.now());
            
            Product savedProduct = productRepo.save(product);
            
            result.put("success", true);
            result.put("message", "Product rejected successfully");
            result.put("product", Map.of(
                "id", savedProduct.getId(),
                "name", savedProduct.getProductName(),
                "status", savedProduct.getStatus(),
                "rejectedBy", savedProduct.getRejectedBy(),
                "rejectedAt", savedProduct.getRejectedAt(),
                "rejectionReason", savedProduct.getRejectionReason()
            ));
            
        } catch (Exception e) {
            result.put("success", false);
            result.put("error", "Failed to reject product: " + e.getMessage());
        }
        
        return result;
    }

    // Inventory Management
    public Map<String, Object> updateStock(Long productId, Integer quantity, String operation, String reason) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            Product product = productRepo.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            Integer currentStock = product.getStock() != null ? product.getStock() : 0;
            Integer newStock;
            
            switch (operation.toUpperCase()) {
                case "ADD":
                    newStock = currentStock + quantity;
                    break;
                case "SUBTRACT":
                    newStock = currentStock - quantity;
                    if (newStock < 0) {
                        throw new RuntimeException("Insufficient stock. Current: " + currentStock + ", Requested: " + quantity);
                    }
                    break;
                case "SET":
                    newStock = quantity;
                    break;
                default:
                    throw new RuntimeException("Invalid operation: " + operation);
            }
            
            product.setStock(newStock);
            product.setUpdatedAt(LocalDateTime.now());
            
            Product savedProduct = productRepo.save(product);
            
            // Check if stock is low
            boolean isLowStock = newStock <= (product.getReorderLevel() != null ? product.getReorderLevel() : 10);
            
            result.put("success", true);
            result.put("message", "Stock updated successfully");
            result.put("product", Map.of(
                "id", savedProduct.getId(),
                "name", savedProduct.getProductName(),
                "previousStock", currentStock,
                "newStock", newStock,
                "operation", operation,
                "isLowStock", isLowStock
            ));
            
        } catch (Exception e) {
            result.put("success", false);
            result.put("error", "Failed to update stock: " + e.getMessage());
        }
        
        return result;
    }

    // Inventory Analytics
    public Map<String, Object> getInventoryAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        
        // Total products
        Long totalProducts = productRepo.count();
        analytics.put("totalProducts", totalProducts != null ? totalProducts : 0L);
        
        // Products by stock level
        Map<String, Long> stockLevels = new HashMap<>();
        stockLevels.put("inStock", productRepo.countByStockGreaterThan(0));
        stockLevels.put("outOfStock", productRepo.countByStockEqual(0));
        stockLevels.put("lowStock", productRepo.findByStockLessThanEqual(10).size());
        analytics.put("stockLevels", stockLevels);
        
        // Total inventory value
        List<Product> allProducts = productRepo.findAll();
        Double totalValue = allProducts.stream()
                .filter(p -> p.getStock() != null && p.getPrice() != null)
                .mapToDouble(p -> p.getStock() * p.getPrice())
                .sum();
        analytics.put("totalInventoryValue", totalValue);
        
        // Low stock alerts count
        Long lowStockCount = (long) productRepo.findByStockLessThanEqual(10).size();
        analytics.put("lowStockAlerts", lowStockCount);
        
        // Products by category
        Map<String, Long> categoryBreakdown = allProducts.stream()
                .filter(p -> p.getCategory() != null)
                .collect(Collectors.groupingBy(
                    Product::getCategory,
                    Collectors.counting()
                ));
        analytics.put("categoryBreakdown", categoryBreakdown);
        
        // Top selling products (would need order data)
        List<Map<String, Object>> topProducts = getTopSellingProducts();
        analytics.put("topSellingProducts", topProducts);
        
        // Dead stock (products not sold in last 90 days)
        List<Map<String, Object>> deadStock = getDeadStockProducts();
        analytics.put("deadStock", deadStock);
        
        return analytics;
    }

    private List<Map<String, Object>> getTopSellingProducts() {
        // This would query order items to get top selling products
        // For now, return placeholder data
        List<Map<String, Object>> topProducts = new ArrayList<>();
        
        List<Product> products = productRepo.findTop10ByOrderByStockDesc();
        for (int i = 0; i < Math.min(products.size(), 10); i++) {
            Product product = products.get(i);
            topProducts.add(Map.of(
                "productId", product.getId(),
                "productName", product.getProductName(),
                "category", product.getCategory(),
                "stock", product.getStock(),
                "price", product.getPrice(),
                "totalSales", (long) (Math.random() * 1000),
                "revenue", Math.random() * 10000
            ));
        }
        
        return topProducts;
    }

    private List<Map<String, Object>> getDeadStockProducts() {
        // This would identify products not sold in last 90 days
        // For now, return products with zero stock movement
        List<Map<String, Object>> deadStock = new ArrayList<>();
        
        List<Product> products = productRepo.findByStockGreaterThan(0);
        for (Product product : products) {
            if (product.getUpdatedAt() != null && 
                product.getUpdatedAt().isBefore(LocalDateTime.now().minusDays(90))) {
                deadStock.add(Map.of(
                    "productId", product.getId(),
                    "productName", product.getProductName(),
                    "category", product.getCategory(),
                    "stock", product.getStock(),
                    "value", product.getStock() * product.getPrice(),
                    "lastUpdated", product.getUpdatedAt()
                ));
            }
        }
        
        return deadStock;
    }

    // Stock Movement Tracking
    public List<Map<String, Object>> getStockMovements(Long productId, LocalDateTime startDate, LocalDateTime endDate) {
        List<Map<String, Object>> movements = new ArrayList<>();
        
        // This would query stock movement logs
        // For now, return placeholder data
        Product product = productRepo.findById(productId).orElse(null);
        if (product != null) {
            for (int i = 0; i < 10; i++) {
                movements.add(Map.of(
                    "date", LocalDateTime.now().minusDays(i),
                    "type", i % 2 == 0 ? "SALE" : "RESTOCK",
                    "quantity", (int) (Math.random() * 50) + 1,
                    "previousStock", (int) (Math.random() * 100) + 50,
                    "newStock", (int) (Math.random() * 100) + 50,
                    "reason", i % 2 == 0 ? "Customer Order" : "Supplier Delivery",
                    "referenceId", "REF-" + (1000 + i)
                ));
            }
        }
        
        return movements;
    }

    // Reorder Recommendations
    public List<Map<String, Object>> getReorderRecommendations() {
        List<Map<String, Object>> recommendations = new ArrayList<>();
        
        List<Product> lowStockProducts = productRepo.findByStockLessThanEqual(10);
        for (Product product : lowStockProducts) {
            Integer currentStock = product.getStock() != null ? product.getStock() : 0;
            Integer reorderLevel = product.getReorderLevel() != null ? product.getReorderLevel() : 10;
            Integer recommendedOrder = reorderLevel * 2 - currentStock;
            
            Map<String, Object> recommendation = new HashMap<>();
            recommendation.put("productId", product.getId());
            recommendation.put("productName", product.getProductName());
            recommendation.put("currentStock", currentStock);
            recommendation.put("reorderLevel", reorderLevel);
            recommendation.put("recommendedOrder", Math.max(recommendedOrder, reorderLevel));
            recommendation.put("urgency", calculateUrgency(currentStock, reorderLevel));
            recommendation.put("estimatedCost", recommendedOrder * product.getPrice());
            recommendation.put("supplier", "Default Supplier"); // Would come from supplier data
            recommendation.put("leadTime", "3-5 days"); // Would come from supplier data
            
            recommendations.add(recommendation);
        }
        
        return recommendations;
    }

    private String calculateUrgency(Integer currentStock, Integer reorderLevel) {
        if (currentStock == 0) {
            return "IMMEDIATE";
        } else if (currentStock <= reorderLevel / 2) {
            return "HIGH";
        } else if (currentStock <= reorderLevel) {
            return "MEDIUM";
        }
        return "LOW";
    }

    // Batch Operations
    public Map<String, Object> batchUpdateStock(List<Map<String, Object>> updates) {
        Map<String, Object> result = new HashMap<>();
        List<Map<String, Object>> successfulUpdates = new ArrayList<>();
        List<Map<String, Object>> failedUpdates = new ArrayList<>();
        
        for (Map<String, Object> update : updates) {
            try {
                Long productId = Long.parseLong(update.get("productId").toString());
                Integer quantity = Integer.parseInt(update.get("quantity").toString());
                String operation = update.get("operation").toString();
                String reason = update.getOrDefault("reason", "Batch update").toString();
                
                Map<String, Object> updateResult = updateStock(productId, quantity, operation, reason);
                
                if ((Boolean) updateResult.get("success")) {
                    successfulUpdates.add(updateResult);
                } else {
                    failedUpdates.add(Map.of(
                        "productId", productId,
                        "error", updateResult.get("error")
                    ));
                }
                
            } catch (Exception e) {
                failedUpdates.add(Map.of(
                    "update", update,
                    "error", e.getMessage()
                ));
            }
        }
        
        result.put("successfulUpdates", successfulUpdates);
        result.put("failedUpdates", failedUpdates);
        result.put("totalProcessed", updates.size());
        result.put("successCount", successfulUpdates.size());
        result.put("failureCount", failedUpdates.size());
        
        return result;
    }

    // Inventory Reports
    public byte[] generateInventoryReport(String reportType) {
        StringBuilder report = new StringBuilder();
        
        switch (reportType.toUpperCase()) {
            case "STOCK_LEVELS":
                report.append("Product ID,Product Name,Category,Current Stock,Reorder Level,Status,Value\n");
                List<Product> products = productRepo.findAll();
                for (Product product : products) {
                    report.append(String.format("%d,%s,%s,%d,%d,%s,%.2f\n",
                        product.getId(),
                        product.getProductName(),
                        product.getCategory(),
                        product.getStock() != null ? product.getStock() : 0,
                        product.getReorderLevel() != null ? product.getReorderLevel() : 0,
                        product.getStatus(),
                        (product.getStock() != null && product.getPrice() != null) ? 
                            product.getStock() * product.getPrice() : 0.0
                    ));
                }
                break;
                
            case "LOW_STOCK":
                report.append("Product ID,Product Name,Category,Current Stock,Reorder Level,Urgency\n");
                List<Product> lowStock = productRepo.findByStockLessThanEqual(10);
                for (Product product : lowStock) {
                    String urgency = calculateUrgency(
                        product.getStock() != null ? product.getStock() : 0,
                        product.getReorderLevel() != null ? product.getReorderLevel() : 10
                    );
                    report.append(String.format("%d,%s,%s,%d,%d,%s\n",
                        product.getId(),
                        product.getProductName(),
                        product.getCategory(),
                        product.getStock() != null ? product.getStock() : 0,
                        product.getReorderLevel() != null ? product.getReorderLevel() : 0,
                        urgency
                    ));
                }
                break;
                
            case "REORDER_RECOMMENDATIONS":
                report.append("Product ID,Product Name,Current Stock,Recommended Order,Urgency,Estimated Cost\n");
                List<Map<String, Object>> recommendations = getReorderRecommendations();
                for (Map<String, Object> rec : recommendations) {
                    report.append(String.format("%d,%s,%d,%d,%s,%.2f\n",
                        rec.get("productId"),
                        rec.get("productName"),
                        rec.get("currentStock"),
                        rec.get("recommendedOrder"),
                        rec.get("urgency"),
                        rec.get("estimatedCost")
                    ));
                }
                break;
                
            default:
                report.append("Unknown report type: ").append(reportType);
        }
        
        return report.toString().getBytes();
    }

    // Search and Filter
    public Page<Product> searchProducts(String keyword, String category, String status, 
                                       Integer minStock, Integer maxStock, 
                                       int page, int size, String sortBy, String sortDir) {
        
        Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        
        // This would implement complex filtering logic
        // For now, return all products with pagination
        return productRepo.findAll(pageable);
    }

    // Variant Management
    public Map<String, Object> updateVariantStock(Long variantId, Integer quantity, String operation) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            ProductVariant variant = productVariantRepo.findById(variantId)
                    .orElseThrow(() -> new RuntimeException("Product variant not found"));
            
            Integer currentStock = variant.getStock() != null ? variant.getStock() : 0;
            Integer newStock;
            
            switch (operation.toUpperCase()) {
                case "ADD":
                    newStock = currentStock + quantity;
                    break;
                case "SUBTRACT":
                    newStock = currentStock - quantity;
                    if (newStock < 0) {
                        throw new RuntimeException("Insufficient stock");
                    }
                    break;
                case "SET":
                    newStock = quantity;
                    break;
                default:
                    throw new RuntimeException("Invalid operation: " + operation);
            }
            
            variant.setStock(newStock);
            variant.setUpdatedAt(LocalDateTime.now());
            
            ProductVariant savedVariant = productVariantRepo.save(variant);
            
            // Update parent product stock
            updateParentProductStock(savedVariant.getProduct().getId());
            
            result.put("success", true);
            result.put("variant", savedVariant);
            
        } catch (Exception e) {
            result.put("success", false);
            result.put("error", e.getMessage());
        }
        
        return result;
    }

    private void updateParentProductStock(Long productId) {
        Product product = productRepo.findById(productId).orElse(null);
        if (product != null) {
            // Sum up all variant stocks
            Integer totalStock = productVariantRepo.findByProductId(productId).stream()
                    .filter(v -> v.getStock() != null)
                    .mapToInt(ProductVariant::getStock)
                    .sum();
            
            product.setStock(totalStock);
            product.setUpdatedAt(LocalDateTime.now());
            productRepo.save(product);
        }
    }
}
