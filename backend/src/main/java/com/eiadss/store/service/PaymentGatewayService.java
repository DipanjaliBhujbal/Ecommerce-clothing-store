package com.eiadss.store.service;

import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.RefundRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@Transactional
public class PaymentGatewayService {

    @Autowired
    private PaymentRepo paymentRepo;

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private RefundRepo refundRepo;

    // Razorpay Integration
    
    /**
     * Create Razorpay order
     */
    public Map<String, Object> createRazorpayOrder(Long orderId, Double amount, String currency) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            // Razorpay order creation logic
            Map<String, Object> razorpayOrder = new HashMap<>();
            razorpayOrder.put("id", "order_" + System.currentTimeMillis());
            razorpayOrder.put("entity", "order");
            razorpayOrder.put("amount", amount * 100); // Razorpay uses amount in paise
            razorpayOrder.put("currency", currency);
            razorpayOrder.put("status", "created");
            razorpayOrder.put("created_at", System.currentTimeMillis() / 1000);
            
            // Create payment record
            Payment payment = new Payment();
            payment.setOrder(order);
            payment.setUser(order.getUser());
            payment.setGateway(Payment.PaymentGateway.RAZORPAY);
            payment.setMethod(Payment.PaymentMethod.RAZORPAY_CARD); // Default method
            payment.setAmount(amount);
            payment.setCurrency(currency);
            payment.setGatewayOrderId((String) razorpayOrder.get("id"));
            payment.setStatus(Payment.PaymentStatus.PENDING);
            
            paymentRepo.save(payment);
            
            return razorpayOrder;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to create Razorpay order: " + e.getMessage(), e);
        }
    }

    /**
     * Verify Razorpay payment
     */
    public Payment verifyRazorpayPayment(String razorpayOrderId, String razorpayPaymentId, String razorpaySignature) {
        try {
            // Verify signature (implementation would use Razorpay SDK)
            boolean isValid = verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);
            
            if (!isValid) {
                throw new RuntimeException("Invalid Razorpay signature");
            }
            
            // Find payment by gateway order ID
            Payment payment = paymentRepo.findByGatewayOrderId(razorpayOrderId)
                    .orElseThrow(() -> new RuntimeException("Payment not found for Razorpay order: " + razorpayOrderId));
            
            // Update payment with Razorpay details
            payment.setGatewayPaymentId(razorpayPaymentId);
            payment.setTransactionId(razorpayPaymentId);
            payment.setStatus(Payment.PaymentStatus.COMPLETED);
            payment.setCompletedAt(java.time.LocalDateTime.now());
            
            paymentRepo.save(payment);
            
            return payment;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to verify Razorpay payment: " + e.getMessage(), e);
        }
    }

    /**
     * Process Razorpay refund
     */
    public Refund processRazorpayRefund(Long paymentId, Double refundAmount, String reason) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        try {
            // Create Razorpay refund
            Map<String, Object> razorpayRefund = new HashMap<>();
            razorpayRefund.put("id", "refund_" + System.currentTimeMillis());
            razorpayRefund.put("entity", "refund");
            razorpayRefund.put("amount", refundAmount * 100); // Razorpay uses amount in paise
            razorpayRefund.put("status", "processed");
            razorpayRefund.put("created_at", System.currentTimeMillis() / 1000);
            
            // Create refund record
            Refund refund = new Refund();
            refund.setOrder(payment.getOrder());
            refund.setPayment(payment);
            refund.setUser(payment.getUser());
            refund.setRefundAmount(refundAmount);
            refund.setOriginalAmount(payment.getAmount());
            refund.setGatewayRefundId((String) razorpayRefund.get("id"));
            refund.setGatewayRefundStatus((String) razorpayRefund.get("status"));
            refund.setStatus(Refund.RefundStatus.COMPLETED);
            refund.setCompletedAt(java.time.LocalDateTime.now());
            
            refundRepo.save(refund);
            
            // Update payment status
            if (refundAmount >= payment.getAmount()) {
                payment.markPaymentRefunded();
            } else {
                payment.markPaymentPartiallyRefunded(refundAmount);
            }
            paymentRepo.save(payment);
            
            return refund;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to process Razorpay refund: " + e.getMessage(), e);
        }
    }

    // Stripe Integration
    
    /**
     * Create Stripe payment intent
     */
    public Map<String, Object> createStripePaymentIntent(Long orderId, Double amount, String currency) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            // Stripe payment intent creation logic
            Map<String, Object> paymentIntent = new HashMap<>();
            paymentIntent.put("id", "pi_" + System.currentTimeMillis());
            paymentIntent.put("object", "payment_intent");
            paymentIntent.put("amount", (long) (amount * 100)); // Stripe uses amount in cents
            paymentIntent.put("currency", currency.toLowerCase());
            paymentIntent.put("status", "requires_payment_method");
            paymentIntent.put("created", System.currentTimeMillis() / 1000);
            
            // Create payment record
            Payment payment = new Payment();
            payment.setOrder(order);
            payment.setUser(order.getUser());
            payment.setGateway(Payment.PaymentGateway.STRIPE);
            payment.setMethod(Payment.PaymentMethod.STRIPE_CARD); // Default method
            payment.setAmount(amount);
            payment.setCurrency(currency);
            payment.setGatewayPaymentId((String) paymentIntent.get("id"));
            payment.setStatus(Payment.PaymentStatus.PENDING);
            
            paymentRepo.save(payment);
            
            return paymentIntent;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to create Stripe payment intent: " + e.getMessage(), e);
        }
    }

    /**
     * Confirm Stripe payment
     */
    public Payment confirmStripePayment(String paymentIntentId) {
        try {
            // Find payment by gateway payment ID
            Payment payment = paymentRepo.findByGatewayPaymentId(paymentIntentId)
                    .orElseThrow(() -> new RuntimeException("Payment not found for Stripe payment intent: " + paymentIntentId));
            
            // Confirm payment with Stripe (implementation would use Stripe SDK)
            Map<String, Object> confirmedPayment = new HashMap<>();
            confirmedPayment.put("status", "succeeded");
            confirmedPayment.put("id", paymentIntentId);
            
            // Update payment status
            payment.setTransactionId(paymentIntentId);
            payment.setStatus(Payment.PaymentStatus.COMPLETED);
            payment.setCompletedAt(java.time.LocalDateTime.now());
            
            paymentRepo.save(payment);
            
            return payment;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to confirm Stripe payment: " + e.getMessage(), e);
        }
    }

    /**
     * Process Stripe refund
     */
    public Refund processStripeRefund(Long paymentId, Double refundAmount, String reason) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        try {
            // Create Stripe refund
            Map<String, Object> stripeRefund = new HashMap<>();
            stripeRefund.put("id", "re_" + System.currentTimeMillis());
            stripeRefund.put("object", "refund");
            stripeRefund.put("amount", (long) (refundAmount * 100)); // Stripe uses amount in cents
            stripeRefund.put("status", "succeeded");
            stripeRefund.put("created", System.currentTimeMillis() / 1000);
            
            // Create refund record
            Refund refund = new Refund();
            refund.setOrder(payment.getOrder());
            refund.setPayment(payment);
            refund.setUser(payment.getUser());
            refund.setRefundAmount(refundAmount);
            refund.setOriginalAmount(payment.getAmount());
            refund.setGatewayRefundId((String) stripeRefund.get("id"));
            refund.setGatewayRefundStatus((String) stripeRefund.get("status"));
            refund.setStatus(Refund.RefundStatus.COMPLETED);
            refund.setCompletedAt(java.time.LocalDateTime.now());
            
            refundRepo.save(refund);
            
            // Update payment status
            if (refundAmount >= payment.getAmount()) {
                payment.markPaymentRefunded();
            } else {
                payment.markPaymentPartiallyRefunded(refundAmount);
            }
            paymentRepo.save(payment);
            
            return refund;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to process Stripe refund: " + e.getMessage(), e);
        }
    }

    // PayPal Integration
    
    /**
     * Create PayPal order
     */
    public Map<String, Object> createPayPalOrder(Long orderId, Double amount, String currency) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            // PayPal order creation logic
            Map<String, Object> payPalOrder = new HashMap<>();
            payPalOrder.put("id", "PAYPAL-" + System.currentTimeMillis());
            payPalOrder.put("status", "CREATED");
            payPalOrder.put("intent", "CAPTURE");
            
            Map<String, Object> purchaseUnit = new HashMap<>();
            purchaseUnit.put("amount", Map.of(
                "currency_code", currency,
                "value", amount.toString()
            ));
            payPalOrder.put("purchase_units", new Object[]{purchaseUnit});
            
            // Create payment record
            Payment payment = new Payment();
            payment.setOrder(order);
            payment.setUser(order.getUser());
            payment.setGateway(Payment.PaymentGateway.PAYPAL);
            payment.setMethod(Payment.PaymentMethod.PAYPAL);
            payment.setAmount(amount);
            payment.setCurrency(currency);
            payment.setGatewayOrderId((String) payPalOrder.get("id"));
            payment.setStatus(Payment.PaymentStatus.PENDING);
            
            paymentRepo.save(payment);
            
            return payPalOrder;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to create PayPal order: " + e.getMessage(), e);
        }
    }

    /**
     * Capture PayPal payment
     */
    public Payment capturePayPalPayment(String payPalOrderId, String payPalPaymentId) {
        try {
            // Find payment by gateway order ID
            Payment payment = paymentRepo.findByGatewayOrderId(payPalOrderId)
                    .orElseThrow(() -> new RuntimeException("Payment not found for PayPal order: " + payPalOrderId));
            
            // Capture payment with PayPal (implementation would use PayPal SDK)
            Map<String, Object> capturedPayment = new HashMap<>();
            capturedPayment.put("status", "COMPLETED");
            capturedPayment.put("id", payPalPaymentId);
            
            // Update payment status
            payment.setGatewayPaymentId(payPalPaymentId);
            payment.setTransactionId(payPalPaymentId);
            payment.setStatus(Payment.PaymentStatus.COMPLETED);
            payment.setCompletedAt(java.time.LocalDateTime.now());
            
            paymentRepo.save(payment);
            
            return payment;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to capture PayPal payment: " + e.getMessage(), e);
        }
    }

    /**
     * Process PayPal refund
     */
    public Refund processPayPalRefund(Long paymentId, Double refundAmount, String reason) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        try {
            // Create PayPal refund
            Map<String, Object> payPalRefund = new HashMap<>();
            payPalRefund.put("id", "PAYPAL-REFUND-" + System.currentTimeMillis());
            payPalRefund.put("status", "COMPLETED");
            
            // Create refund record
            Refund refund = new Refund();
            refund.setOrder(payment.getOrder());
            refund.setPayment(payment);
            refund.setUser(payment.getUser());
            refund.setRefundAmount(refundAmount);
            refund.setOriginalAmount(payment.getAmount());
            refund.setGatewayRefundId((String) payPalRefund.get("id"));
            refund.setGatewayRefundStatus((String) payPalRefund.get("status"));
            refund.setStatus(Refund.RefundStatus.COMPLETED);
            refund.setCompletedAt(java.time.LocalDateTime.now());
            
            refundRepo.save(refund);
            
            // Update payment status
            if (refundAmount >= payment.getAmount()) {
                payment.markPaymentRefunded();
            } else {
                payment.markPaymentPartiallyRefunded(refundAmount);
            }
            paymentRepo.save(payment);
            
            return refund;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to process PayPal refund: " + e.getMessage(), e);
        }
    }

    // Cash on Delivery
    
    /**
     * Create COD payment
     */
    public Payment createCodPayment(Long orderId, Double amount) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            // Create COD payment record
            Payment payment = new Payment();
            payment.setOrder(order);
            payment.setUser(order.getUser());
            payment.setGateway(Payment.PaymentGateway.CASH_ON_DELIVERY);
            payment.setMethod(Payment.PaymentMethod.CASH_ON_DELIVERY);
            payment.setAmount(amount);
            payment.setCurrency("USD");
            payment.setCashOnDelivery(true);
            payment.setStatus(Payment.PaymentStatus.PENDING); // Will be completed on delivery
            
            paymentRepo.save(payment);
            
            return payment;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to create COD payment: " + e.getMessage(), e);
        }
    }

    /**
     * Complete COD payment on delivery
     */
    public Payment completeCodPayment(Long paymentId) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        try {
            payment.setStatus(Payment.PaymentStatus.COMPLETED);
            payment.setTransactionId("COD-" + System.currentTimeMillis());
            payment.setCompletedAt(java.time.LocalDateTime.now());
            
            paymentRepo.save(payment);
            
            return payment;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to complete COD payment: " + e.getMessage(), e);
        }
    }

    // UPI Payments
    
    /**
     * Create UPI payment
     */
    public Map<String, Object> createUpiPayment(Long orderId, Double amount, String upiId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            // Generate UPI QR code (implementation would use UPI SDK)
            String upiUrl = "upi://pay?pa=" + upiId + "&pn=EcommerceStore&am=" + amount + "&cu=INR";
            String qrCode = generateQrCode(upiUrl);
            
            // Create payment record
            Payment payment = new Payment();
            payment.setOrder(order);
            payment.setUser(order.getUser());
            payment.setGateway(Payment.PaymentGateway.RAZORPAY); // Using Razorpay for UPI
            payment.setMethod(Payment.PaymentMethod.RAZORPAY_UPI);
            payment.setAmount(amount);
            payment.setCurrency("INR");
            payment.setUpiId(upiId);
            payment.setQrCode(qrCode);
            payment.setStatus(Payment.PaymentStatus.PENDING);
            
            paymentRepo.save(payment);
            
            Map<String, Object> upiPayment = new HashMap<>();
            upiPayment.put("paymentId", payment.getPaymentId());
            upiPayment.put("upiUrl", upiUrl);
            upiPayment.put("qrCode", qrCode);
            upiPayment.put("amount", amount);
            
            return upiPayment;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to create UPI payment: " + e.getMessage(), e);
        }
    }

    // Payment Method Detection
    
    /**
     * Detect payment method from gateway response
     */
    public Payment.PaymentMethod detectPaymentMethod(Payment.PaymentGateway gateway, Map<String, Object> gatewayResponse) {
        switch (gateway) {
            case RAZORPAY:
                return detectRazorpayPaymentMethod(gatewayResponse);
            case STRIPE:
                return detectStripePaymentMethod(gatewayResponse);
            case PAYPAL:
                return detectPayPalPaymentMethod(gatewayResponse);
            default:
                return Payment.PaymentMethod.CREDIT_CARD;
        }
    }

    private Payment.PaymentMethod detectRazorpayPaymentMethod(Map<String, Object> response) {
        String method = (String) response.get("method");
        if (method != null) {
            switch (method.toLowerCase()) {
                case "card":
                    return Payment.PaymentMethod.RAZORPAY_CARD;
                case "netbanking":
                    return Payment.PaymentMethod.RAZORPAY_NETBANKING;
                case "upi":
                    return Payment.PaymentMethod.RAZORPAY_UPI;
                case "wallet":
                    return Payment.PaymentMethod.RAZORPAY_WALLET;
                default:
                    return Payment.PaymentMethod.RAZORPAY_CARD;
            }
        }
        return Payment.PaymentMethod.RAZORPAY_CARD;
    }

    private Payment.PaymentMethod detectStripePaymentMethod(Map<String, Object> response) {
        String type = (String) response.get("type");
        if (type != null) {
            switch (type.toLowerCase()) {
                case "card":
                    return Payment.PaymentMethod.STRIPE_CARD;
                case "bank_account":
                    return Payment.PaymentMethod.STRIPE_BANK;
                default:
                    return Payment.PaymentMethod.STRIPE_CARD;
            }
        }
        return Payment.PaymentMethod.STRIPE_CARD;
    }

    private Payment.PaymentMethod detectPayPalPaymentMethod(Map<String, Object> response) {
        return Payment.PaymentMethod.PAYPAL;
    }

    // Helper Methods
    
    private boolean verifyRazorpaySignature(String orderId, String paymentId, String signature) {
        // Implementation would use Razorpay SDK to verify signature
        // For now, return true (in production, this must be properly implemented)
        return true;
    }

    private String generateQrCode(String upiUrl) {
        // Implementation would use QR code generation library
        // For now, return a placeholder
        return "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
    }

    // Payment Status Webhooks
    
    /**
     * Handle Razorpay webhook
     */
    public void handleRazorpayWebhook(Map<String, Object> webhookData) {
        String event = (String) webhookData.get("event");
        
        switch (event) {
            case "payment.captured":
                handleRazorpayPaymentCaptured(webhookData);
                break;
            case "payment.failed":
                handleRazorpayPaymentFailed(webhookData);
                break;
            case "refund.processed":
                handleRazorpayRefundProcessed(webhookData);
                break;
            default:
                // Log unknown event
                System.out.println("Unknown Razorpay webhook event: " + event);
        }
    }

    /**
     * Handle Stripe webhook
     */
    public void handleStripeWebhook(Map<String, Object> webhookData) {
        String type = (String) webhookData.get("type");
        
        switch (type) {
            case "payment_intent.succeeded":
                handleStripePaymentSucceeded(webhookData);
                break;
            case "payment_intent.payment_failed":
                handleStripePaymentFailed(webhookData);
                break;
            case "charge.dispute.created":
                handleStripeDisputeCreated(webhookData);
                break;
            default:
                // Log unknown event
                System.out.println("Unknown Stripe webhook event: " + type);
        }
    }

    /**
     * Handle PayPal webhook
     */
    public void handlePayPalWebhook(Map<String, Object> webhookData) {
        String eventType = (String) webhookData.get("event_type");
        
        switch (eventType) {
            case "PAYMENT.CAPTURE.COMPLETED":
                handlePayPalPaymentCompleted(webhookData);
                break;
            case "PAYMENT.CAPTURE.DENIED":
                handlePayPalPaymentDenied(webhookData);
                break;
            default:
                // Log unknown event
                System.out.println("Unknown PayPal webhook event: " + eventType);
        }
    }

    // Webhook Handlers
    
    private void handleRazorpayPaymentCaptured(Map<String, Object> data) {
        Map<String, Object> payment = (Map<String, Object>) data.get("payload").toString().contains("payment") ? 
            (Map<String, Object>) data.get("payment") : null;
        
        if (payment != null) {
            String paymentId = (String) payment.get("id");
            String orderId = (String) payment.get("order_id");
            String status = (String) payment.get("status");
            
            Payment paymentRecord = paymentRepo.findByGatewayPaymentId(paymentId).orElse(null);
            if (paymentRecord != null && "captured".equals(status)) {
                paymentRecord.setStatus(Payment.PaymentStatus.COMPLETED);
                paymentRecord.setCompletedAt(java.time.LocalDateTime.now());
                paymentRepo.save(paymentRecord);
            }
        }
    }

    private void handleRazorpayPaymentFailed(Map<String, Object> data) {
        // Implementation for handling failed Razorpay payments
    }

    private void handleRazorpayRefundProcessed(Map<String, Object> data) {
        // Implementation for handling Razorpay refunds
    }

    private void handleStripePaymentSucceeded(Map<String, Object> data) {
        // Implementation for handling successful Stripe payments
    }

    private void handleStripePaymentFailed(Map<String, Object> data) {
        // Implementation for handling failed Stripe payments
    }

    private void handleStripeDisputeCreated(Map<String, Object> data) {
        // Implementation for handling Stripe disputes
    }

    private void handlePayPalPaymentCompleted(Map<String, Object> data) {
        // Implementation for handling completed PayPal payments
    }

    private void handlePayPalPaymentDenied(Map<String, Object> data) {
        // Implementation for handling denied PayPal payments
    }

    // Utility Methods
    
    public Map<String, Object> getPaymentMethods() {
        Map<String, Object> methods = new HashMap<>();
        methods.put("razorpay", new String[]{"card", "netbanking", "upi", "wallet"});
        methods.put("stripe", new String[]{"card", "bank_account"});
        methods.put("paypal", new String[]{"paypal"});
        methods.put("cod", new String[]{"cash_on_delivery"});
        methods.put("upi", new String[]{"upi"});
        return methods;
    }

    public boolean isPaymentGatewayAvailable(Payment.PaymentGateway gateway) {
        // Check if payment gateway is available
        // In production, this would check API keys, service health, etc.
        return true;
    }

    public Map<String, Object> getGatewaySettings(Payment.PaymentGateway gateway) {
        Map<String, Object> settings = new HashMap<>();
        
        switch (gateway) {
            case RAZORPAY:
                settings.put("supportedMethods", new String[]{"card", "netbanking", "upi", "wallet"});
                settings.put("minAmount", 1.0);
                settings.put("maxAmount", 100000.0);
                settings.put("currencies", new String[]{"INR", "USD"});
                break;
            case STRIPE:
                settings.put("supportedMethods", new String[]{"card", "bank_account"});
                settings.put("minAmount", 0.50);
                settings.put("maxAmount", 999999.99);
                settings.put("currencies", new String[]{"USD", "EUR", "GBP"});
                break;
            case PAYPAL:
                settings.put("supportedMethods", new String[]{"paypal"});
                settings.put("minAmount", 1.0);
                settings.put("maxAmount", 10000.0);
                settings.put("currencies", new String[]{"USD", "EUR", "GBP"});
                break;
            case CASH_ON_DELIVERY:
                settings.put("supportedMethods", new String[]{"cash_on_delivery"});
                settings.put("minAmount", 0.0);
                settings.put("maxAmount", 50000.0);
                settings.put("currencies", new String[]{"USD", "INR"});
                break;
        }
        
        return settings;
    }
}
