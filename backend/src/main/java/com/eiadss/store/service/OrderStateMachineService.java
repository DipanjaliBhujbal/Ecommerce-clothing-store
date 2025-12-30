package com.eiadss.store.service;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.dao.OrderRepo;
import com.eiadss.store.dao.PaymentRepo;
import com.eiadss.store.dao.RefundRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
@Transactional
public class OrderStateMachineService {

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private PaymentRepo paymentRepo;

    @Autowired
    private RefundRepo refundRepo;

    // Order State Transitions
    
    /**
     * Confirm order after successful payment
     */
    public Order confirmOrder(Long orderId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        if (!order.canBeConfirmed()) {
            throw new IllegalStateException("Order cannot be confirmed. Current status: " + order.getStatus() + 
                    ", Payment status: " + order.getPaymentStatus());
        }
        
        order.confirmOrder();
        orderRepo.save(order);
        
        // Trigger order confirmation events
        triggerOrderConfirmedEvent(order);
        
        return order;
    }

    /**
     * Ship order with tracking information
     */
    public Order shipOrder(Long orderId, String trackingNumber, String courierName) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        if (!order.canBeShipped()) {
            throw new IllegalStateException("Order cannot be shipped. Current status: " + order.getStatus());
        }
        
        order.shipOrder(trackingNumber, courierName);
        orderRepo.save(order);
        
        // Trigger order shipped events
        triggerOrderShippedEvent(order);
        
        return order;
    }

    /**
     * Mark order as delivered
     */
    public Order deliverOrder(Long orderId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        if (!order.canBeDelivered()) {
            throw new IllegalStateException("Order cannot be delivered. Current status: " + order.getStatus());
        }
        
        order.deliverOrder();
        orderRepo.save(order);
        
        // Trigger order delivered events
        triggerOrderDeliveredEvent(order);
        
        return order;
    }

    /**
     * Cancel order with reason
     */
    public Order cancelOrder(Long orderId, String reason, String initiatedBy) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        if (!order.canBeCancelled()) {
            throw new IllegalStateException("Order cannot be cancelled. Current status: " + order.getStatus());
        }
        
        order.cancelOrder(reason);
        orderRepo.save(order);
        
        // Process refund if payment was completed
        if (order.getPayment() != null && order.getPayment().isSuccessful()) {
            processRefundForCancellation(order, reason, initiatedBy);
        }
        
        // Trigger order cancelled events
        triggerOrderCancelledEvent(order);
        
        return order;
    }

    /**
     * Process order return
     */
    public Order returnOrder(Long orderId, String reason, String initiatedBy) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        if (!order.canBeReturned()) {
            throw new IllegalStateException("Order cannot be returned. Current status: " + order.getStatus());
        }
        
        order.returnOrder(reason);
        orderRepo.save(order);
        
        // Process refund
        processRefundForReturn(order, reason, initiatedBy);
        
        // Trigger order returned events
        triggerOrderReturnedEvent(order);
        
        return order;
    }

    // Payment State Transitions
    
    /**
     * Mark payment as completed
     */
    public Payment completePayment(Long paymentId, String transactionId, String gatewayResponse) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        payment.markCompleted(transactionId, gatewayResponse);
        paymentRepo.save(payment);
        
        // Update order payment status
        Order order = payment.getOrder();
        if (order != null) {
            order.markPaymentCompleted();
            orderRepo.save(order);
            
            // Auto-confirm order if payment is completed
            if (order.canBeConfirmed()) {
                confirmOrder(order.getId());
            }
        }
        
        // Trigger payment completed events
        triggerPaymentCompletedEvent(payment);
        
        return payment;
    }

    /**
     * Mark payment as failed
     */
    public Payment failPayment(Long paymentId, String failureReason, String failureCode, String gatewayResponse) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        payment.markFailed(failureReason, failureCode, gatewayResponse);
        paymentRepo.save(payment);
        
        // Update order payment status
        Order order = payment.getOrder();
        if (order != null) {
            order.markPaymentFailed(failureReason);
            orderRepo.save(order);
        }
        
        // Trigger payment failed events
        triggerPaymentFailedEvent(payment);
        
        return payment;
    }

    /**
     * Retry failed payment
     */
    public Payment retryPayment(Long paymentId) {
        Payment payment = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + paymentId));
        
        if (!payment.canBeRetried()) {
            throw new IllegalStateException("Payment cannot be retried. Status: " + payment.getStatus() + 
                    ", Retry count: " + payment.getRetryCount() + "/" + payment.getMaxRetries());
        }
        
        payment.resetForRetry();
        paymentRepo.save(payment);
        
        // Trigger payment retry event
        triggerPaymentRetryEvent(payment);
        
        return payment;
    }

    // Refund State Transitions
    
    /**
     * Approve refund
     */
    public Refund approveRefund(Long refundId, String approvedBy, String adminNotes) {
        Refund refund = refundRepo.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found: " + refundId));
        
        if (!refund.canBeApproved()) {
            throw new IllegalStateException("Refund cannot be approved. Current status: " + refund.getStatus());
        }
        
        refund.approveRefund(approvedBy, adminNotes);
        refundRepo.save(refund);
        
        // Trigger refund approved events
        triggerRefundApprovedEvent(refund);
        
        return refund;
    }

    /**
     * Process refund
     */
    public Refund processRefund(Long refundId, String gatewayRefundId, String gatewayResponse) {
        Refund refund = refundRepo.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found: " + refundId));
        
        if (!refund.canBeProcessed()) {
            throw new IllegalStateException("Refund cannot be processed. Current status: " + refund.getStatus());
        }
        
        refund.processRefund(gatewayRefundId, gatewayResponse);
        refundRepo.save(refund);
        
        // Update payment refund status
        Payment payment = refund.getPayment();
        if (payment != null) {
            payment.markRefunded(refund.getRefundAmount(), refund.getRefundReason(), gatewayRefundId);
            paymentRepo.save(payment);
        }
        
        // Trigger refund processed events
        triggerRefundProcessedEvent(refund);
        
        return refund;
    }

    /**
     * Complete refund
     */
    public Refund completeRefund(Long refundId, String gatewayRefundStatus) {
        Refund refund = refundRepo.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found: " + refundId));
        
        if (!refund.canBeCompleted()) {
            throw new IllegalStateException("Refund cannot be completed. Current status: " + refund.getStatus());
        }
        
        refund.completeRefund(gatewayRefundStatus);
        refundRepo.save(refund);
        
        // Update payment status
        Payment payment = refund.getPayment();
        if (payment != null) {
            if (refund.getRefundAmount() >= payment.getAmount()) {
                payment.markPaymentRefunded();
            } else {
                payment.markPaymentPartiallyRefunded(refund.getRefundAmount());
            }
            paymentRepo.save(payment);
        }
        
        // Trigger refund completed events
        triggerRefundCompletedEvent(refund);
        
        return refund;
    }

    /**
     * Reject refund
     */
    public Refund rejectRefund(Long refundId, String rejectionReason, String adminNotes) {
        Refund refund = refundRepo.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found: " + refundId));
        
        if (!refund.canBeRejected()) {
            throw new IllegalStateException("Refund cannot be rejected. Current status: " + refund.getStatus());
        }
        
        refund.rejectRefund(rejectionReason, adminNotes);
        refundRepo.save(refund);
        
        // Trigger refund rejected events
        triggerRefundRejectedEvent(refund);
        
        return refund;
    }

    // Batch Processing Methods
    
    /**
     * Process orders ready for confirmation
     */
    @Transactional
    public int processOrdersForConfirmation() {
        List<Order> ordersToConfirm = orderRepo.findPaidOrdersToConfirm(
                Payment.PaymentStatus.COMPLETED, 
                Order.OrderStatus.PLACED
        );
        
        int processedCount = 0;
        for (Order order : ordersToConfirm) {
            try {
                confirmOrder(order.getId());
                processedCount++;
            } catch (Exception e) {
                // Log error and continue with next order
                System.err.println("Failed to confirm order " + order.getId() + ": " + e.getMessage());
            }
        }
        
        return processedCount;
    }

    /**
     * Process orders ready for shipping
     */
    @Transactional
    public int processOrdersForShipping() {
        List<Order> ordersToShip = orderRepo.findConfirmedOrdersToShip(
                Order.OrderStatus.CONFIRMED, 
                Order.FulfillmentStatus.PROCESSING
        );
        
        int processedCount = 0;
        for (Order order : ordersToShip) {
            try {
                // This would typically integrate with shipping system
                // For now, just mark as ready for shipping
                processedCount++;
            } catch (Exception e) {
                System.err.println("Failed to process order for shipping " + order.getId() + ": " + e.getMessage());
            }
        }
        
        return processedCount;
    }

    /**
     * Process failed payments for retry
     */
    @Transactional
    public int processFailedPaymentsForRetry() {
        List<Payment> paymentsToRetry = paymentRepo.findPaymentsReadyForRetry(
                Payment.PaymentStatus.FAILED, 
                LocalDateTime.now()
        );
        
        int processedCount = 0;
        for (Payment payment : paymentsToRetry) {
            try {
                retryPayment(payment.getId());
                processedCount++;
            } catch (Exception e) {
                System.err.println("Failed to retry payment " + payment.getId() + ": " + e.getMessage());
            }
        }
        
        return processedCount;
    }

    /**
     * Process refunds ready for processing
     */
    @Transactional
    public int processRefundsForProcessing() {
        List<Refund> refundsToProcess = refundRepo.findRefundsReadyForProcessing();
        
        int processedCount = 0;
        for (Refund refund : refundsToProcess) {
            try {
                // This would typically integrate with payment gateway
                // For now, just mark as processing
                processedCount++;
            } catch (Exception e) {
                System.err.println("Failed to process refund " + refund.getId() + ": " + e.getMessage());
            }
        }
        
        return processedCount;
    }

    // Validation Methods
    
    /**
     * Validate order state transition
     */
    public boolean validateOrderTransition(Long orderId, Order.OrderStatus fromStatus, Order.OrderStatus toStatus) {
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) return false;
        
        return isValidOrderTransition(fromStatus, toStatus);
    }

    /**
     * Validate payment state transition
     */
    public boolean validatePaymentTransition(Long paymentId, Payment.PaymentStatus fromStatus, Payment.PaymentStatus toStatus) {
        Payment payment = paymentRepo.findById(paymentId).orElse(null);
        if (payment == null) return false;
        
        return isValidPaymentTransition(fromStatus, toStatus);
    }

    /**
     * Validate refund state transition
     */
    public boolean validateRefundTransition(Long refundId, Refund.RefundStatus fromStatus, Refund.RefundStatus toStatus) {
        Refund refund = refundRepo.findById(refundId).orElse(null);
        if (refund == null) return false;
        
        return isValidRefundTransition(fromStatus, toStatus);
    }

    // Helper Methods
    
    private void processRefundForCancellation(Order order, String reason, String initiatedBy) {
        if (order.getPayment() != null) {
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
            
            // Auto-process the refund
            processRefund(refund.getId(), "AUTO-REFUND-" + refund.getId(), "Auto-processed for cancellation");
        }
    }

    private void processRefundForReturn(Order order, String reason, String initiatedBy) {
        if (order.getPayment() != null) {
            Refund refund = new Refund();
            refund.setOrder(order);
            refund.setPayment(order.getPayment());
            refund.setUser(order.getUser());
            refund.setType(Refund.RefundType.FULL);
            refund.setReason(Refund.RefundReason.CUSTOMER_REQUEST);
            refund.setRefundAmount(order.getTotalAmount());
            refund.setOriginalAmount(order.getTotalAmount());
            refund.setCustomerNotes(reason);
            refund.setRefundInitiatedBy(initiatedBy);
            refund.setRefundApprovalRequired(true); // Require approval for returns
            refund.setImagesReceived(false);
            refund.setItemReceived(false);
            refund.setQualityCheckPassed(false);
            
            refundRepo.save(refund);
        }
    }

    private boolean isValidOrderTransition(Order.OrderStatus fromStatus, Order.OrderStatus toStatus) {
        switch (fromStatus) {
            case PLACED:
                return toStatus == Order.OrderStatus.CONFIRMED || toStatus == Order.OrderStatus.CANCELLED;
            case CONFIRMED:
                return toStatus == Order.OrderStatus.SHIPPED || toStatus == Order.OrderStatus.CANCELLED;
            case SHIPPED:
                return toStatus == Order.OrderStatus.DELIVERED;
            case DELIVERED:
                return toStatus == Order.OrderStatus.RETURNED;
            case CANCELLED:
            case RETURNED:
                return false; // Terminal states
            default:
                return false;
        }
    }

    private boolean isValidPaymentTransition(Payment.PaymentStatus fromStatus, Payment.PaymentStatus toStatus) {
        switch (fromStatus) {
            case PENDING:
                return toStatus == Payment.PaymentStatus.PROCESSING || toStatus == Payment.PaymentStatus.COMPLETED || toStatus == Payment.PaymentStatus.FAILED;
            case PROCESSING:
                return toStatus == Payment.PaymentStatus.COMPLETED || toStatus == Payment.PaymentStatus.FAILED;
            case COMPLETED:
                return toStatus == Payment.PaymentStatus.REFUNDED || toStatus == Payment.PaymentStatus.PARTIALLY_REFUNDED;
            case FAILED:
                return toStatus == Payment.PaymentStatus.PENDING; // For retry
            case REFUNDED:
            case PARTIALLY_REFUNDED:
                return false; // Terminal states
            default:
                return false;
        }
    }

    private boolean isValidRefundTransition(Refund.RefundStatus fromStatus, Refund.RefundStatus toStatus) {
        switch (fromStatus) {
            case INITIATED:
                return toStatus == Refund.RefundStatus.APPROVED || toStatus == Refund.RefundStatus.REJECTED || toStatus == Refund.RefundStatus.CANCELLED;
            case APPROVED:
                return toStatus == Refund.RefundStatus.PROCESSING || toStatus == Refund.RefundStatus.CANCELLED;
            case PROCESSING:
                return toStatus == Refund.RefundStatus.COMPLETED;
            case COMPLETED:
            case REJECTED:
            case CANCELLED:
                return false; // Terminal states
            default:
                return false;
        }
    }

    // Event Triggers (These would typically be implemented as Spring Events or Message Queue events)
    
    private void triggerOrderConfirmedEvent(Order order) {
        // Implementation for order confirmed event
        System.out.println("Order confirmed event triggered for order: " + order.getOrderNumber());
    }

    private void triggerOrderShippedEvent(Order order) {
        // Implementation for order shipped event
        System.out.println("Order shipped event triggered for order: " + order.getOrderNumber());
    }

    private void triggerOrderDeliveredEvent(Order order) {
        // Implementation for order delivered event
        System.out.println("Order delivered event triggered for order: " + order.getOrderNumber());
    }

    private void triggerOrderCancelledEvent(Order order) {
        // Implementation for order cancelled event
        System.out.println("Order cancelled event triggered for order: " + order.getOrderNumber());
    }

    private void triggerOrderReturnedEvent(Order order) {
        // Implementation for order returned event
        System.out.println("Order returned event triggered for order: " + order.getOrderNumber());
    }

    private void triggerPaymentCompletedEvent(Payment payment) {
        // Implementation for payment completed event
        System.out.println("Payment completed event triggered for payment: " + payment.getPaymentId());
    }

    private void triggerPaymentFailedEvent(Payment payment) {
        // Implementation for payment failed event
        System.out.println("Payment failed event triggered for payment: " + payment.getPaymentId());
    }

    private void triggerPaymentRetryEvent(Payment payment) {
        // Implementation for payment retry event
        System.out.println("Payment retry event triggered for payment: " + payment.getPaymentId());
    }

    private void triggerRefundApprovedEvent(Refund refund) {
        // Implementation for refund approved event
        System.out.println("Refund approved event triggered for refund: " + refund.getRefundId());
    }

    private void triggerRefundProcessedEvent(Refund refund) {
        // Implementation for refund processed event
        System.out.println("Refund processed event triggered for refund: " + refund.getRefundId());
    }

    private void triggerRefundCompletedEvent(Refund refund) {
        // Implementation for refund completed event
        System.out.println("Refund completed event triggered for refund: " + refund.getRefundId());
    }

    private void triggerRefundRejectedEvent(Refund refund) {
        // Implementation for refund rejected event
        System.out.println("Refund rejected event triggered for refund: " + refund.getRefundId());
    }

    // Status Summary Methods
    
    public Map<String, Object> getOrderStatusSummary() {
        Map<String, Object> summary = new HashMap<>();
        
        summary.put("totalOrders", orderRepo.count());
        summary.put("placedOrders", orderRepo.countByStatus(Order.OrderStatus.PLACED));
        summary.put("confirmedOrders", orderRepo.countByStatus(Order.OrderStatus.CONFIRMED));
        summary.put("shippedOrders", orderRepo.countByStatus(Order.OrderStatus.SHIPPED));
        summary.put("deliveredOrders", orderRepo.countByStatus(Order.OrderStatus.DELIVERED));
        summary.put("cancelledOrders", orderRepo.countByStatus(Order.OrderStatus.CANCELLED));
        summary.put("returnedOrders", orderRepo.countByStatus(Order.OrderStatus.RETURNED));
        
        return summary;
    }

    public Map<String, Object> getPaymentStatusSummary() {
        Map<String, Object> summary = new HashMap<>();
        
        summary.put("totalPayments", paymentRepo.count());
        summary.put("pendingPayments", paymentRepo.countByStatus(Payment.PaymentStatus.PENDING));
        summary.put("processingPayments", paymentRepo.countByStatus(Payment.PaymentStatus.PROCESSING));
        summary.put("completedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.COMPLETED));
        summary.put("failedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.FAILED));
        summary.put("refundedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.REFUNDED));
        summary.put("partiallyRefundedPayments", paymentRepo.countByStatus(Payment.PaymentStatus.PARTIALLY_REFUNDED));
        
        return summary;
    }

    public Map<String, Object> getRefundStatusSummary() {
        Map<String, Object> summary = new HashMap<>();
        
        summary.put("totalRefunds", refundRepo.count());
        summary.put("initiatedRefunds", refundRepo.countByStatus(Refund.RefundStatus.INITIATED));
        summary.put("approvedRefunds", refundRepo.countByStatus(Refund.RefundStatus.APPROVED));
        summary.put("processingRefunds", refundRepo.countByStatus(Refund.RefundStatus.PROCESSING));
        summary.put("completedRefunds", refundRepo.countByStatus(Refund.RefundStatus.COMPLETED));
        summary.put("rejectedRefunds", refundRepo.countByStatus(Refund.RefundStatus.REJECTED));
        summary.put("cancelledRefunds", refundRepo.countByStatus(Refund.RefundStatus.CANCELLED));
        
        return summary;
    }
}
