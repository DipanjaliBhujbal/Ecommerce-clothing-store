package com.eiadss.store.rest;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.OrderItem;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.RefundRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.service.OrderStateMachineService;
import com.eiadss.store.service.PaymentGatewayService;
import com.eiadss.store.service.InvoiceGenerationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class OrderController {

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
    private PaymentGatewayService paymentGatewayService;

    @Autowired
    private InvoiceGenerationService invoiceGenerationService;

    // Order CRUD Operations

    @GetMapping("")
    public ResponseEntity<?> getAllOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String paymentStatus,
            @RequestParam(required = false) LocalDateTime startDate,
            @RequestParam(required = false) LocalDateTime endDate,
            Authentication authentication) {
        
        try {
            // Check if user is admin or getting their own orders
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                // Regular user - get only their orders
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.fromString(sortDir), sortBy));
                Page<Order> orders = orderRepo.findByUserId(user.getId(), pageable);
                
                Map<String, Object> response = new HashMap<>();
                response.put("orders", orders.getContent());
                response.put("currentPage", orders.getNumber());
                response.put("totalItems", orders.getTotalElements());
                response.put("totalPages", orders.getTotalPages());
                response.put("pageSize", orders.getSize());
                
                return ResponseEntity.ok(response);
            } else {
                // Admin - get all orders with optional filters
                Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
                Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
                
                Page<Order> orders;
                if (status != null || paymentStatus != null || startDate != null || endDate != null) {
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
            }
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch orders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id, Authentication authentication) {
        try {
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @GetMapping("/number/{orderNumber}")
    public ResponseEntity<?> getOrderByNumber(@PathVariable String orderNumber, Authentication authentication) {
        try {
            Optional<Order> orderOpt = orderRepo.findByOrderNumber(orderNumber);
            if (orderOpt.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Order not found");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
            
            Order order = orderOpt.get();
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Order Status Management

    @PostMapping("/{id}/confirm")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> confirmOrder(@PathVariable Long id) {
        try {
            Order order = orderStateMachineService.confirmOrder(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Order confirmed successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to confirm order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/ship")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> shipOrder(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        
        try {
            String trackingNumber = request.get("trackingNumber");
            String courierName = request.get("courierName");
            
            if (trackingNumber == null || trackingNumber.trim().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Tracking number is required");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Order order = orderStateMachineService.shipOrder(id, trackingNumber, courierName);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Order shipped successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to ship order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/deliver")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deliverOrder(@PathVariable Long id) {
        try {
            Order order = orderStateMachineService.deliverOrder(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Order delivered successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to deliver order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        
        try {
            String reason = request.get("reason");
            String initiatedBy = authentication != null ? authentication.getName() : "GUEST";
            
            if (reason == null || reason.trim().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Cancellation reason is required");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Order order = orderStateMachineService.cancelOrder(id, reason, initiatedBy);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Order cancelled successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to cancel order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<?> returnOrder(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        
        try {
            String reason = request.get("reason");
            String initiatedBy = authentication != null ? authentication.getName() : "GUEST";
            
            if (reason == null || reason.trim().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Return reason is required");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
            }
            
            Order order = orderStateMachineService.returnOrder(id, reason, initiatedBy);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Return request processed successfully");
            response.put("order", order);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process return: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Order Tracking

    @GetMapping("/{id}/tracking")
    public ResponseEntity<?> getOrderTracking(@PathVariable Long id, Authentication authentication) {
        try {
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> tracking = new HashMap<>();
            tracking.put("orderNumber", order.getOrderNumber());
            tracking.put("status", order.getStatus());
            tracking.put("trackingNumber", order.getTrackingNumber());
            tracking.put("courierName", order.getCourierName());
            tracking.put("estimatedDelivery", order.getEstimatedDelivery());
            tracking.put("actualDelivery", order.getActualDelivery());
            
            // Timeline events
            List<Map<String, Object>> timeline = new ArrayList<>();
            
            if (order.getCreatedAt() != null) {
                Map<String, Object> event = new HashMap<>();
                event.put("status", "PLACED");
                event.put("timestamp", order.getCreatedAt());
                event.put("description", "Order placed successfully");
                timeline.add(event);
            }
            
            if (order.getConfirmedAt() != null) {
                Map<String, Object> event = new HashMap<>();
                event.put("status", "CONFIRMED");
                event.put("timestamp", order.getConfirmedAt());
                event.put("description", "Order confirmed and processing started");
                timeline.add(event);
            }
            
            if (order.getShippedAt() != null) {
                Map<String, Object> event = new HashMap<>();
                event.put("status", "SHIPPED");
                event.put("timestamp", order.getShippedAt());
                event.put("description", "Order shipped with tracking: " + order.getTrackingNumber());
                timeline.add(event);
            }
            
            if (order.getDeliveredAt() != null) {
                Map<String, Object> event = new HashMap<>();
                event.put("status", "DELIVERED");
                event.put("timestamp", order.getDeliveredAt());
                event.put("description", "Order delivered successfully");
                timeline.add(event);
            }
            
            if (order.getCancelledAt() != null) {
                Map<String, Object> event = new HashMap<>();
                event.put("status", "CANCELLED");
                event.put("timestamp", order.getCancelledAt());
                event.put("description", "Order cancelled: " + order.getCancellationReason());
                timeline.add(event);
            }
            
            if (order.getReturnedAt() != null) {
                Map<String, Object> event = new HashMap<>();
                event.put("status", "RETURNED");
                event.put("timestamp", order.getReturnedAt());
                event.put("description", "Order returned: " + order.getReturnReason());
                timeline.add(event);
            }
            
            tracking.put("timeline", timeline);
            
            return ResponseEntity.ok(tracking);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch tracking information: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Invoice Management

    @GetMapping("/{id}/invoice")
    public ResponseEntity<?> downloadInvoice(
            @PathVariable Long id,
            @RequestParam(defaultValue = "standard") String template,
            Authentication authentication) {
        
        try {
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            byte[] invoiceBytes = invoiceGenerationService.generateInvoice(id, template);
            
            return ResponseEntity.ok()
                    .header("Content-Type", "application/pdf")
                    .header("Content-Disposition", "attachment; filename=invoice_" + order.getOrderNumber() + ".pdf")
                    .body(invoiceBytes);
            
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to generate invoice: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("/{id}/invoice/email")
    public ResponseEntity<?> emailInvoice(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        
        try {
            String recipientEmail = request.get("email");
            String template = request.getOrDefault("template", "standard");
            
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
                
                // Regular users can only email to their own email
                if (recipientEmail == null || recipientEmail.trim().isEmpty()) {
                    recipientEmail = user.getEmail();
                } else if (!recipientEmail.equals(user.getEmail())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Can only email invoice to your own email address");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            invoiceGenerationService.emailInvoiceWithTemplate(id, recipientEmail, template);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Invoice emailed successfully to " + recipientEmail);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to email invoice: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Order Statistics and Analytics

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getOrderStatistics(
            @RequestParam(required = false) LocalDateTime startDate,
            @RequestParam(required = false) LocalDateTime endDate) {
        
        try {
            if (startDate == null) {
                startDate = LocalDateTime.now().minusMonths(1);
            }
            if (endDate == null) {
                endDate = LocalDateTime.now();
            }
            
            Map<String, Object> stats = new HashMap<>();
            
            // Basic counts
            stats.put("totalOrders", orderRepo.countOrdersBetween(startDate, endDate));
            stats.put("placedOrders", orderRepo.countByStatus(Order.OrderStatus.PLACED));
            stats.put("confirmedOrders", orderRepo.countByStatus(Order.OrderStatus.CONFIRMED));
            stats.put("shippedOrders", orderRepo.countByStatus(Order.OrderStatus.SHIPPED));
            stats.put("deliveredOrders", orderRepo.countByStatus(Order.OrderStatus.DELIVERED));
            stats.put("cancelledOrders", orderRepo.countByStatus(Order.OrderStatus.CANCELLED));
            stats.put("returnedOrders", orderRepo.countByStatus(Order.OrderStatus.RETURNED));
            
            // Financial stats
            stats.put("totalRevenue", orderRepo.sumTotalAmountBetween(startDate, endDate));
            stats.put("averageOrderValue", orderRepo.avgTotalAmountByStatus(Order.OrderStatus.DELIVERED));
            stats.put("maxOrderValue", orderRepo.findMaxOrderAmount());
            stats.put("minOrderValue", orderRepo.findMinOrderAmount());
            
            // Payment stats
            stats.put("completedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.COMPLETED));
            stats.put("failedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.FAILED));
            stats.put("refundedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.REFUNDED));
            
            // Refund stats
            stats.put("totalRefunds", refundRepo.count());
            stats.put("completedRefunds", refundRepo.countByStatus(Refund.RefundStatus.COMPLETED));
            stats.put("totalRefundAmount", refundRepo.sumCompletedRefundAmounts());
            
            // Status breakdown
            List<Object[]> statusStats = orderRepo.getOrderStatsByStatus(startDate, endDate);
            stats.put("statusBreakdown", statusStats);
            
            // Daily stats
            List<Object[]> dailyStats = orderRepo.getDailyOrderStats(startDate, endDate);
            stats.put("dailyStats", dailyStats);
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch order statistics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Search and Filter

    @GetMapping("/search")
    public ResponseEntity<?> searchOrders(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<Order> orders = orderRepo.searchOrders(keyword, pageable);
            
            // Filter results based on user role
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                // Filter to show only user's orders
                List<Order> userOrders = orders.getContent().stream()
                        .filter(order -> order.getUser().getId().equals(user.getId()))
                        .collect(Collectors.toList());
                
                Map<String, Object> response = new HashMap<>();
                response.put("orders", userOrders);
                response.put("currentPage", 0);
                response.put("totalItems", userOrders.size());
                response.put("totalPages", 1);
                response.put("pageSize", size);
                
                return ResponseEntity.ok(response);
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
            error.put("error", "Failed to search orders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // User-specific endpoints

    @GetMapping("/my")
    public ResponseEntity<?> getMyOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication) {
        
        try {
            if (authentication == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Authentication required");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
            }
            
            String username = authentication.getName();
            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Sort.Direction direction = sortDir.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
            Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
            
            Page<Order> orders = orderRepo.findByUserId(user.getId(), pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("orders", orders.getContent());
            response.put("currentPage", orders.getNumber());
            response.put("totalItems", orders.getTotalElements());
            response.put("totalPages", orders.getTotalPages());
            response.put("pageSize", orders.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch your orders: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/my/{orderNumber}")
    public ResponseEntity<?> getMyOrderByNumber(@PathVariable String orderNumber, Authentication authentication) {
        try {
            if (authentication == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Authentication required");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
            }
            
            String username = authentication.getName();
            User user = userRepo.findByUserName(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Optional<Order> orderOpt = orderRepo.findByOrderNumber(orderNumber);
            if (orderOpt.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Order not found");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
            
            Order order = orderOpt.get();
            
            // Verify ownership
            if (!order.getUser().getId().equals(user.getId())) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Access denied");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
            }
            
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Order Validation

    @GetMapping("/{id}/can-cancel")
    public ResponseEntity<?> canCancelOrder(@PathVariable Long id, Authentication authentication) {
        try {
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("canCancel", order.canBeCancelled());
            response.put("cancellationDeadline", order.getCancellationDeadline());
            response.put("hoursSincePlaced", order.getHoursSincePlaced());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to check cancellation eligibility: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}/can-return")
    public ResponseEntity<?> canReturnOrder(@PathVariable Long id, Authentication authentication) {
        try {
            Order order = orderRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Check if user is admin or order owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!order.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("canReturn", order.canBeReturned());
            response.put("returnDeadline", order.getReturnDeadline());
            response.put("daysSinceDelivery", order.getDaysSinceDelivery());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to check return eligibility: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
