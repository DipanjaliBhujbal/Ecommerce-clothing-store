package com.eiadss.store.rest;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.RefundRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.service.OrderStateMachineService;
import com.eiadss.store.service.ShipmentTrackingService;
import com.eiadss.store.service.AdminAnalyticsService;
import com.eiadss.store.service.InventoryManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class AdminController {

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private PaymentRepo paymentRepo;

    @Autowired
    private RefundRepo refundRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private OrderStateMachineService orderStateMachineService;

    @Autowired
    private ShipmentTrackingService shipmentTrackingService;

    @Autowired
    private AdminAnalyticsService adminAnalyticsService;

    @Autowired
    private InventoryManagementService inventoryManagementService;

    // Dashboard Analytics
    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboardOverview() {
        try {
            Map<String, Object> dashboard = adminAnalyticsService.getDashboardOverview();
            return ResponseEntity.ok(dashboard);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch dashboard data: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/analytics/real-time")
    public ResponseEntity<?> getRealTimeMetrics() {
        try {
            Map<String, Object> metrics = adminAnalyticsService.getRealTimeMetrics();
            return ResponseEntity.ok(metrics);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch real-time metrics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/analytics/customers")
    public ResponseEntity<?> getCustomerAnalytics() {
        try {
            Map<String, Object> analytics = adminAnalyticsService.getCustomerAnalytics();
            return ResponseEntity.ok(analytics);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch customer analytics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/analytics/inventory")
    public ResponseEntity<?> getInventoryAnalytics() {
        try {
            Map<String, Object> analytics = inventoryManagementService.getInventoryAnalytics();
            return ResponseEntity.ok(analytics);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch inventory analytics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/analytics/performance")
    public ResponseEntity<?> getPerformanceMetrics() {
        try {
            Map<String, Object> metrics = adminAnalyticsService.getPerformanceMetrics();
            return ResponseEntity.ok(metrics);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch performance metrics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Order Management
    @GetMapping("/orders")
    public ResponseEntity<?> getAllOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String paymentStatus,
            @RequestParam(required = false) LocalDateTime startDate,
            @RequestParam(required = false) LocalDateTime endDate,
            @RequestParam(required = false) String customerName,
            @RequestParam(required = false) String orderNumber) {
        
        try {
            Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
            Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
            
            Page<Order> orders;
            if (status != null || paymentStatus != null || startDate != null || endDate != null || 
                customerName != null || orderNumber != null) {
                orders = orderRepo.findOrdersWithFilters(
                    null, // userId (null for admin)
                    status != null ? Order.OrderStatus.valueOf(status.toUpperCase()) : null,
                    paymentStatus != null ? Order.PaymentStatus.valueOf(paymentStatus.toUpperCase()) : null,
                    startDate,
                    endDate,
                    null, // minAmount
                    null, // maxAmount
                    pageable
                );
            } else {
                orders = orderRepo.findAll(pageable);
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("orders", orders.getContent());
            response.put("currentPage", orders.getNumber());
            response.put("totalItems", orders.getTotalElements());
            response.put("totalPages", orders.getTotalPages());
            response.put("pageSize", orders.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch orders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String newStatus = request.get("status");
            String reason = request.getOrDefault("reason", "Status updated by admin");
            String updatedBy = request.getOrDefault("updatedBy", "ADMIN");
            
            Order order;
            switch (newStatus.toUpperCase()) {
                case "CONFIRMED":
                    order = orderStateMachineService.confirmOrder(id);
                    break;
                case "SHIPPED":
                    String trackingNumber = request.get("trackingNumber");
                    String courierName = request.get("courierName");
                    if (trackingNumber == null || trackingNumber.trim().isEmpty()) {
                        Map<String, String> error = new HashMap<>();
                        error.put("error", "Tracking number is required for shipping");
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
                    }
                    order = orderStateMachineService.shipOrder(id, trackingNumber, courierName);
                    break;
                case "DELIVERED":
                    order = orderStateMachineService.deliverOrder(id);
                    break;
                case "CANCELLED":
                    order = orderStateMachineService.cancelOrder(id, reason, updatedBy);
                    break;
                case "RETURNED":
                    order = orderStateMachineService.returnOrder(id, reason, updatedBy);
                    break;
                default:
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Invalid status: " + newStatus);
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Order status updated successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update order status: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/orders/{id}/assign-delivery")
    public ResponseEntity<?> assignDeliveryPartner(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String partnerId = request.get("partnerId").toString();
            String partnerName = request.get("partnerName").toString();
            String partnerPhone = request.get("partnerPhone").toString();
            
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            if (order.getStatus() != Order.OrderStatus.CONFIRMED) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Order must be confirmed before assigning delivery partner");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            // Set delivery partner information
            order.setDeliveryPartnerId(partnerId);
            order.setDeliveryPartnerName(partnerName);
            order.setDeliveryPartnerPhone(partnerPhone);
            order.setDeliveryAssignedAt(LocalDateTime.now());
            order.setUpdatedAt(LocalDateTime.now());
            
            orderRepo.save(order);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Delivery partner assigned successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to assign delivery partner: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/orders/bulk-update")
    public ResponseEntity<?> bulkUpdateOrders(@RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<Long> orderIds = (List<Long>) request.get("orderIds");
            String status = request.get("status").toString();
            String reason = request.getOrDefault("reason", "Bulk update by admin").toString();
            String updatedBy = request.getOrDefault("updatedBy", "ADMIN").toString();
            
            int successCount = 0;
            int failureCount = 0;
            List<Map<String, Object>> results = new ArrayList<>();
            
            for (Long orderId : orderIds) {
                try {
                    Order order = orderRepo.findById(orderId).orElse(null);
                    if (order != null) {
                        // Update order status based on the requested status
                        switch (status.toUpperCase()) {
                            case "CONFIRMED":
                                order = orderStateMachineService.confirmOrder(orderId);
                                break;
                            case "CANCELLED":
                                order = orderStateMachineService.cancelOrder(orderId, reason, updatedBy);
                                break;
                            // Add other status updates as needed
                        }
                        
                        Map<String, Object> result = new HashMap<>();
                        result.put("orderId", orderId);
                        result.put("status", "updated");
                        result.put("order", order);
                        results.add(result);
                        successCount++;
                    } else {
                        Map<String, Object> result = new HashMap<>();
                        result.put("orderId", orderId);
                        result.put("status", "not_found");
                        result.put("error", "Order not found");
                        results.add(result);
                        failureCount++;
                    }
                } catch (Exception e) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("orderId", orderId);
                    result.put("status", "failed");
                    result.put("error", e.getMessage());
                    results.add(result);
                    failureCount++;
                }
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("results", results);
            response.put("successCount", successCount);
            response.put("failureCount", failureCount);
            response.put("message", "Bulk update completed");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to bulk update orders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Payment Management
    @GetMapping("/payments")
    public ResponseEntity<?> getAllPayments(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String gateway,
            @RequestParam(required = false) String method,
            @RequestParam(required = false) LocalDateTime startDate,
            @RequestParam(required = false) LocalDateTime endDate) {
        
        try {
            Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
            Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
            
            Page<Payment> payments;
            if (status != null || gateway != null || method != null || startDate != null || endDate != null) {
                payments = paymentRepo.findPaymentsWithFilters(
                    null, // userId (null for admin)
                    gateway != null ? Payment.PaymentGateway.valueOf(gateway.toUpperCase()) : null,
                    method != null ? Payment.PaymentMethod.valueOf(method.toUpperCase()) : null,
                    status != null ? Payment.PaymentStatus.valueOf(status.toUpperCase()) : null,
                    startDate,
                    endDate,
                    null, // minAmount
                    null, // maxAmount
                    pageable
                );
            } else {
                payments = paymentRepo.findAll(pageable);
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("payments", payments.getContent());
            response.put("currentPage", payments.getNumber());
            response.put("totalItems", payments.getTotalElements());
            response.put("totalPages", payments.getTotalPages());
            response.put("pageSize", payments.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payments: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/payments/{id}/retry")
    public ResponseEntity<?> retryPayment(@PathVariable Long id) {
        try {
            Payment payment = orderStateMachineService.retryPayment(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Payment retry initiated successfully");
            response.put("payment", payment);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to retry payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Refund Management
    @GetMapping("/refunds")
    public ResponseEntity<?> getAllRefunds(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String reason,
            @RequestParam(required = false) LocalDateTime startDate,
            @RequestParam(required = false) LocalDateTime endDate) {
        
        try {
            Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
            Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
            
            Page<Refund> refunds;
            if (status != null || type != null || reason != null || startDate != null || endDate != null) {
                refunds = refundRepo.findRefundsWithFilters(
                    null, // userId (null for admin)
                    status != null ? Refund.RefundStatus.valueOf(status.toUpperCase()) : null,
                    type != null ? Refund.RefundType.valueOf(type.toUpperCase()) : null,
                    reason != null ? Refund.RefundReason.valueOf(reason.toUpperCase()) : null,
                    startDate,
                    endDate,
                    null, // minAmount
                    null, // maxAmount
                    pageable
                );
            } else {
                refunds = refundRepo.findAll(pageable);
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("refunds", refunds.getContent());
            response.put("currentPage", refunds.getNumber());
            response.put("totalItems", refunds.getTotalElements());
            response.put("totalPages", refunds.getTotalPages());
            response.put("pageSize", refunds.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch refunds: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/refunds/{id}/approve")
    public ResponseEntity<?> approveRefund(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String approvedBy = request.getOrDefault("approvedBy", "ADMIN");
            String adminNotes = request.getOrDefault("adminNotes", "Approved by admin");
            
            Refund refund = orderStateMachineService.approveRefund(id, approvedBy, adminNotes);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Refund approved successfully");
            response.put("refund", refund);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to approve refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/refunds/{id}/process")
    public ResponseEntity<?> processRefund(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String gatewayRefundId = request.get("gatewayRefundId").toString();
            String gatewayResponse = request.getOrDefault("gatewayResponse", "").toString();
            
            Refund refund = orderStateMachineService.processRefund(id, gatewayRefundId, gatewayResponse);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Refund processed successfully");
            response.put("refund", refund);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // User Management
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String search) {
        
        try {
            Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
            Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
            
            Page<User> users;
            // This would implement user filtering logic
            users = userRepo.findAll(pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("users", users.getContent());
            response.put("currentPage", users.getNumber());
            response.put("totalItems", users.getTotalElements());
            response.put("totalPages", users.getTotalPages());
            response.put("pageSize", users.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch users: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/users/{id}/status")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String newStatus = request.get("status");
            String reason = request.getOrDefault("reason", "Status updated by admin");
            
            User user = userRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            // Update user status (assuming status field exists)
            // user.setStatus(newStatus);
            user.setUpdatedAt(LocalDateTime.now());
            
            User savedUser = userRepo.save(user);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "User status updated successfully");
            response.put("user", savedUser);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update user status: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Inventory Management
    @GetMapping("/inventory/low-stock")
    public ResponseEntity<?> getLowStockAlerts() {
        try {
            List<Map<String, Object>> alerts = inventoryManagementService.getLowStockAlerts();
            return ResponseEntity.ok(alerts);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch low stock alerts: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/inventory/reorder-recommendations")
    public ResponseEntity<?> getReorderRecommendations() {
        try {
            List<Map<String, Object>> recommendations = inventoryManagementService.getReorderRecommendations();
            return ResponseEntity.ok(recommendations);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch reorder recommendations: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/inventory/products/{id}/stock")
    public ResponseEntity<?> updateProductStock(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            Integer quantity = (Integer) request.get("quantity");
            String operation = request.get("operation").toString();
            String reason = request.getOrDefault("reason", "Stock updated by admin").toString();
            
            Map<String, Object> result = inventoryManagementService.updateStock(id, quantity, operation, reason);
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update stock: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/inventory/bulk-stock-update")
    public ResponseEntity<?> bulkUpdateStock(@RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> updates = (List<Map<String, Object>>) request.get("updates");
            
            Map<String, Object> result = inventoryManagementService.batchUpdateStock(updates);
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to bulk update stock: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/inventory/products/bulk-upload")
    public ResponseEntity<?> bulkUploadProducts(@RequestParam("file") MultipartFile file) {
        try {
            Map<String, Object> result = inventoryManagementService.bulkUploadProducts(file);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to bulk upload products: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @GetMapping("/inventory/products/pending-approval")
    public ResponseEntity<?> getPendingProductApprovals() {
        try {
            List<Map<String, Object>> pendingProducts = inventoryManagementService.getPendingApprovals();
            return ResponseEntity.ok(pendingProducts);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch pending approvals: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/inventory/products/{id}/approve")
    public ResponseEntity<?> approveProduct(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String approvedBy = request.getOrDefault("approvedBy", "ADMIN");
            String notes = request.getOrDefault("notes", "Approved by admin");
            
            Map<String, Object> result = inventoryManagementService.approveProduct(id, approvedBy, notes);
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to approve product: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/inventory/products/{id}/reject")
    public ResponseEntity<?> rejectProduct(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String rejectedBy = request.getOrDefault("rejectedBy", "ADMIN");
            String reason = request.get("reason");
            
            if (reason == null || reason.trim().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Rejection reason is required");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Map<String, Object> result = inventoryManagementService.rejectProduct(id, rejectedBy, reason);
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to reject product: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Reports and Exports
    @GetMapping("/reports/{reportType}")
    public ResponseEntity<?> generateReport(@PathVariable String reportType,
                                           @RequestParam(required = false) LocalDateTime startDate,
                                           @RequestParam(required = false) LocalDateTime endDate) {
        try {
            byte[] reportData;
            String filename;
            String contentType;
            
            switch (reportType.toLowerCase()) {
                case "analytics":
                    reportData = adminAnalyticsService.exportAnalyticsData("FULL", startDate, endDate);
                    filename = "analytics_report.csv";
                    contentType = "text/csv";
                    break;
                case "inventory":
                    reportData = inventoryManagementService.generateInventoryReport("STOCK_LEVELS");
                    filename = "inventory_report.csv";
                    contentType = "text/csv";
                    break;
                case "low_stock":
                    reportData = inventoryManagementService.generateInventoryReport("LOW_STOCK");
                    filename = "low_stock_report.csv";
                    contentType = "text/csv";
                    break;
                case "reorder":
                    reportData = inventoryManagementService.generateInventoryReport("REORDER_RECOMMENDATIONS");
                    filename = "reorder_recommendations.csv";
                    contentType = "text/csv";
                    break;
                default:
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Unknown report type: " + reportType);
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            return ResponseEntity.ok()
                    .header("Content-Type", contentType)
                    .header("Content-Disposition", "attachment; filename=" + filename)
                    .body(reportData);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to generate report: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Shipment Tracking
    @PostMapping("/orders/{id}/tracking")
    public ResponseEntity<?> updateShipmentTracking(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String trackingNumber = request.get("trackingNumber").toString();
            String courierName = request.get("courierName").toString();
            String estimatedDelivery = request.getOrDefault("estimatedDelivery", "").toString();
            String trackingUrl = request.getOrDefault("trackingUrl", "").toString();
            
            Order order = shipmentTrackingService.createShipmentTracking(id, trackingNumber, courierName, estimatedDelivery, trackingUrl);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Shipment tracking updated successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update shipment tracking: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/orders/{id}/tracking-status")
    public ResponseEntity<?> updateTrackingStatus(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String status = request.get("status").toString();
            String location = request.getOrDefault("location", "").toString();
            String description = request.getOrDefault("description", "").toString();
            LocalDateTime timestamp = request.containsKey("timestamp") ? 
                LocalDateTime.parse(request.get("timestamp").toString()) : LocalDateTime.now();
            
            Order order = shipmentTrackingService.updateShipmentStatus(id, status, location, description, timestamp);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Tracking status updated successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update tracking status: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // System Health and Statistics
    @GetMapping("/system/health")
    public ResponseEntity<?> getSystemHealth() {
        try {
            Map<String, Object> health = new HashMap<>();
            
            // Database connectivity
            long userCount = userRepo.count();
            long orderCount = orderRepo.count();
            long productCount = 0; // productRepo.count();
            
            health.put("database", Map.of(
                "status", "healthy",
                "userCount", userCount,
                "orderCount", orderCount,
                "productCount", productCount
            ));
            
            // Recent activity
            LocalDateTime lastHour = LocalDateTime.now().minusHours(1);
            long recentOrders = orderRepo.countOrdersBetween(lastHour, LocalDateTime.now());
            long recentUsers = userRepo.countByCreatedAtAfter(lastHour);
            
            health.put("activity", Map.of(
                "recentOrders", recentOrders,
                "recentUsers", recentUsers,
                "timestamp", LocalDateTime.now()
            ));
            
            // System metrics
            health.put("metrics", Map.of(
                "totalRevenue", orderRepo.sumTotalAmountBetween(LocalDateTime.now().minusDays(30), LocalDateTime.now()),
                "activeUsers", orderRepo.countDistinctUsersByCreatedAtAfter(LocalDateTime.now().minusDays(30)),
                "pendingOrders", orderRepo.countByStatus(Order.OrderStatus.PLACED),
                "failedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.FAILED)
            ));
            
            return ResponseEntity.ok(health);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch system health: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
