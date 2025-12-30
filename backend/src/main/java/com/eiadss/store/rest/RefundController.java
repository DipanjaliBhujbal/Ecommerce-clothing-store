package com.eiadss.store.rest;

import com.eiadss.store.entity.Refund;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.RefundRepo;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.service.OrderStateMachineService;
import com.eiadss.store.service.PaymentGatewayService;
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
@RequestMapping("/api/refunds")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class RefundController {

    @Autowired
    private RefundRepo refundRepo;

    @Autowired
    private PaymentRepo paymentRepo;

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private OrderStateMachineService orderStateMachineService;

    @Autowired
    private PaymentGatewayService paymentGatewayService;

    // Refund CRUD Operations

    @GetMapping("")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllRefunds(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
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

    @GetMapping("/{id}")
    public ResponseEntity<?> getRefundById(@PathVariable Long id, Authentication authentication) {
        try {
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            // Check if user is admin or refund owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!refund.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            return ResponseEntity.ok(refund);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @GetMapping("/refund-id/{refundId}")
    public ResponseEntity<?> getRefundByRefundId(@PathVariable String refundId, Authentication authentication) {
        try {
            Optional<Refund> refundOpt = refundRepo.findByRefundId(refundId);
            if (refundOpt.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Refund not found");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
            
            Refund refund = refundOpt.get();
            
            // Check if user is admin or refund owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!refund.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            return ResponseEntity.ok(refund);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Refund Status Management

    @PostMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approveRefund(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String approvedBy = request.get("approvedBy");
            String adminNotes = request.getOrDefault("adminNotes", "");
            
            Refund refund = orderStateMachineService.approveRefund(id, approvedBy, adminNotes);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Refund approved successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to approve refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/process")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> processRefund(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String gatewayRefundId = request.get("gatewayRefundId").toString();
            String gatewayResponse = request.getOrDefault("gatewayResponse", "").toString();
            
            Refund refund = orderStateMachineService.processRefund(id, gatewayRefundId, gatewayResponse);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Refund processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/complete")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> completeRefund(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String gatewayRefundStatus = request.get("gatewayRefundStatus");
            
            Refund refund = orderStateMachineService.completeRefund(id, gatewayRefundStatus);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Refund completed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to complete refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> rejectRefund(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String rejectionReason = request.get("rejectionReason");
            String adminNotes = request.getOrDefault("adminNotes", "");
            
            Refund refund = orderStateMachineService.rejectRefund(id, rejectionReason, adminNotes);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Refund rejected successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to reject refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancelRefund(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String reason = request.get("reason");
            
            Refund refund = orderStateMachineService.cancelRefund(id, reason);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Refund cancelled successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to cancel refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Quality Check Management

    @PostMapping("/{id}/item-received")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> markItemReceived(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String trackingNumber = request.get("trackingNumber");
            String courier = request.get("courier");
            
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            refund.markItemReceived(trackingNumber, courier);
            refundRepo.save(refund);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Item marked as received successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to mark item as received: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/images-received")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> markImagesReceived(@PathVariable Long id) {
        try {
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            refund.markImagesReceived();
            refundRepo.save(refund);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Images marked as received successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to mark images as received: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/quality-check")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> completeQualityCheck(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            boolean passed = Boolean.parseBoolean(request.get("passed").toString());
            String condition = request.get("condition").toString();
            Double restockFee = request.containsKey("restockFee") ? 
                Double.parseDouble(request.get("restockFee").toString()) : null;
            
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            refund.completeQualityCheck(passed, condition, restockFee);
            refundRepo.save(refund);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Quality check completed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to complete quality check: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Refund Method Management

    @PostMapping("/{id}/set-refund-method")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> setRefundMethod(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String method = request.get("method").toString();
            
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            switch (method.toLowerCase()) {
                case "bank_transfer":
                    String bankName = request.get("bankName").toString();
                    String accountNumber = request.get("accountNumber").toString();
                    String ifscCode = request.get("ifscCode").toString();
                    String accountName = request.get("accountName").toString();
                    refund.setBankRefundDetails(bankName, accountNumber, ifscCode, accountName);
                    break;
                    
                case "upi":
                    String upiId = request.get("upiId").toString();
                    String upiAccountName = request.get("accountName").toString();
                    refund.setUpiRefundDetails(upiId, upiAccountName);
                    break;
                    
                case "wallet":
                    String walletType = request.get("walletType").toString();
                    String walletId = request.get("walletId").toString();
                    String walletAccountName = request.get("accountName").toString();
                    refund.setWalletRefundDetails(walletType, walletId, walletAccountName);
                    break;
                    
                case "original_payment":
                    refund.setOriginalPaymentRefund();
                    break;
                    
                default:
                    throw new RuntimeException("Invalid refund method: " + method);
            }
            
            refundRepo.save(refund);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Refund method set successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to set refund method: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Customer Notification

    @PostMapping("/{id}/notify-customer")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> notifyCustomer(@PathVariable Long id) {
        try {
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            refund.markCustomerNotified();
            refundRepo.save(refund);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Customer notified successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to notify customer: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Refund Statistics and Analytics

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getRefundStatistics(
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
            stats.put("totalRefunds", refundRepo.countRefundsBetween(startDate, endDate));
            stats.put("initiatedRefunds", refundRepo.countByStatus(Refund.RefundStatus.INITIATED));
            stats.put("approvedRefunds", refundRepo.countByStatus(Refund.RefundStatus.APPROVED));
            stats.put("processingRefunds", refundRepo.countByStatus(Refund.RefundStatus.PROCESSING));
            stats.put("completedRefunds", refundRepo.countByStatus(Refund.RefundStatus.COMPLETED));
            stats.put("rejectedRefunds", refundRepo.countByStatus(Refund.RefundStatus.REJECTED));
            stats.put("cancelledRefunds", refundRepo.countByStatus(Refund.RefundStatus.CANCELLED));
            
            // Financial stats
            stats.put("totalRefundAmount", refundRepo.sumRefundAmountBetween(startDate, endDate));
            stats.put("averageRefundAmount", refundRepo.avgRefundAmountByStatus(Refund.RefundStatus.COMPLETED));
            stats.put("completedRefundAmount", refundRepo.sumCompletedRefundAmounts());
            stats.put("maxRefundAmount", refundRepo.findMaxRefundAmount());
            stats.put("minRefundAmount", refundRepo.findMinRefundAmount());
            
            // Approval stats
            stats.put("refundsRequiringApproval", refundRepo.countRefundsRequiringApproval());
            stats.put("overdueRefunds", refundRepo.countOverdueRefunds());
            
            // Status breakdown
            List<Object[]> statusStats = refundRepo.getRefundStatsByStatus(startDate, endDate);
            stats.put("statusBreakdown", statusStats);
            
            // Type breakdown
            List<Object[]> typeStats = refundRepo.getRefundStatsByType(startDate, endDate);
            stats.put("typeBreakdown", typeStats);
            
            // Reason breakdown
            List<Object[]> reasonStats = refundRepo.getRefundStatsByReason(startDate, endDate);
            stats.put("reasonBreakdown", reasonStats);
            
            // Method breakdown
            List<Object[]> methodStats = refundRepo.getRefundStatsByMethod();
            stats.put("methodBreakdown", methodStats);
            
            // Daily stats
            List<Object[]> dailyStats = refundRepo.getDailyRefundStats(startDate, endDate);
            stats.put("dailyStats", dailyStats);
            
            // Quality check stats
            List<Object[]> qualityStats = refundRepo.getQualityCheckStatsByReason();
            stats.put("qualityCheckStats", qualityStats);
            
            // Processing time stats
            List<Object[]> processingStats = refundRepo.getProcessingStatsByType();
            stats.put("processingStats", processingStats);
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch refund statistics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Order-specific refunds

    @GetMapping("/order/{orderId}")
    public ResponseEntity<?> getRefundsByOrderId(
            @PathVariable Long orderId,
            Authentication authentication) {
        
        try {
            Order order = orderRepo.findById(orderId)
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
            
            List<Refund> refunds = refundRepo.findByOrderId(orderId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refunds", refunds);
            response.put("orderNumber", order.getOrderNumber());
            response.put("totalAmount", order.getTotalAmount());
            response.put("totalRefunded", refunds.stream()
                    .filter(r -> r.getStatus() == Refund.RefundStatus.COMPLETED)
                    .mapToDouble(Refund::getRefundAmount)
                    .sum());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch refunds for order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Payment-specific refunds

    @GetMapping("/payment/{paymentId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getRefundsByPaymentId(@PathVariable Long paymentId) {
        try {
            Payment payment = paymentRepo.findById(paymentId)
                    .orElseThrow(() -> new RuntimeException("Payment not found"));
            
            List<Refund> refunds = refundRepo.findByPaymentId(paymentId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refunds", refunds);
            response.put("paymentId", payment.getPaymentId());
            response.put("paymentAmount", payment.getAmount());
            response.put("totalRefunded", refunds.stream()
                    .filter(r -> r.getStatus() == Refund.RefundStatus.COMPLETED)
                    .mapToDouble(Refund::getRefundAmount)
                    .sum());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch refunds for payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Search and Filter

    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> searchRefunds(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<Refund> refunds = refundRepo.searchRefunds(keyword, pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refunds", refunds.getContent());
            response.put("currentPage", refunds.getNumber());
            response.put("totalItems", refunds.getTotalElements());
            response.put("totalPages", refunds.getTotalPages());
            response.put("pageSize", refunds.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to search refunds: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // User-specific endpoints

    @GetMapping("/my")
    public ResponseEntity<?> getMyRefunds(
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
            
            Page<Refund> refunds = refundRepo.findByUserId(user.getId(), pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refunds", refunds.getContent());
            response.put("currentPage", refunds.getNumber());
            response.put("totalItems", refunds.getTotalElements());
            response.put("totalPages", refunds.getTotalPages());
            response.put("pageSize", refunds.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch your refunds: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Refund Validation

    @GetMapping("/{id}/can-approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> canApproveRefund(@PathVariable Long id) {
        try {
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            Map<String, Object> response = new HashMap<>();
            response.put("canApprove", refund.canBeApproved());
            response.put("refundApprovalRequired", refund.getRefundApprovalRequired());
            response.put("approvedBy", refund.getApprovedBy());
            response.put("itemReceived", refund.getItemReceived());
            response.put("imagesReceived", refund.getImagesReceived());
            response.put("qualityCheckPassed", refund.getQualityCheckPassed());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to check approval eligibility: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}/can-process")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> canProcessRefund(@PathVariable Long id) {
        try {
            Refund refund = refundRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Refund not found"));
            
            Map<String, Object> response = new HashMap<>();
            response.put("canProcess", refund.canBeProcessed());
            response.put("isReadyForProcessing", refund.isReadyForProcessing());
            response.put("itemReceived", refund.getItemReceived());
            response.put("imagesReceived", refund.getImagesReceived());
            response.put("qualityCheckPassed", refund.getQualityCheckPassed());
            response.put("refundMethod", refund.getRefundMethod());
            response.put("refundToAccount", refund.getRefundToAccount());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to check processing eligibility: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Batch Operations

    @PostMapping("/batch/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> batchApproveRefunds(@RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<Long> refundIds = (List<Long>) request.get("refundIds");
            String approvedBy = request.get("approvedBy").toString();
            String adminNotes = request.getOrDefault("adminNotes", "Batch approval").toString();
            
            int successCount = 0;
            int failureCount = 0;
            List<Map<String, Object>> results = new ArrayList<>();
            
            for (Long refundId : refundIds) {
                try {
                    Refund refund = orderStateMachineService.approveRefund(refundId, approvedBy, adminNotes);
                    
                    Map<String, Object> result = new HashMap<>();
                    result.put("refundId", refundId);
                    result.put("status", "approved");
                    result.put("refund", refund);
                    results.add(result);
                    successCount++;
                } catch (Exception e) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("refundId", refundId);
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
            response.put("message", "Batch approval completed");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to batch approve refunds: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/batch/process")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> batchProcessRefunds(@RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> refundData = (List<Map<String, Object>>) request.get("refunds");
            
            int successCount = 0;
            int failureCount = 0;
            List<Map<String, Object>> results = new ArrayList<>();
            
            for (Map<String, Object> data : refundData) {
                Long refundId = Long.parseLong(data.get("refundId").toString());
                String gatewayRefundId = data.get("gatewayRefundId").toString();
                String gatewayResponse = data.getOrDefault("gatewayResponse", "").toString();
                
                try {
                    Refund refund = orderStateMachineService.processRefund(refundId, gatewayRefundId, gatewayResponse);
                    
                    Map<String, Object> result = new HashMap<>();
                    result.put("refundId", refundId);
                    result.put("status", "processed");
                    result.put("refund", refund);
                    results.add(result);
                    successCount++;
                } catch (Exception e) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("refundId", refundId);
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
            response.put("message", "Batch processing completed");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to batch process refunds: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}
