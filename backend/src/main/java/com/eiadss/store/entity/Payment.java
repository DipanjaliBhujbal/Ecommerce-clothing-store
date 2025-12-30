package com.eiadss.store.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "payment_id", unique = true, nullable = false, updatable = false)
    private String paymentId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "gateway", nullable = false)
    private PaymentGateway gateway;

    @Enumerated(EnumType.STRING)
    @Column(name = "method", nullable = false)
    private PaymentMethod method;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private PaymentStatus status;

    @Column(name = "amount", nullable = false)
    private Double amount;

    @Column(name = "currency", nullable = false)
    private String currency = "USD";

    @Column(name = "transaction_id")
    private String transactionId;

    @Column(name = "gateway_response")
    @Column(columnDefinition = "TEXT")
    private String gatewayResponse;

    @Column(name = "gateway_order_id")
    private String gatewayOrderId;

    @Column(name = "gateway_payment_id")
    private String gatewayPaymentId;

    @Column(name = "gateway_refund_id")
    private String gatewayRefundId;

    @Column(name = "failure_reason")
    private String failureReason;

    @Column(name = "failure_code")
    private String failureCode;

    @Column(name = "refund_amount")
    private Double refundAmount;

    @Column(name = "refund_reason")
    private String refundReason;

    @Column(name = "partial_refund_amount")
    private Double partialRefundAmount;

    @Column(name = "cash_on_delivery", nullable = false)
    private Boolean cashOnDelivery = false;

    @Column(name = "payment_link")
    private String paymentLink;

    @Column(name = "qr_code")
    private String qrCode;

    @Column(name = "upi_id")
    private String upiId;

    @Column(name = "card_last_four")
    private String cardLastFour;

    @Column(name = "card_brand")
    private String cardBrand;

    @Column(name = "wallet_type")
    private String walletType;

    @Column(name = "bank_name")
    private String bankName;

    @Column(name = "account_last_four")
    private String accountLastFour;

    @Column(name = "billing_address")
    @Column(columnDefinition = "TEXT")
    private String billingAddress;

    @Column(name = "ip_address")
    private String ipAddress;

    @Column(name = "user_agent")
    @Column(columnDefinition = "TEXT")
    private String userAgent;

    @Column(name = "created_at", nullable = false, updatable = false)
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime updatedAt;

    @Column(name = "completed_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime completedAt;

    @Column(name = "failed_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime failedAt;

    @Column(name = "refunded_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime refundedAt;

    @Column(name = "partially_refunded_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime partiallyRefundedAt;

    @Column(name = "retry_count", nullable = false)
    private Integer retryCount = 0;

    @Column(name = "max_retries", nullable = false)
    private Integer maxRetries = 3;

    @Column(name = "next_retry_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime nextRetryAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (paymentId == null) {
            paymentId = generatePaymentId();
        }
        if (status == null) {
            status = PaymentStatus.PENDING;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    private String generatePaymentId() {
        return "PAY-" + System.currentTimeMillis() + "-" + (int)(Math.random() * 1000);
    }

    // Payment Status Methods
    public boolean canBeProcessed() {
        return status == PaymentStatus.PENDING && retryCount < maxRetries;
    }

    public boolean canBeRetried() {
        return status == PaymentStatus.FAILED && 
               retryCount < maxRetries && 
               nextRetryAt != null && 
               LocalDateTime.now().isAfter(nextRetryAt);
    }

    public boolean canBeRefunded() {
        return status == PaymentStatus.COMPLETED && 
               (refundAmount == null || refundAmount < amount);
    }

    public boolean canBePartiallyRefunded() {
        return status == PaymentStatus.COMPLETED && 
               (partialRefundAmount == null || partialRefundAmount < amount);
    }

    public boolean isSuccessful() {
        return status == PaymentStatus.COMPLETED;
    }

    public boolean isFailed() {
        return status == PaymentStatus.FAILED;
    }

    public boolean isPending() {
        return status == PaymentStatus.PENDING;
    }

    public boolean isRefunded() {
        return status == PaymentStatus.REFUNDED || status == PaymentStatus.PARTIALLY_REFUNDED;
    }

    // Payment Processing Methods
    public void markCompleted(String transactionId, String gatewayResponse) {
        this.status = PaymentStatus.COMPLETED;
        this.transactionId = transactionId;
        this.gatewayResponse = gatewayResponse;
        this.completedAt = LocalDateTime.now();
    }

    public void markFailed(String failureReason, String failureCode, String gatewayResponse) {
        this.status = PaymentStatus.FAILED;
        this.failureReason = failureReason;
        this.failureCode = failureCode;
        this.gatewayResponse = gatewayResponse;
        this.failedAt = LocalDateTime.now();
        this.retryCount++;
        
        if (retryCount < maxRetries) {
            this.nextRetryAt = LocalDateTime.now().plusMinutes(5 * retryCount); // Exponential backoff
        }
    }

    public void markRefunded(Double refundAmount, String refundReason, String gatewayRefundId) {
        if (refundAmount >= this.amount) {
            this.status = PaymentStatus.REFUNDED;
            this.refundAmount = refundAmount;
            this.refundReason = refundReason;
            this.gatewayRefundId = gatewayRefundId;
            this.refundedAt = LocalDateTime.now();
        } else {
            markPartiallyRefunded(refundAmount, refundReason, gatewayRefundId);
        }
    }

    public void markPartiallyRefunded(Double refundAmount, String refundReason, String gatewayRefundId) {
        this.status = PaymentStatus.PARTIALLY_REFUNDED;
        this.partialRefundAmount = (this.partialRefundAmount != null ? this.partialRefundAmount : 0) + refundAmount;
        this.refundReason = refundReason;
        this.gatewayRefundId = gatewayRefundId;
        this.partiallyRefundedAt = LocalDateTime.now();
    }

    public void resetForRetry() {
        this.status = PaymentStatus.PENDING;
        this.failureReason = null;
        this.failureCode = null;
        this.gatewayResponse = null;
        this.transactionId = null;
    }

    // Gateway Specific Methods
    public void setRazorpayDetails(String orderId, String paymentId, String response) {
        this.gatewayOrderId = orderId;
        this.gatewayPaymentId = paymentId;
        this.gatewayResponse = response;
    }

    public void setStripeDetails(String paymentIntentId, String response) {
        this.gatewayPaymentId = paymentIntentId;
        this.gatewayResponse = response;
    }

    public void setPayPalDetails(String orderId, String paymentId, String response) {
        this.gatewayOrderId = orderId;
        this.gatewayPaymentId = paymentId;
        this.gatewayResponse = response;
    }

    public void setCodDetails() {
        this.cashOnDelivery = true;
        this.status = PaymentStatus.PENDING;
    }

    public void setCardDetails(String lastFour, String brand) {
        this.cardLastFour = lastFour;
        this.cardBrand = brand;
    }

    public void setUpiDetails(String upiId, String qrCode) {
        this.upiId = upiId;
        this.qrCode = qrCode;
    }

    public void setWalletDetails(String walletType) {
        this.walletType = walletType;
    }

    public void setBankDetails(String bankName, String lastFour) {
        this.bankName = bankName;
        this.accountLastFour = lastFour;
    }

    // Utility Methods
    public Double getRemainingRefundableAmount() {
        if (status != PaymentStatus.COMPLETED) return 0.0;
        Double refunded = refundAmount != null ? refundAmount : 0.0;
        refunded += partialRefundAmount != null ? partialRefundAmount : 0.0;
        return amount - refunded;
    }

    public boolean hasRefund() {
        return refundAmount != null && refundAmount > 0;
    }

    public boolean hasPartialRefund() {
        return partialRefundAmount != null && partialRefundAmount > 0;
    }

    public String getMaskedCardNumber() {
        if (cardLastFour == null) return null;
        return "****-****-****-" + cardLastFour;
    }

    public String getMaskedAccountNumber() {
        if (accountLastFour == null) return null;
        return "****-****-****-" + accountLastFour;
    }

    // Payment Gateway Enum
    public enum PaymentGateway {
        RAZORPAY,
        STRIPE,
        PAYPAL,
        CASH_ON_DELIVERY
    }

    // Payment Method Enum
    public enum PaymentMethod {
        CREDIT_CARD,
        DEBIT_CARD,
        NET_BANKING,
        UPI,
        WALLET,
        CASH_ON_DELIVERY,
        PAYPAL,
        STRIPE_CARD,
        STRIPE_BANK,
        RAZORPAY_CARD,
        RAZORPAY_NETBANKING,
        RAZORPAY_UPI,
        RAZORPAY_WALLET
    }

    // Payment Status Enum
    public enum PaymentStatus {
        PENDING,
        PROCESSING,
        COMPLETED,
        FAILED,
        REFUNDED,
        PARTIALLY_REFUNDED,
        CANCELLED
    }
}
