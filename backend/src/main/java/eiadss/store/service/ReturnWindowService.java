package com.eiadss.store.service;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.OrderRepo;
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
public class ReturnWindowService {

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private RefundRepo refundRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private OrderStateMachineService orderStateMachineService;

    // Return Window Management

    /**
     * Check if order is eligible for return
     */
    public boolean isEligibleForReturn(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        return order != null && order.canBeReturned();
    }

    /**
     * Get return eligibility details for an order
     */
    public Map<String, Object> getReturnEligibility(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            Map<String, Object> result = new HashMap<>();
            result.put("eligible", false);
            result.put("reason", "Order not found");
            return result;
        }
        
        Map<String, Object> eligibility = new HashMap<>();
        eligibility.put("eligible", order.canBeReturned());
        eligibility.put("status", order.getStatus().toString());
        eligibility.put("deliveredAt", order.getActualDelivery());
        eligibility.put("returnDeadline", order.getReturnDeadline());
        eligibility.put("daysSinceDelivery", order.getDaysSinceDelivery());
        eligibility.put("returnWindowDays", 30); // 30-day return window
        
        if (!order.canBeReturned()) {
            eligibility.put("reason", getReturnBlockReason(order));
        }
        
        return eligibility;
    }

    /**
     * Process return request for an order
     */
    public Refund processReturnRequest(Long orderId, String reason, String initiatedBy, 
                                       String customerNotes, String returnAddress, 
                                       List<String> images, String itemCondition) {
        
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        // Validate return eligibility
        if (!order.canBeReturned()) {
            throw new IllegalStateException("Order is not eligible for return: " + getReturnBlockReason(order));
        }
        
        // Initiate return
        order.returnOrder(reason);
        orderRepo.save(order);
        
        // Create refund record
        Refund refund = createReturnRefund(order, reason, initiatedBy, customerNotes, returnAddress, images, itemCondition);
        
        // Send return instructions
        sendReturnInstructions(refund);
        
        return refund;
    }

    /**
     * Create refund record for return
     */
    private Refund createReturnRefund(Order order, String reason, String initiatedBy, 
                                      String customerNotes, String returnAddress, 
                                      List<String> images, String itemCondition) {
        
        Refund refund = new Refund();
        refund.setOrder(order);
        refund.setPayment(order.getPayment());
        refund.setUser(order.getUser());
        refund.setType(Refund.RefundType.FULL);
        refund.setReason(Refund.RefundReason.CUSTOMER_REQUEST);
        refund.setRefundAmount(order.getTotalAmount());
        refund.setOriginalAmount(order.getTotalAmount());
        refund.setCustomerNotes(customerNotes);
        refund.setReturnAddress(returnAddress);
        refund.setItemCondition(itemCondition);
        refund.setRefundInitiatedBy(initiatedBy);
        refund.setRefundApprovalRequired(true); // Require approval for returns
        refund.setImagesReceived(images != null && !images.isEmpty());
        refund.setItemReceived(false);
        refund.setQualityCheckPassed(false);
        refund.setEstimatedProcessingDays(7); // 7 days for returns
        
        // Set return tracking if provided
        if (returnAddress != null && returnAddress.contains("tracking")) {
            // Extract tracking number from address (simplified)
            String trackingNumber = extractTrackingNumber(returnAddress);
            if (trackingNumber != null) {
                refund.setReturnTrackingNumber(trackingNumber);
                refund.setReturnCourier("Customer");
            }
        }
        
        refundRepo.save(refund);
        
        return refund;
    }

    /**
     * Process return after item is received
     */
    public Refund processReceivedReturn(Long refundId, String trackingNumber, String courier, 
                                         String itemCondition, List<String> images) {
        
        Refund refund = refundRepo.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found: " + refundId));
        
        // Mark item as received
        refund.markItemReceived(trackingNumber, courier);
        
        // Mark images as received
        if (images != null && !images.isEmpty()) {
            refund.markImagesReceived();
        }
        
        // Set item condition
        refund.setItemCondition(itemCondition);
        
        // Perform quality check
        boolean qualityPassed = performQualityCheck(itemCondition, images);
        refund.completeQualityCheck(qualityPassed, itemCondition, calculateRestockFee(qualityPassed, refund));
        
        refundRepo.save(refund);
        
        // If quality check passed, mark as ready for processing
        if (qualityPassed && refund.canBeProcessed()) {
            // This would trigger the approval workflow
            notifyQualityCheckCompleted(refund);
        }
        
        return refund;
    }

    /**
     * Auto-close expired return requests
     */
    @Scheduled(cron = "0 0 * * * ?") // Run daily at midnight
    public void autoCloseExpiredReturns() {
        LocalDateTime cutoffTime = LocalDateTime.now().minusDays(30); // 30-day return window
        
        // Find returns that are past the deadline
        List<Refund> expiredReturns = refundRepo.findAll().stream()
                .filter(refund -> refund.getReturnDeadline() != null && 
                              refund.getReturnDeadline().isBefore(cutoffTime) &&
                              refund.getStatus() == Refund.RefundStatus.INITIATED)
                .collect(java.util.stream.Collectors.toList());
        
        for (Refund refund : expiredReturns) {
            try {
                refund.setStatus(Refund.RefundStatus.CANCELLED);
                refund.setCancelledAt(LocalDateTime.now());
                refund.setAdminNotes("Auto-cancelled due to return window expiry");
                refundRepo.save(refund);
                
                System.out.println("Auto-cancelled expired return request: " + refund.getRefundId() + 
                        " for order: " + refund.getOrder().getOrderNumber());
                
                // Notify customer about expired return window
                sendReturnWindowExpiredNotification(refund);
                
            } catch (Exception e) {
                System.err.println("Failed to auto-cancel expired return " + refund.getRefundId() + ": " + e.getMessage());
            }
        }
    }

    /**
     * Send reminders for pending returns
     */
    @Scheduled(cron = "0 10 * * * ?") // Run daily at 10 AM
    public void sendReturnReminders() {
        LocalDateTime reminderTime = LocalDateTime.now().plusDays(3); // 3 days before expiry
        
        // Find returns that are approaching deadline
        List<Refund> approachingDeadlineReturns = refundRepo.findAll().stream()
                .filter(refund -> refund.getReturnDeadline() != null && 
                              refund.getReturnDeadline().isBefore(reminderTime) &&
                              refund.getReturnDeadline().isAfter(LocalDateTime.now()) &&
                              refund.getStatus() == Refund.RefundStatus.INITIATED)
                .collect(java.util.stream.Collectors.toList());
        
        for (Refund refund : approachingDeadlineReturns) {
            try {
                sendReturnDeadlineReminder(refund);
            } catch (Exception e) {
                System.err.println("Failed to send return reminder for " + refund.getRefundId() + ": " + e.getMessage());
            }
        }
    }

    // Return Policy Methods

    public Map<String, Object> getReturnPolicy() {
        Map<String, Object> policy = new HashMap<>();
        
        policy.put("returnWindow", "30 days from delivery date");
        policy.put("eligibleItems", "All items in original condition with tags and packaging");
        policy.put("nonReturnableItems", "Items damaged due to customer misuse, intimate apparel, perishable items");
        policy.put("conditionRequirement", "Items must be in original, unworn condition with all tags attached");
        policy.put("packagingRequirement", "Original packaging required for all returns");
        policy.put("returnShipping", "Customer is responsible for return shipping costs");
        policy.put("restockFee", "Restock fee may apply for damaged or incomplete items");
        policy.put("refundMethod", "Refund will be processed to original payment method");
        policy.put("processingTime", "5-7 business days after item receipt and quality check");
        policy.put("approvalRequired", "All returns require approval before processing");
        
        // Return window by category
        Map<String, Integer> categoryWindows = new HashMap<>();
        categoryWindows.put("clothing", 30);
        categoryWindows.put("electronics", 14);
        categoryWindows.put("accessories", 14);
        categoryWindows.put("footwear", 14);
        categoryWindows.put("books", 7);
        policy.put("returnWindowsByCategory", categoryWindows);
        
        // Restock fee structure
        Map<String, Double> restockFees = new HashMap<>();
        restockFees.put("perfect_condition", 0.0);
        restockFees("slight_damage", 5.0);
        restockFees("moderate_damage", 10.0);
        restockFees("severe_damage", 20.0);
        restockFees("missing_packaging", 15.0);
        restockFees("missing_tags", 10.0);
        policy.put("restockFees", restockFees);
        
        // Quality check criteria
        Map<String, String> qualityCriteria = new HashMap<>();
        qualityCriteria.put("clothing", "No stains, tears, odors, or signs of wear");
        qualityCriteria.put("electronics", "Fully functional, no damage, all accessories included");
        qualityCriteria.put("footwear", "No scuffs, sole wear, or damage");
        qualityCriteria.put("packaging", "Original packaging intact, all tags attached");
        policy.put("qualityCriteria", qualityCriteria);
        
        return policy;
    }

    // Return Analytics

    public Map<String, Object> getReturnStatistics(
            LocalDateTime startDate, 
            LocalDateTime endDate) {
        
        Map<String, Object> stats = new HashMap<>();
        
        // Basic return stats
        stats.put("totalReturns", refundRepo.countRefundsBetween(startDate, endDate));
        stats.put("initiatedReturns", refundRepo.countByStatus(Refund.RefundStatus.INITIATED));
        stats.put("approvedReturns", refundRepo.countByStatus(Refund.Status.APPROVED));
        stats.put("processingReturns", refundRepo.countByStatus(Refund.RefundStatus.PROCESSING));
        stats.put("completedReturns", refundRepo.countByStatus(Refund.RefundStatus.COMPLETED));
        stats.put("rejectedReturns", refundRepo.countByStatus(Refund.RefundStatus.REJECTED));
        stats.put("cancelledReturns", refundRepo.countByStatus(Refund.RefundStatus.CANCELLED));
        
        // Financial impact
        stats.put("totalRefundAmount", refundRepo.sumRefundAmountBetween(startDate, endDate));
        stats.put("averageRefundAmount", refundRepo.avgRefundAmountByStatus(Refund.RefundStatus.COMPLETED));
        stats.put("totalRestockFees", calculateTotalRestockFees(startDate, endDate));
        
        // Return reasons
        List<Object[]> reasonStats = getReturnReasonStats(startDate, endDate);
        stats.put("returnReasons", reasonStats);
        
        // Return timeline
        List<Object[]> timelineStats = getReturnTimelineStats(startDate, endDate);
        stats.put("returnTimeline", timelineStats);
        
        // Quality check stats
        List<Object[]> qualityStats = getQualityCheckStats(startDate, endDate);
        stats.put("qualityCheckStats", qualityStats);
        
        // Processing time stats
        List<Object[]> processingStats = getProcessingTimeStats(startDate, endDate);
        stats.put("processingTimeStats", processingStats);
        
        return stats;
    }

    // Helper Methods

    private String getReturnBlockReason(Order order) {
        if (order.getStatus() != Order.OrderStatus.DELIVERED) {
            return "Order must be delivered before it can be returned";
        } else if (order.getActualDelivery() == null) {
            return "Order delivery date not recorded";
        } else if (order.getReturnDeadline() != null && 
                   LocalDateTime.now().isAfter(order.getReturnDeadline())) {
            return "Return window has expired (30 days after delivery)";
        } else if (order.getStatus() == Order.OrderStatus.RETURNED) {
            return "Order has already been returned";
        } else if (order.getStatus() == Order.OrderStatus.CANCELLED) {
            return "Order was cancelled";
        }
        return "Unknown reason";
    }

    private String extractTrackingNumber(String returnAddress) {
        // Simple extraction logic - in production, this would be more sophisticated
        if (returnAddress.toLowerCase().contains("tracking")) {
            // Extract tracking number from address string
            String[] words = returnAddress.split("\\s+");
            for (String word : words) {
                if (word.matches("[A-Z]{2}[0-9]{14}")) {
                    return word; // Found tracking number pattern
                }
            }
        }
        return null;
    }

    private boolean performQualityCheck(String itemCondition, List<String> images) {
        // Basic quality check logic
        // In production, this would be more sophisticated
        
        // Check item condition description
        if (itemCondition != null) {
            String condition = itemCondition.toLowerCase();
            if (condition.contains("damaged") || condition.contains("torn") || 
                condition.contains("stained") || condition.contains("worn")) {
                return false;
            }
        }
        
        // Check if images are provided (required for quality check)
        if (images == null || images.isEmpty()) {
            return false;
        }
        
        // In production, this would analyze the images
        // For now, assume quality check passes if basic conditions are met
        return true;
    }

    private Double calculateRestockFee(boolean qualityPassed, Refund refund) {
        if (qualityPassed) {
            return 0.0; // No restock fee for perfect condition
        }
        
        // Calculate restock fee based on condition
        Double baseAmount = refund.getRefundAmount();
        
        // 10% restock fee for quality issues
        Double restockFee = baseAmount * 0.10;
        
        // Cap restock fee at 20%
        restockFee = Math.min(restockFee, baseAmount * 0.20);
        
        return restockFee;
    }

    private void sendReturnInstructions(Refund refund) {
        // This would integrate with email/SMS notification service
        // For now, just log the instructions
        System.out.println("Return Instructions for: " + refund.getRefundId());
        System.out.println("Order: " + refund.getOrder().getOrderNumber());
        System.out.println("Customer: " + refund.getUser().getEmail());
        System.out.println("Return Address: " + refund.getReturnAddress());
        System.out.println("Return Deadline: " + refund.getReturnDeadline());
        System.out.println("Instructions: Package item securely, include all tags and original packaging");
    }

    private void notifyQualityCheckCompleted(Refund refund) {
        // This would notify admin that quality check is complete
        System.out.println("Quality check completed for return: " + refund.getRefundId());
        System.out.println("Order: " + refund.getOrder().getOrderNumber());
        System.out.println("Quality Check Passed: " + refund.getQualityCheckPassed());
        System.out.println("Condition: " + refund.getItemCondition());
        System.out.println("Restock Fee: " + refund.getRestockFee());
    }

    private void sendReturnDeadlineReminder(Refund refund) {
        // This would send reminder to customer about upcoming return deadline
        System.out.println("Return Deadline Reminder for: " + refund.getRefundId());
        System.out.println("Order: " + refund.getOrder().getOrderNumber());
        System.out.println("Customer: " + refund.getUser().getEmail());
        System.out.println("Return Deadline: " + refund.getReturnDeadline());
        System.out.println("Days Remaining: " + refund.getDaysSinceInitiation());
    }

    private void sendReturnWindowExpiredNotification(Refund refund) {
        // This would notify customer that return window has expired
        System.out.println("Return Window Expired for: " + refund.getRefundId());
        System.out.println("Order: " + refund.getOrder().getOrderNumber());
        System.out.println("Customer: " + refund.getUser().getEmail());
        System.out.println("Return Deadline: " + refund.getReturnDeadline());
        System.out.println("Status: " + refund.getStatus());
    }

    private Double calculateTotalRestockFees(LocalDateTime startDate, LocalDateTime endDate) {
        // This would sum up all restock fees for completed returns
        // For now, return placeholder value
        return 0.0;
    }

    private List<Object[]> getReturnReasonStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query return reasons from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"SIZE_ISSUE", 35L});
        stats.add(new Object[]{"QUALITY_ISSUE", 25L});
        stats.add(new Object[]{"WRONG_ITEM", 20L});
        stats.add(new Object[]{"NOT_AS_DESCRIBED", 15L});
        stats.add(new Object[]{"DAMAGED_IN_TRANSIT", 5L});
        return stats;
    }

    private List<Object[]> getReturnTimelineStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query return timeline data from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"0-7 days", 60L});
        stats.add(new Object[]{"8-14 days", 25L});
        stats.add(new Object[]{"15-30 days", 15L});
        return stats;
    }

    private List<Object[]> getQualityCheckStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query quality check data from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"PASSED", 70L});
        stats.add(new Object[]{"FAILED", 25L});
        stats.add(new Object[]{"PENDING", 5L});
        return stats;
    }

    private List<Object[]> getProcessingTimeStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query processing time data from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"0-3 days", 40L});
        stats.add(new Object[]{"4-7 days", 35L});
        stats.add(new Object[]{"8+ days", 25L});
        return stats;
    }

    // Return Request Validation

    public Map<String, Object> validateReturnRequest(Long orderId, String reason, String customerNotes) {
        Map<String, Object> validation = new HashMap<>();
        
        // Validate order exists
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            validation.put("valid", false);
            validation.put("error", "Order not found");
            return validation;
        }
        
        // Validate return eligibility
        if (!order.canBeReturned()) {
            validation.put("valid", false);
            validation.put("error", "Order is not eligible for return");
            validation.put("reason", getReturnBlockReason(order));
            return validation;
        }
        
        // Validate reason
        if (reason == null || reason.trim().isEmpty()) {
            validation.put("valid", false);
            validation.put("error", "Return reason is required");
            return validation;
        }
        
        // Validate reason length
        if (reason.length() > 500) {
            validation.put("valid", false);
            validation.put("error", "Return reason is too long (max 500 characters)");
            return validation;
        }
        
        // Validate customer notes length
        if (customerNotes != null && customerNotes.length() > 1000) {
            validation.put("valid", false);
            validation.put("error", "Customer notes are too long (max 1000 characters)");
            return validation;
        }
        
        validation.put("valid", true);
        validation.put("message", "Return request is valid");
        validation.put("refundAmount", order.getTotalAmount());
        validation.put("estimatedProcessingDays", 7);
        validation.put("returnDeadline", order.getReturnDeadline());
        validation.put("daysSinceDelivery", order.getDaysSinceDelivery());
        
        return validation;
    }

    // Return Status Tracking

    public Map<String, Object> getReturnStatus(Long refundId) {
        Refund refund = refundRepo.findById(refundId).orElse(null);
        if (refund == null) {
            Map<String, Object> status = new HashMap<>();
            status.put("found", false);
            status.put("error", "Return not found");
            return status;
        }
        
        Map<String, Object> status = new HashMap<>();
        status.put("found", true);
        status.put("refundId", refund.getRefundId());
        status.put("status", refund.getStatus().toString());
        status.put("initiatedAt", refund.getInitiatedAt());
        status.put("approvedAt", refund.getApprovedAt());
        status.put("processedAt", refund.getProcessedAt());
        status.put("completedAt", refund.getCompletedAt());
        status.put("itemReceived", refund.getItemReceived());
        status.put("imagesReceived", refund.getImagesReceived());
        status.put("qualityCheckPassed", refund.getQualityCheckPassed());
        status.put("refundAmount", refund.getRefundAmount());
        status.put("finalRefundAmount", refund.getFinalRefundAmount());
        status.put("estimatedProcessingDays", refund.getEstimatedProcessingDays());
        status.put("actualProcessingDays", refund.getActualProcessingDays());
        status.put("returnDeadline", refund.getReturnDeadline());
        status.put("daysSinceInitiation", refund.getDaysSinceInitiation());
        
        // Calculate days remaining
        if (refund.getReturnDeadline() != null) {
            long daysRemaining = java.time.Duration.between(LocalDateTime.now(), refund.getReturnDeadline()).toDays();
            status.put("daysRemaining", Math.max(0, daysRemaining));
        }
        
        return status;
    }

    // Batch Return Processing

    public Map<String, Object> batchProcessReturns(List<Long> refundIds) {
        Map<String, Object> result = new HashMap<>();
        int successCount = 0;
        int failureCount = 0;
        List<Map<String, Object>> results = new ArrayList<>();
        
        for (Long refundId : refundIds) {
            try {
                Refund refund = refundRepo.findById(refundId).orElse(null);
                if (refund != null && refund.isReadyForProcessing()) {
                    // Process the refund
                    Refund processedRefund = orderStateMachineService.processRefund(
                        refundId, "AUTO-REFUND-" + refundId, "SYSTEM");
                    
                    Map<String, Object> returnResult = new HashMap<>();
                    returnResult.put("refundId", refundId);
                    returnResult.put("status", "processed");
                    returnResult.put("refund", processedRefund);
                    results.add(returnResult);
                    successCount++;
                } else {
                    Map<String, Object> returnResult = new HashMap<>();
                    returnResult.put("refundId", refundId);
                    returnResult.put("status", "not_ready");
                    returnResult.put("reason", "Return is not ready for processing");
                    results.add(returnResult);
                    failureCount++;
                }
            } catch (Exception e) {
                Map<String, Object> returnResult = new HashMap<>();
                returnResult.put("refundId", refundId);
                returnResult.put("status", "failed");
                returnResult.put("error", e.getMessage());
                results.add(returnResult);
                failureCount++;
            }
        }
        
        result.put("results", results);
        result.put("successCount", successCount);
        result.put("failureCount", failureCount);
        result.put("totalReturns", refundIds.size());
        
        return result;
    }
}
