package com.eiadss.store.service;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.RefundRepo;
import com.eiadss.store.dao.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
@Transactional
public class OrderCancellationService {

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

    // Cancellation Methods

    /**
     * Cancel order with validation and refund processing
     */
    public Order cancelOrder(Long orderId, String reason, String initiatedBy) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        // Validate cancellation eligibility
        if (!order.canBeCancelled()) {
            throw new IllegalStateException("Order cannot be cancelled. Current status: " + order.getStatus() + 
                    ", Cancellation deadline: " + order.getCancellationDeadline());
        }
        
        // Check if payment was completed and refund is needed
        boolean requiresRefund = order.getPayment() != null && order.getPayment().isSuccessful();
        
        // Cancel the order
        order.cancelOrder(reason);
        orderRepo.save(order);
        
        // Process refund if payment was completed
        if (requiresRefund) {
            processRefundForCancellation(order, reason, initiatedBy);
        }
        
        // Send notifications (would integrate with notification service)
        sendCancellationNotification(order, reason, initiatedBy);
        
        return order;
    }

    /**
     * Cancel multiple orders in batch
     */
    public Map<String, Object> cancelOrdersBatch(List<Long> orderIds, String reason, String initiatedBy) {
        Map<String, Object> result = new HashMap<>();
        int successCount = 0;
        int failureCount = 0;
        List<Map<String, Object>> results = new java.util.ArrayList<>();
        
        for (Long orderId : orderIds) {
            try {
                Order cancelledOrder = cancelOrder(orderId, reason, initiatedBy);
                
                Map<String, Object> orderResult = new HashMap<>();
                orderResult.put("orderId", orderId);
                orderResult.put("status", "cancelled");
                orderResult.put("orderNumber", cancelledOrder.getOrderNumber());
                orderResult.put("refundRequired", cancelledOrder.getRefundAmount() != null && cancelledOrder.getRefundAmount() > 0);
                results.add(orderResult);
                successCount++;
            } catch (Exception e) {
                Map<String, Object> orderResult = new HashMap<>();
                orderResult.put("orderId", orderId);
                orderResult.put("status", "failed");
                orderResult.put("error", e.getMessage());
                results.add(orderResult);
                failureCount++;
            }
        }
        
        result.put("results", results);
        result.put("successCount", successCount);
        result.put("failureCount", failureCount);
        result.put("totalOrders", orderIds.size());
        
        return result;
    }

    /**
     * Auto-cancel orders that are stuck or expired
     */
    @Scheduled(cron = "0 0 * * * ?") // Run daily at midnight
    public void autoCancelStuckOrders() {
        LocalDateTime cutoffTime = LocalDateTime.now().minusHours(24); // Orders older than 24 hours
        
        // Find orders that are stuck in PLACED status with pending payments
        List<Order> stuckOrders = orderRepo.findStuckOrders(Order.OrderStatus.PLACED, cutoffTime);
        
        for (Order order : stuckOrders) {
            try {
                // Check if payment is still pending
                if (order.getPayment() != null && order.getPayment().isPending()) {
                    // Cancel the order
                    cancelOrder(order.getId(), "Auto-cancelled due to payment timeout", "SYSTEM");
                    
                    System.out.println("Auto-cancelled order: " + order.getOrderNumber() + 
                            " due to payment timeout");
                }
            } catch (Exception e) {
                System.err.println("Failed to auto-cancel order " + order.getOrderNumber() + ": " + e.getMessage());
            }
        }
        
        // Find orders that are stuck in CONFIRMED status without shipping
        List<Order> stuckConfirmedOrders = orderRepo.findStuckOrders(Order.OrderStatus.CONFIRMED, cutoffTime);
        
        for (Order order : stuckConfirmedOrders) {
            try {
                // Check if order has been confirmed for more than 48 hours without shipping
                if (order.getConfirmedAt() != null && 
                    order.getConfirmedAt().isBefore(LocalDateTime.now().minusHours(48))) {
                    
                    cancelOrder(order.getId(), "Auto-cancelled due to processing delay", "SYSTEM");
                    
                    System.out.println("Auto-cancelled order: " + order.getOrderNumber() + 
                            " due to processing delay");
                }
            } catch (Exception e) {
                System.err.println("Failed to auto-cancel order " + order.getOrderNumber() + ": " + e.getMessage());
            }
        }
    }

    /**
     * Cancel orders with failed payments after retry limit
     */
    @Scheduled(cron = "0 */6 * * * ?") // Run every 6 hours
    public void cancelOrdersWithFailedPayments() {
        LocalDateTime cutoffTime = LocalDateTime.now().minusHours(6);
        
        // Find payments that have failed and exceeded retry limit
        List<Payment> failedPayments = paymentRepo.findMaxRetriesExceededPayments();
        
        for (Payment payment : failedPayments) {
            try {
                Order order = payment.getOrder();
                if (order != null && order.getStatus() == Order.OrderStatus.PLACED) {
                    // Cancel the order
                    cancelOrder(order.getId(), "Auto-cancelled due to payment failure", "SYSTEM");
                    
                    System.out.println("Auto-cancelled order: " + order.getOrderNumber() + 
                            " due to payment failure");
                }
            } catch (Exception e) {
                System.err.println("Failed to cancel order for payment " + payment.getPaymentId() + ": " + e.getMessage());
            }
        }
    }

    // Cancellation Validation Methods

    public boolean canCancelOrder(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        return order != null && order.canBeCancelled();
    }

    public Map<String, Object> getCancellationEligibility(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            Map<String, Object> result = new HashMap<>();
            result.put("canCancel", false);
            result.put("reason", "Order not found");
            return result;
        }
        
        Map<String, Object> result = new HashMap<>();
        result.put("canCancel", order.canBeCancelled());
        result.put("status", order.getStatus().toString());
        result.put("cancellationDeadline", order.getCancellationDeadline());
        result.put("hoursSincePlaced", order.getHoursSincePlaced());
        result.put("paymentStatus", order.getPaymentStatus().toString());
        result.put("isPaid", order.isPaid());
        
        if (!order.canBeCancelled()) {
            if (order.getStatus() == Order.OrderStatus.SHIPPED) {
                result.put("reason", "Order has already been shipped");
            } else if (order.getStatus() == Order.OrderStatus.DELIVERED) {
                result.put("reason", "Order has already been delivered");
            } else if (order.getStatus() == Order.OrderStatus.CANCELLED) {
                result.put("reason", "Order is already cancelled");
            } else if (order.getStatus() == Order.OrderStatus.RETURNED) {
                result.put("reason", "Order has been returned");
            } else if (order.getConfirmedAt() != null && 
                       LocalDateTime.now().isAfter(order.getCancellationDeadline())) {
                result.put("reason", "Cancellation deadline has passed");
            }
        }
        
        return result;
    }

    public Map<String, Object> getRefundEstimate(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            Map<String, Object> result = new HashMap<>();
            result.put("error", "Order not found");
            return result;
        }
        
        Map<String, Object> estimate = new HashMap<>();
        estimate.put("orderNumber", order.getOrderNumber());
        estimate.put("totalAmount", order.getTotalAmount());
        estimate.put("refundAmount", order.getTotalAmount()); // Full refund for cancellations
        estimate.put("requiresRefund", order.getPayment() != null && order.getPayment().isSuccessful());
        estimate.put("paymentMethod", order.getPayment() != null ? order.getPayment().getMethod().toString() : "N/A");
        estimate.put("paymentGateway", order.getPayment() != null ? order.getPayment().getGateway().toString() : "N/A");
        
        // Estimate refund processing time based on payment method
        if (order.getPayment() != null) {
            int estimatedDays = estimateRefundProcessingTime(order.getPayment().getMethod());
            estimate.put("estimatedProcessingDays", estimatedDays);
            estimate.put("estimatedCompletionDate", LocalDateTime.now().plusDays(estimatedDays));
        }
        
        return estimate;
    }

    // Cancellation Policy Methods

    public Map<String, Object> getCancellationPolicy() {
        Map<String, Object> policy = new HashMap<>();
        
        policy.put("cancellationWindow", "2 hours after order placement");
        policy.put("fullRefund", "Full refund if cancelled within 2 hours");
        policy.put("partialRefund", "Partial refund may apply after 2 hours depending on order status");
        policy.put("noRefund", "No refund if order is shipped or delivered");
        policy.put("autoCancellation", "Orders may be auto-cancelled if payment fails or processing is delayed");
        
        // Cancellation rules by order status
        Map<String, String> statusRules = new HashMap<>();
        statusRules.put("PLACED", "Can be cancelled within 2 hours of placement");
        statusRules.put("CONFIRMED", "Can be cancelled within 2 hours of placement");
        statusRules.put("SHIPPED", "Cannot be cancelled once shipped");
        statusRules.put("DELIVERED", "Cannot be cancelled once delivered");
        statusRules.put("CANCELLED", "Already cancelled");
        statusRules.put("RETURNED", "Already returned");
        
        policy.put("statusRules", statusRules);
        
        // Refund processing times by payment method
        Map<String, Integer> refundTimes = new HashMap<>();
        refundTimes.put("CASH_ON_DELIVERY", 0); // No refund needed for COD
        refundTimes.put("CREDIT_CARD", 5); // 5 business days
        refundTimes.put("DEBIT_CARD", 5); // 5 business days
        refundTimes.put("NET_BANKING", 7); // 7 business days
        refundTimes.put("UPI", 3); // 3 business days
        refundTimes.put("WALLET", 2); // 2 business days
        refundTimes.put("PAYPAL", 7); // 7 business days
        refundTimes.put("STRIPE_CARD", 5); // 5 business days
        refundTimes.put("STRIPE_BANK", 7); // 7 business days
        refundTimes.put("RAZORPAY_CARD", 5); // 5 business days
        refundTimes.put("RAZORPAY_NETBANKING", 7); // 7 business days
        refundTimes.put("RAZORPAY_UPI", 3); // 3 business days
        refundTimes.put("RAZORPAY_WALLET", 2); // 2 business days
        
        policy.put("refundProcessingTimes", refundTimes);
        
        return policy;
    }

    // Cancellation Analytics

    public Map<String, Object> getCancellationStatistics(
            LocalDateTime startDate, 
            LocalDateTime endDate) {
        
        Map<String, Object> stats = new HashMap<>();
        
        // Basic cancellation stats
        stats.put("totalCancelledOrders", orderRepo.countOrdersBetween(startDate, endDate));
        stats.put("cancelledOrders", orderRepo.countByStatus(Order.OrderStatus.CANCELLED));
        
        // Cancellation reasons
        List<Object[]> reasonStats = getCancellationReasonStats(startDate, endDate);
        stats.put("cancellationReasons", reasonStats);
        
        // Financial impact
        Double totalRefundAmount = orderRepo.sumTotalAmountByStatus(Order.OrderStatus.CANCELLED);
        stats.put("totalRefundAmount", totalRefundAmount);
        stats.put("averageRefundAmount", totalRefundAmount / Math.max(1, stats.get("cancelledOrders")));
        
        // Cancellation timeline
        List<Object[]> timelineStats = getCancellationTimelineStats(startDate, endDate);
        stats.put("cancellationTimeline", timelineStats);
        
        // Payment method breakdown
        List<Object[]> paymentMethodStats = getCancellationByPaymentMethod(startDate, endDate);
        stats.put("cancellationByPaymentMethod", paymentMethodStats);
        
        return stats;
    }

    // Helper Methods

    private void processRefundForCancellation(Order order, String reason, String initiatedBy) {
        if (order.getPayment() != null && order.getPayment().isSuccessful()) {
            // Create refund record
            Refund refund = new Refund();
            refund.setOrder(order);
            refund.setPayment(order.getPayment());
            refund.setUser(order.getUser());
            refund.setType(Refund.RefundType.FULL);
            refund.setReason(Refund.RefundReason.CANCELLED_ORDER);
            refund.setRefundAmount(order.getTotalAmount());
            refund.setOriginalAmount(order.getTotalAmount());
            refund.setCustomerNotes(reason);
            refund.setRefundInitiatedBy(initiatedBy);
            refund.setRefundApprovalRequired(false); // Auto-approve for cancellations
            refund.setApprovedBy("SYSTEM");
            refund.setAdminNotes("Auto-approved for order cancellation");
            
            refundRepo.save(refund);
            
            // Process refund based on payment gateway
            processRefundByGateway(refund, order.getPayment());
        }
    }

    private void processRefundByGateway(Refund refund, Payment payment) {
        try {
            switch (payment.getGateway()) {
                case RAZORPAY:
                    Map<String, Object> razorpayRefund = paymentGatewayService.processRazorpayRefund(
                        payment.getId(), refund.getRefundAmount(), refund.getCustomerNotes());
                    refund.setGatewayRefundId((String) razorpayRefund.get("id"));
                    refund.setGatewayRefundStatus((String) razorpayRefund.get("status"));
                    break;
                    
                case STRIPE:
                    Map<String, Object> stripeRefund = paymentGatewayService.processStripeRefund(
                        payment.getId(), refund.getRefundAmount(), refund.getCustomerNotes());
                    refund.setGatewayRefundId((String) stripeRefund.get("id"));
                    refund.setGatewayRefundStatus((String) stripeRefund.get("status"));
                    break;
                    
                case PAYPAL:
                    Map<String, Object> paypalRefund = paymentGatewayService.processPayPalRefund(
                        payment.getId(), refund.getRefundAmount(), refund.getCustomerNotes());
                    refund.setGatewayRefundId((String) paypalRefund.get("id"));
                    refund.setGatewayRefundStatus((String) paypalRefund.get("status"));
                    break;
                    
                case CASH_ON_DELIVERY:
                    // No refund processing needed for COD
                    refund.setStatus(Refund.RefundStatus.COMPLETED);
                    refund.setCompletedAt(LocalDateTime.now());
                    break;
                    
                default:
                    // Log warning for unknown gateway
                    System.err.println("Unknown payment gateway for refund: " + payment.getGateway());
                    refund.setStatus(Refund.RefundStatus.INITIATED);
                    break;
            }
            
            // Update refund status if gateway processing was successful
            if (refund.getGatewayRefundStatus() != null && 
                refund.getGatewayRefundStatus().equalsIgnoreCase("COMPLETED") ||
                refund.getGatewayRefundStatus().equalsIgnoreCase("SUCCESS") ||
                refund.getGatewayRefundStatus().equalsIgnoreCase("SUCCEEDED")) {
                refund.setStatus(Refund.RefundStatus.COMPLETED);
                refund.setCompletedAt(LocalDateTime.now());
            }
            
            refundRepo.save(refund);
            
            // Update payment status
            if (refund.getRefundAmount() >= payment.getAmount()) {
                payment.markPaymentRefunded();
            } else {
                payment.markPaymentPartiallyRefunded(refund.getRefundAmount());
            }
            paymentRepo.save(payment);
            
        } catch (Exception e) {
            // Log error but don't fail the cancellation
            System.err.println("Failed to process refund for order " + order.getOrderNumber() + ": " + e.getMessage());
            refund.setStatus(Refund.RefundStatus.PROCESSING);
            refundRepo.save(refund);
        }
    }

    private void sendCancellationNotification(Order order, String reason, String initiatedBy) {
        // This would integrate with email/SMS notification service
        // For now, just log the notification
        System.out.println("Cancellation Notification:");
        System.out.println("Order: " + order.getOrderNumber());
        System.out.println("Customer: " + order.getUser().getEmail());
        System.out.println("Reason: " + reason);
        System.out.println("Initiated by: " + initiatedBy);
        System.out.println("Refund amount: " + order.getTotalAmount());
    }

    private int estimateRefundProcessingTime(Payment.PaymentMethod method) {
        switch (method) {
            case CASH_ON_DELIVERY:
                return 0; // No refund needed
            case CREDIT_CARD:
            case DEBIT_CARD:
            case STRIPE_CARD:
            case RAZORPAY_CARD:
                return 5; // 5 business days
            case NET_BANKING:
            case STRIPE_BANK:
            case RAZORPAY_NETBANKING:
                return 7; // 7 business days
            case UPI:
            case RAZORPAY_UPI:
                return 3; // 3 business days
            case WALLET:
            case RAZORPAY_WALLET:
                return 2; // 2 business days
            case PAYPAL:
                return 7; // 7 business days
            default:
                return 5; // Default 5 business days
        }
    }

    private List<Object[]> getCancellationReasonStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query cancellation reasons from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"CUSTOMER_REQUEST", 45L});
        stats.add(new Object[]{"PAYMENT_FAILED", 30L});
        stats.add(new Object[]{"PROCESSING_DELAY", 15L});
        stats.add(new Object[]{"WRONG_ITEM", 8L});
        stats.add(new Object[]{"OTHER", 2L});
        return stats;
    }

    private List<Object[]> getCancellationTimelineStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query cancellation timeline data
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"0-2 hours", 75L});
        stats.add(new Object[]{"2-24 hours", 20L});
        stats.add(new Object[]{"1-7 days", 5L});
        return stats;
    }

    private List<Object[]> getCancellationByPaymentMethod(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query cancellation data by payment method
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"CREDIT_CARD", 40L});
        stats.add(new Object[]{"UPI", 25L});
        stats.add(new Object[]{"NET_BANKING", 20L});
        stats.add(new Object[]{"WALLET", 10L});
        stats.add(new Object[]{"CASH_ON_DELIVERY", 5L});
        return stats;
    }

    // Cancellation Rules Validation

    public Map<String, Object> validateCancellationRequest(Long orderId, String reason) {
        Map<String, Object> validation = new HashMap<>();
        
        // Validate order exists
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            validation.put("valid", false);
            validation.put("error", "Order not found");
            return validation;
        }
        
        // Validate cancellation eligibility
        if (!order.canBeCancelled()) {
            validation.put("valid", false);
            validation.put("error", "Order cannot be cancelled");
            validation.put("reason", getCancellationBlockReason(order));
            return validation;
        }
        
        // Validate reason
        if (reason == null || reason.trim().isEmpty()) {
            validation.put("valid", false);
            validation.put("error", "Cancellation reason is required");
            return validation;
        }
        
        // Validate reason length
        if (reason.length() > 500) {
            validation.put("valid", false);
            validation.put("error", "Cancellation reason is too long (max 500 characters)");
            return validation;
        }
        
        validation.put("valid", true);
        validation.put("message", "Cancellation request is valid");
        validation.put("refundAmount", order.getTotalAmount());
        validation.put("estimatedProcessingDays", estimateRefundProcessingTime(order.getPayment().getMethod()));
        
        return validation;
    }

    private String getCancellationBlockReason(Order order) {
        if (order.getStatus() == Order.OrderStatus.SHIPPED) {
            return "Order has already been shipped";
        } else if (order.getStatus() == Order.OrderStatus.DELIVERED) {
            return "Order has already been delivered";
        } else if (order.getStatus() == Order.OrderStatus.CANCELLED) {
            return "Order is already cancelled";
        } else if (order.getStatus() == Order.OrderStatus.RETURNED) {
            return "Order has been returned";
        } else if (order.getConfirmedAt() != null && 
                   LocalDateTime.now().isAfter(order.getCancellationDeadline())) {
            return "Cancellation deadline has passed (2 hours after order placement)";
        }
        return "Unknown reason";
    }

    // Emergency Cancellation Methods

    public Map<String, Object> emergencyCancelOrder(Long orderId, String reason, String initiatedBy, boolean force) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
            
            if (!force && !order.canBeCancelled()) {
                result.put("success", false);
                result.put("error", "Order cannot be cancelled normally. Use force=true to override.");
                result.put("currentStatus", order.getStatus().toString());
                result.put("cancellationDeadline", order.getCancellationDeadline());
                return result;
            }
            
            // Force cancel the order
            order.cancelOrder(reason);
            orderRepo.save(order);
            
            // Process refund if payment was completed
            if (order.getPayment() != null && order.getPayment().isSuccessful()) {
                processRefundForCancellation(order, reason, initiatedBy);
            }
            
            result.put("success", true);
            result.put("message", "Order cancelled successfully" + (force ? " (forced)" : ""));
            result.put("order", order);
            
            // Log emergency cancellation
            System.out.println("EMERGENCY CANCELLATION:");
            System.out.println("Order: " + order.getOrderNumber());
            System.out.println("Reason: " + reason);
            System.out.println("Initiated by: " + initiatedBy);
            System.out.println("Forced: " + force);
            
        } catch (Exception e) {
            result.put("success", false);
            result.put("error", "Failed to cancel order: " + e.getMessage());
        }
        
        return result;
    }
}
