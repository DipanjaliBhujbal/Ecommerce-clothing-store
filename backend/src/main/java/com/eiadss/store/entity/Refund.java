package com.eiadss.store.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "refunds")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Refund {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "refund_id", unique = true, nullable = false, updatable = false)
    private String refundId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "payment_id", nullable = false)
    private Payment payment;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "processed_by")
    private User processedBy;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private RefundType type;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private RefundStatus status;

    @Enumerated(EnumType.STRING)
    @Column(name = "reason", nullable = false)
    private RefundReason reason;

    @Column(name = "refund_amount", nullable = false)
    private Double refundAmount;

    @Column(name = "original_amount", nullable = false)
    private Double originalAmount;

    @Column(name = "currency", nullable = false)
    private String currency = "USD";

    @Column(name = "gateway_refund_id")
    private String gatewayRefundId;

    @Column(name = "gateway_response")
    @Column(columnDefinition = "TEXT")
    private String gatewayResponse;

    @Column(name = "gateway_refund_status")
    private String gatewayRefundStatus;

    @Column(name = "refund_method")
    private String refundMethod;

    @Column(name = "refund_to_account")
    private String refundToAccount;

    @Column(name = "refund_to_name")
    private String refundToName;

    @Column(name = "bank_name")
    private String bankName;

    @Column(name = "account_number")
    private String accountNumber;

    @Column(name = "ifsc_code")
    private String ifscCode;

    @Column(name = "upi_id")
    private String upiId;

    @Column(name = "wallet_details")
    @Column(columnDefinition = "TEXT")
    private String walletDetails;

    @Column(name = "customer_notes")
    @Column(columnDefinition = "TEXT")
    private String customerNotes;

    @Column(name = "admin_notes")
    @Column(columnDefinition = "TEXT")
    private String adminNotes;

    @Column(name = "return_tracking_number")
    private String returnTrackingNumber;

    @Column(name = "return_courier")
    private String returnCourier;

    @Column(name = "return_address")
    @Column(columnDefinition = "TEXT")
    private String returnAddress;

    @Column(name = "item_condition")
    @Column(columnDefinition = "TEXT")
    private String itemCondition;

    @Column(name = "images_received", nullable = false)
    private Boolean imagesReceived = false;

    @Column(name = "item_received", nullable = false)
    private Boolean itemReceived = false;

    @Column(name = "quality_check_passed", nullable = false)
    private Boolean qualityCheckPassed = false;

    @Column(name = "restock_fee")
    private Double restockFee;

    @Column(name = "shipping_deduction")
    private Double shippingDeduction;

    @Column(name = "tax_deduction")
    private Double taxDeduction;

    @Column(name = "final_refund_amount")
    private Double finalRefundAmount;

    @Column(name = "refund_initiated_by", nullable = false)
    private String refundInitiatedBy;

    @Column(name = "refund_approval_required", nullable = false)
    private Boolean refundApprovalRequired = false;

    @Column(name = "approved_by")
    private String approvedBy;

    @Column(name = "rejection_reason")
    private String rejectionReason;

    @Column(name = "estimated_processing_days")
    private Integer estimatedProcessingDays;

    @Column(name = "actual_processing_days")
    private Integer actualProcessingDays;

    @Column(name = "customer_notified", nullable = false)
    private Boolean customerNotified = false;

    @Column(name = "notification_sent_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime notificationSentAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime updatedAt;

    @Column(name = "initiated_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime initiatedAt;

    @Column(name = "approved_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime approvedAt;

    @Column(name = "processed_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime processedAt;

    @Column(name = "completed_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime completedAt;

    @Column(name = "rejected_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime rejectedAt;

    @Column(name = "cancelled_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime cancelledAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (refundId == null) {
            refundId = generateRefundId();
        }
        if (status == null) {
            status = RefundStatus.INITIATED;
        }
        if (initiatedAt == null) {
            initiatedAt = LocalDateTime.now();
        }
        if (originalAmount == null && payment != null) {
            originalAmount = payment.getAmount();
        }
        if (finalRefundAmount == null) {
            finalRefundAmount = refundAmount;
        }
        if (estimatedProcessingDays == null) {
            estimatedProcessingDays = type == RefundType.FULL ? 5 : 7;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    private String generateRefundId() {
        return "REF-" + System.currentTimeMillis() + "-" + (int)(Math.random() * 1000);
    }

    // Refund Status Methods
    public boolean canBeApproved() {
        return status == RefundStatus.INITIATED && 
               (refundApprovalRequired == false || approvedBy != null);
    }

    public boolean canBeProcessed() {
        return status == RefundStatus.APPROVED;
    }

    public boolean canBeCompleted() {
        return status == RefundStatus.PROCESSING && 
               gatewayRefundId != null && 
               "SUCCESS".equalsIgnoreCase(gatewayRefundStatus);
    }

    public boolean canBeRejected() {
        return status == RefundStatus.INITIATED;
    }

    public boolean canBeCancelled() {
        return status == RefundStatus.INITIATED || status == RefundStatus.APPROVED;
    }

    public boolean isPending() {
        return status == RefundStatus.INITIATED || status == RefundStatus.APPROVED;
    }

    public boolean isProcessing() {
        return status == RefundStatus.PROCESSING;
    }

    public boolean isCompleted() {
        return status == RefundStatus.COMPLETED;
    }

    public boolean isRejected() {
        return status == RefundStatus.REJECTED;
    }

    public boolean isCancelled() {
        return status == RefundStatus.CANCELLED;
    }

    // Refund Processing Methods
    public void approveRefund(String approvedBy, String adminNotes) {
        if (!canBeApproved()) {
            throw new IllegalStateException("Refund cannot be approved");
        }
        this.status = RefundStatus.APPROVED;
        this.approvedBy = approvedBy;
        this.adminNotes = adminNotes;
        this.approvedAt = LocalDateTime.now();
    }

    public void processRefund(String gatewayRefundId, String gatewayResponse) {
        if (!canBeProcessed()) {
            throw new IllegalStateException("Refund cannot be processed");
        }
        this.status = RefundStatus.PROCESSING;
        this.gatewayRefundId = gatewayRefundId;
        this.gatewayResponse = gatewayResponse;
        this.processedAt = LocalDateTime.now();
    }

    public void completeRefund(String gatewayRefundStatus) {
        if (!canBeCompleted()) {
            throw new IllegalStateException("Refund cannot be completed");
        }
        this.status = RefundStatus.COMPLETED;
        this.gatewayRefundStatus = gatewayRefundStatus;
        this.completedAt = LocalDateTime.now();
        
        if (processedAt != null && completedAt != null) {
            this.actualProcessingDays = (int) java.time.Duration.between(processedAt, completedAt).toDays();
        }
    }

    public void rejectRefund(String rejectionReason, String adminNotes) {
        if (!canBeRejected()) {
            throw new IllegalStateException("Refund cannot be rejected");
        }
        this.status = RefundStatus.REJECTED;
        this.rejectionReason = rejectionReason;
        this.adminNotes = adminNotes;
        this.rejectedAt = LocalDateTime.now();
    }

    public void cancelRefund(String reason) {
        if (!canBeCancelled()) {
            throw new IllegalStateException("Refund cannot be cancelled");
        }
        this.status = RefundStatus.CANCELLED;
        this.adminNotes = reason;
        this.cancelledAt = LocalDateTime.now();
    }

    // Quality Check Methods
    public void markItemReceived(String trackingNumber, String courier) {
        this.itemReceived = true;
        this.returnTrackingNumber = trackingNumber;
        this.returnCourier = courier;
    }

    public void markImagesReceived() {
        this.imagesReceived = true;
    }

    public void completeQualityCheck(boolean passed, String condition, Double restockFee) {
        this.qualityCheckPassed = passed;
        this.itemCondition = condition;
        this.restockFee = restockFee;
        
        if (!passed) {
            this.finalRefundAmount = calculateFinalRefundAmount();
        }
    }

    private Double calculateFinalRefundAmount() {
        Double amount = refundAmount;
        
        if (restockFee != null) {
            amount -= restockFee;
        }
        
        if (shippingDeduction != null) {
            amount -= shippingDeduction;
        }
        
        if (taxDeduction != null) {
            amount -= taxDeduction;
        }
        
        return Math.max(0, amount);
    }

    // Notification Methods
    public void markCustomerNotified() {
        this.customerNotified = true;
        this.notificationSentAt = LocalDateTime.now();
    }

    // Refund Details Methods
    public void setBankRefundDetails(String bankName, String accountNumber, String ifscCode, String accountName) {
        this.refundMethod = "BANK_TRANSFER";
        this.bankName = bankName;
        this.accountNumber = accountNumber;
        this.ifscCode = ifscCode;
        this.refundToName = accountName;
        this.refundToAccount = accountNumber;
    }

    public void setUpiRefundDetails(String upiId, String accountName) {
        this.refundMethod = "UPI";
        this.upiId = upiId;
        this.refundToName = accountName;
        this.refundToAccount = upiId;
    }

    public void setWalletRefundDetails(String walletType, String walletId, String accountName) {
        this.refundMethod = "WALLET";
        this.walletDetails = walletType + ":" + walletId;
        this.refundToName = accountName;
        this.refundToAccount = walletId;
    }

    public void setOriginalPaymentRefund() {
        this.refundMethod = "ORIGINAL_PAYMENT";
        if (payment != null) {
            this.refundToAccount = payment.getGatewayPaymentId();
        }
    }

    // Utility Methods
    public boolean requiresItemReturn() {
        return type == RefundType.PARTIAL || type == RefundType.FULL;
    }

    // Setter methods for compatibility
    public void setOrder(Order order) {
        this.order = order;
    }

    public void setType(RefundType type) {
        this.type = type;
    }

    public void setReason(RefundReason reason) {
        this.reason = reason;
    }

    public void setCustomerNotes(String customerNotes) {
        this.customerNotes = customerNotes;
    }

    public void setRefundInitiatedBy(String refundInitiatedBy) {
        this.refundInitiatedBy = refundInitiatedBy;
    }

    public void setRefundApprovalRequired(Boolean refundApprovalRequired) {
        this.refundApprovalRequired = refundApprovalRequired;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public void setAdminNotes(String adminNotes) {
        this.adminNotes = adminNotes;
    }

    // Getter methods for compatibility
    public String getRefundId() {
        return refundId;
    }

    public boolean isQualityCheckRequired() {
        return itemReceived && !qualityCheckPassed;
    }

    public boolean isReadyForProcessing() {
        return status == RefundStatus.APPROVED && 
               (!requiresItemReturn() || (itemReceived && qualityCheckPassed));
    }

    public long getDaysSinceInitiation() {
        return java.time.Duration.between(initiatedAt, LocalDateTime.now()).toDays();
    }

    public long getDaysSinceProcessing() {
        if (processedAt == null) return 0;
        return java.time.Duration.between(processedAt, LocalDateTime.now()).toDays();
    }

    public boolean isOverdue() {
        return isProcessing() && 
               processedAt != null && 
               getDaysSinceProcessing() > (estimatedProcessingDays != null ? estimatedProcessingDays : 7);
    }

    public String getMaskedAccountNumber() {
        if (accountNumber == null || accountNumber.length() < 4) return null;
        int length = accountNumber.length();
        return "****-****-****-" + accountNumber.substring(length - 4);
    }

    public String getMaskedUpiId() {
        if (upiId == null) return null;
        String[] parts = upiId.split("@");
        if (parts.length != 2) return upiId;
        String username = parts[0];
        if (username.length() <= 3) return upiId;
        return username.substring(0, 2) + "***@" + parts[1];
    }

    // Refund Type Enum
    public enum RefundType {
        FULL,
        PARTIAL,
        SHIPPING_ONLY,
        RESTOCK_FEE_ONLY,
        EXCHANGE
    }

    // Refund Status Enum
    public enum RefundStatus {
        INITIATED,
        APPROVED,
        PROCESSING,
        COMPLETED,
        REJECTED,
        CANCELLED
    }

    // Refund Reason Enum
    public enum RefundReason {
        DAMAGED_ITEM,
        WRONG_ITEM,
        SIZE_ISSUE,
        QUALITY_ISSUE,
        DEFECTIVE_PRODUCT,
        NOT_AS_DESCRIBED,
        LATE_DELIVERY,
        CANCELLED_ORDER,
        DUPLICATE_ORDER,
        PRICE_MISMATCH,
        CUSTOMER_REQUEST,
        SYSTEM_ERROR,
        GATEWAY_ERROR,
        OTHER
    }
}
