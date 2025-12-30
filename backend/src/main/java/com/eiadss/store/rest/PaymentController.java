package com.eiadss.store.rest;

import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.service.PaymentGatewayService;
import com.eiadss.store.service.OrderStateMachineService;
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
@RequestMapping("/api/payments")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class PaymentController {

    @Autowired
    private PaymentRepo paymentRepo;

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PaymentGatewayService paymentGatewayService;

    @Autowired
    private OrderStateMachineService orderStateMachineService;

    // Payment CRUD Operations

    @GetMapping("")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllPayments(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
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

    @GetMapping("/{id}")
    public ResponseEntity<?> getPaymentById(@PathVariable Long id, Authentication authentication) {
        try {
            Payment payment = paymentRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Payment not found"));
            
            // Check if user is admin or payment owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!payment.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            return ResponseEntity.ok(payment);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @GetMapping("/payment-id/{paymentId}")
    public ResponseEntity<?> getPaymentByPaymentId(@PathVariable String paymentId, Authentication authentication) {
        try {
            Optional<Payment> paymentOpt = paymentRepo.findByPaymentId(paymentId);
            if (paymentOpt.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Payment not found");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
            }
            
            Payment payment = paymentOpt.get();
            
            // Check if user is admin or payment owner
            if (authentication != null && authentication.getAuthorities().stream()
                    .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                String username = authentication.getName();
                User user = userRepo.findByUserName(username)
                        .orElseThrow(() -> new RuntimeException("User not found"));
                
                if (!payment.getUser().getId().equals(user.getId())) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Access denied");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            return ResponseEntity.ok(payment);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Razorpay Integration

    @PostMapping("/razorpay/create-order")
    public ResponseEntity<?> createRazorpayOrder(@RequestBody Map<String, Object> request) {
        try {
            Long orderId = Long.parseLong(request.get("orderId").toString());
            Double amount = Double.parseDouble(request.get("amount").toString());
            String currency = request.getOrDefault("currency", "INR").toString();
            
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Verify order ownership
            if (request.containsKey("userId")) {
                Long userId = Long.parseLong(request.get("userId").toString());
                if (!order.getUser().getId().equals(userId)) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Order does not belong to this user");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> razorpayOrder = paymentGatewayService.createRazorpayOrder(orderId, amount, currency);
            
            Map<String, Object> response = new HashMap<>();
            response.put("razorpayOrder", razorpayOrder);
            response.put("message", "Razorpay order created successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create Razorpay order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/razorpay/verify")
    public ResponseEntity<?> verifyRazorpayPayment(@RequestBody Map<String, Object> request) {
        try {
            String razorpayOrderId = request.get("razorpayOrderId").toString();
            String razorpayPaymentId = request.get("razorpayPaymentId").toString();
            String razorpaySignature = request.get("razorpaySignature").toString();
            
            Payment payment = paymentGatewayService.verifyRazorpayPayment(razorpayOrderId, razorpayPaymentId, razorpaySignature);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "Payment verified successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to verify Razorpay payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/razorpay/refund")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> processRazorpayRefund(@RequestBody Map<String, Object> request) {
        try {
            Long paymentId = Long.parseLong(request.get("paymentId").toString());
            Double refundAmount = Double.parseDouble(request.get("refundAmount").toString());
            String reason = request.getOrDefault("reason", "Customer request").toString();
            
            Refund refund = paymentGatewayService.processRazorpayRefund(paymentId, refundAmount, reason);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Razorpay refund processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process Razorpay refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Stripe Integration

    @PostMapping("/stripe/create-payment-intent")
    public ResponseEntity<?> createStripePaymentIntent(@RequestBody Map<String, Object> request) {
        try {
            Long orderId = Long.parseLong(request.get("orderId").toString());
            Double amount = Double.parseDouble(request.get("amount").toString());
            String currency = request.getOrDefault("currency", "USD").toString();
            
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Verify order ownership
            if (request.containsKey("userId")) {
                Long userId = Long.parseLong(request.get("userId").toString());
                if (!order.getUser().getId().equals(userId)) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Order does not belong to this user");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> paymentIntent = paymentGatewayService.createStripePaymentIntent(orderId, amount, currency);
            
            Map<String, Object> response = new HashMap<>();
            response.put("paymentIntent", paymentIntent);
            response.put("message", "Stripe payment intent created successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create Stripe payment intent: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/stripe/confirm")
    public ResponseEntity<?> confirmStripePayment(@RequestBody Map<String, Object> request) {
        try {
            String paymentIntentId = request.get("paymentIntentId").toString();
            
            Payment payment = paymentGatewayService.confirmStripePayment(paymentIntentId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "Stripe payment confirmed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to confirm Stripe payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/stripe/refund")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> processStripeRefund(@RequestBody Map<String, Object> request) {
        try {
            Long paymentId = Long.parseLong(request.get("paymentId").toString());
            Double refundAmount = Double.parseDouble(request.get("refundAmount").toString());
            String reason = request.getOrDefault("reason", "Customer request").toString();
            
            Refund refund = paymentGatewayService.processStripeRefund(paymentId, refundAmount, reason);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "Stripe refund processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process Stripe refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // PayPal Integration

    @PostMapping("/paypal/create-order")
    public ResponseEntity<?> createPayPalOrder(@RequestBody Map<String, Object> request) {
        try {
            Long orderId = Long.parseLong(request.get("orderId").toString());
            Double amount = Double.parseDouble(request.get("amount").toString());
            String currency = request.getOrDefault("currency", "USD").toString();
            
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Verify order ownership
            if (request.containsKey("userId")) {
                Long userId = Long.parseLong(request.get("userId").toString());
                if (!order.getUser().getId().equals(userId)) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Order does not belong to this user");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> payPalOrder = paymentGatewayService.createPayPalOrder(orderId, amount, currency);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payPalOrder", payPalOrder);
            response.put("message", "PayPal order created successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create PayPal order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/paypal/capture")
    public ResponseEntity<?> capturePayPalPayment(@RequestBody Map<String, Object> request) {
        try {
            String payPalOrderId = request.get("payPalOrderId").toString();
            String payPalPaymentId = request.get("payPalPaymentId").toString();
            
            Payment payment = paymentGatewayService.capturePayPalPayment(payPalOrderId, payPalPaymentId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "PayPal payment captured successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to capture PayPal payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/paypal/refund")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> processPayPalRefund(@RequestBody Map<String, Object> request) {
        try {
            Long paymentId = Long.parseLong(request.get("paymentId").toString());
            Double refundAmount = Double.parseDouble(request.get("refundAmount").toString());
            String reason = request.getOrDefault("reason", "Customer request").toString();
            
            Refund refund = paymentGatewayService.processPayPalRefund(paymentId, refundAmount, reason);
            
            Map<String, Object> response = new HashMap<>();
            response.put("refund", refund);
            response.put("message", "PayPal refund processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process PayPal refund: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Cash on Delivery

    @PostMapping("/cod/create")
    public ResponseEntity<?> createCodPayment(@RequestBody Map<String, Object> request) {
        try {
            Long orderId = Long.parseLong(request.get("orderId").toString());
            Double amount = Double.parseDouble(request.get("amount").toString());
            
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Verify order ownership
            if (request.containsKey("userId")) {
                Long userId = Long.parseLong(request.get("userId").toString());
                if (!order.getUser().getId().equals(userId)) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Order does not belong to this user");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Payment payment = paymentGatewayService.createCodPayment(orderId, amount);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "COD payment created successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create COD payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/cod/complete")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> completeCodPayment(@RequestBody Map<String, Object> request) {
        try {
            Long paymentId = Long.parseLong(request.get("paymentId").toString());
            
            Payment payment = paymentGatewayService.completeCodPayment(paymentId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "COD payment completed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to complete COD payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // UPI Payments

    @PostMapping("/upi/create")
    public ResponseEntity<?> createUpiPayment(@RequestBody Map<String, Object> request) {
        try {
            Long orderId = Long.parseLong(request.get("orderId").toString());
            Double amount = Double.parseDouble(request.get("amount").toString());
            String upiId = request.get("upiId").toString();
            
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
            
            // Verify order ownership
            if (request.containsKey("userId")) {
                Long userId = Long.parseLong(request.get("userId").toString());
                if (!order.getUser().getId().equals(userId)) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Order does not belong to this user");
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(error);
                }
            }
            
            Map<String, Object> upiPayment = paymentGatewayService.createUpiPayment(orderId, amount, upiId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("upiPayment", upiPayment);
            response.put("message", "UPI payment created successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create UPI payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Payment Status Management

    @PostMapping("/{id}/retry")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> retryPayment(@PathVariable Long id) {
        try {
            Payment payment = orderStateMachineService.retryPayment(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "Payment retry initiated successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to retry payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/complete")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> completePayment(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String transactionId = request.get("transactionId").toString();
            String gatewayResponse = request.getOrDefault("gatewayResponse", "").toString();
            
            Payment payment = orderStateMachineService.completePayment(id, transactionId, gatewayResponse);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "Payment completed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to complete payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/{id}/fail")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> failPayment(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            String failureReason = request.get("failureReason").toString();
            String failureCode = request.getOrDefault("failureCode", "").toString();
            String gatewayResponse = request.getOrDefault("gatewayResponse", "").toString();
            
            Payment payment = orderStateMachineService.failPayment(id, failureReason, failureCode, gatewayResponse);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payment", payment);
            response.put("message", "Payment marked as failed");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to mark payment as failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // Payment Statistics and Analytics

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getPaymentStatistics(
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
            stats.put("totalPayments", paymentRepo.countPaymentsBetween(startDate, endDate));
            stats.put("pendingPayments", paymentRepo.countByStatus(Payment.PaymentStatus.PENDING));
            stats.put("processingPayments", paymentRepo.countByStatus(Payment.PaymentStatus.PROCESSING));
            stats.put("completedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.COMPLETED));
            stats.put("failedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.FAILED));
            stats.put("refundedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.REFUNDED));
            stats.put("codPayments", paymentRepo.countCashOnDeliveryPayments());
            
            // Financial stats
            stats.put("totalAmount", paymentRepo.sumAmountBetween(startDate, endDate));
            stats.put("averageAmount", paymentRepo.avgAmountByStatus(Payment.PaymentStatus.COMPLETED));
            stats.put("totalRefunded", paymentRepo.sumCompletedRefunds());
            stats.put("totalPartialRefunds", paymentRepo.sumPartialRefunds());
            
            // Gateway stats
            List<Object[]> gatewayStats = paymentRepo.getPaymentStatsByGateway(startDate, endDate);
            stats.put("gatewayStats", gatewayStats);
            
            // Method stats
            List<Object[]> methodStats = paymentRepo.getPaymentStatsByMethod(startDate, endDate);
            stats.put("methodStats", methodStats);
            
            // Status stats
            List<Object[]> statusStats = paymentRepo.getPaymentStatsByStatus(startDate, endDate);
            stats.put("statusStats", statusStats);
            
            // Success rates
            List<Object[]> successRates = paymentRepo.getGatewaySuccessRates(startDate, endDate);
            stats.put("successRates", successRates);
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payment statistics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Payment Methods and Gateway Information

    @GetMapping("/methods")
    public ResponseEntity<?> getPaymentMethods() {
        try {
            Map<String, Object> methods = paymentGatewayService.getPaymentMethods();
            
            Map<String, Object> response = new HashMap<>();
            response.put("methods", methods);
            response.put("message", "Payment methods retrieved successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payment methods: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/gateways")
    public ResponseEntity<?> getPaymentGateways() {
        try {
            Map<String, Object> gateways = new HashMap<>();
            
            for (Payment.PaymentGateway gateway : Payment.PaymentGateway.values()) {
                boolean available = paymentGatewayService.isPaymentGatewayAvailable(gateway);
                Map<String, Object> settings = paymentGatewayService.getGatewaySettings(gateway);
                
                Map<String, Object> gatewayInfo = new HashMap<>();
                gatewayInfo.put("available", available);
                gatewayInfo.put("settings", settings);
                
                gateways.put(gateway.toString().toLowerCase(), gatewayInfo);
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("gateways", gateways);
            response.put("message", "Payment gateways retrieved successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payment gateways: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Webhook Endpoints

    @PostMapping("/webhooks/razorpay")
    public ResponseEntity<?> handleRazorpayWebhook(@RequestBody Map<String, Object> webhookData) {
        try {
            paymentGatewayService.handleRazorpayWebhook(webhookData);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Razorpay webhook processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process Razorpay webhook: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/webhooks/stripe")
    public ResponseEntity<?> handleStripeWebhook(@RequestBody Map<String, Object> webhookData) {
        try {
            paymentGatewayService.handleStripeWebhook(webhookData);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Stripe webhook processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process Stripe webhook: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/webhooks/paypal")
    public ResponseEntity<?> handlePayPalWebhook(@RequestBody Map<String, Object> webhookData) {
        try {
            paymentGatewayService.handlePayPalWebhook(webhookData);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "PayPal webhook processed successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to process PayPal webhook: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    // User-specific endpoints

    @GetMapping("/my")
    public ResponseEntity<?> getMyPayments(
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
            
            Page<Payment> payments = paymentRepo.findByUserId(user.getId(), pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payments", payments.getContent());
            response.put("currentPage", payments.getNumber());
            response.put("totalItems", payments.getTotalElements());
            response.put("totalPages", payments.getTotalPages());
            response.put("pageSize", payments.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch your payments: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<?> getPaymentsByOrderId(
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
            
            List<Payment> payments = paymentRepo.findByOrderId(orderId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payments", payments);
            response.put("orderNumber", order.getOrderNumber());
            response.put("totalAmount", order.getTotalAmount());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch payments for order: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    // Search and Filter

    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> searchPayments(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<Payment> payments = paymentRepo.searchPayments(keyword, pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("payments", payments.getContent());
            response.put("currentPage", payments.getNumber());
            response.put("totalItems", payments.getTotalElements());
            response.put("totalPages", payments.getTotalPages());
            response.put("pageSize", payments.getSize());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to search payments: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }
}
