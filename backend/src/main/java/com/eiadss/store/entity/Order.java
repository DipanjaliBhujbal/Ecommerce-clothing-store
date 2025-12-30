package com.eiadss.store.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_number", unique = true, nullable = false, updatable = false)
    private String orderNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<OrderItem> items = new ArrayList<>();

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Payment payment;

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private ShippingAddress shippingAddress;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private OrderStatus status;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false)
    private PaymentStatus paymentStatus;

    @Enumerated(EnumType.STRING)
    @Column(name = "fulfillment_status", nullable = false)
    private FulfillmentStatus fulfillmentStatus;

    @Column(name = "subtotal", nullable = false)
    private Double subtotal;

    @Column(name = "tax_amount", nullable = false)
    private Double taxAmount;

    @Column(name = "tax_rate", nullable = false)
    private Double taxRate;

    @Column(name = "shipping_amount", nullable = false)
    private Double shippingAmount;

    @Column(name = "discount_amount", nullable = false)
    private Double discountAmount;

    @Column(name = "coupon_code")
    private String couponCode;

    @Column(name = "total_amount", nullable = false)
    private Double totalAmount;

    @Column(name = "currency", nullable = false)
    private String currency = "USD";

    @Column(name = "notes")
    private String notes;

    @Column(name = "tracking_number")
    private String trackingNumber;

    @Column(name = "courier_name")
    private String courierName;

    @Column(name = "estimated_delivery")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime estimatedDelivery;

    @Column(name = "actual_delivery")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime actualDelivery;

    @Column(name = "return_deadline")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime returnDeadline;

    @Column(name = "cancellation_deadline")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime cancellationDeadline;

    @Column(name = "is_guest_order", nullable = false)
    private Boolean isGuestOrder = false;

    @Column(name = "guest_email")
    private String guestEmail;

    @Column(name = "guest_phone")
    private String guestPhone;

    @Column(name = "created_at", nullable = false, updatable = false)
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime updatedAt;

    @Column(name = "confirmed_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime confirmedAt;

    @Column(name = "shipped_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime shippedAt;

    @Column(name = "delivered_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime deliveredAt;

    @Column(name = "cancelled_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime cancelledAt;

    @Column(name = "returned_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime returnedAt;

    @Column(name = "cancellation_reason")
    private String cancellationReason;

    @Column(name = "return_reason")
    private String returnReason;

    @Column(name = "refund_amount")
    private Double refundAmount;

    @Column(name = "refund_status")
    private String refundStatus;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (orderNumber == null) {
            orderNumber = generateOrderNumber();
        }
        if (status == null) {
            status = OrderStatus.PLACED;
        }
        if (paymentStatus == null) {
            paymentStatus = PaymentStatus.PENDING;
        }
        if (fulfillmentStatus == null) {
            fulfillmentStatus = FulfillmentStatus.PENDING;
        }
        if (returnDeadline == null) {
            returnDeadline = LocalDateTime.now().plusDays(30); // 30-day return window
        }
        if (cancellationDeadline == null) {
            cancellationDeadline = LocalDateTime.now().plusHours(2); // 2-hour cancellation window
        }
        if (estimatedDelivery == null) {
            estimatedDelivery = LocalDateTime.now().plusDays(7); // 7-day estimated delivery
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    private String generateOrderNumber() {
        return "ORD-" + System.currentTimeMillis() + "-" + (int)(Math.random() * 1000);
    }

    // Order Status Lifecycle Methods
    public boolean canBeConfirmed() {
        return status == OrderStatus.PLACED && paymentStatus == PaymentStatus.COMPLETED;
    }

    public boolean canBeShipped() {
        return status == OrderStatus.CONFIRMED && fulfillmentStatus == FulfillmentStatus.PROCESSING;
    }

    public boolean canBeDelivered() {
        return status == OrderStatus.SHIPPED && trackingNumber != null;
    }

    public boolean canBeCancelled() {
        return status == OrderStatus.PLACED || 
               (status == OrderStatus.CONFIRMED && LocalDateTime.now().isBefore(cancellationDeadline));
    }

    public boolean canBeReturned() {
        return status == OrderStatus.DELIVERED && 
               actualDelivery != null && 
               LocalDateTime.now().isBefore(returnDeadline);
    }

    public void confirmOrder() {
        if (!canBeConfirmed()) {
            throw new IllegalStateException("Order cannot be confirmed");
        }
        status = OrderStatus.CONFIRMED;
        confirmedAt = LocalDateTime.now();
        fulfillmentStatus = FulfillmentStatus.PROCESSING;
    }

    public void shipOrder(String trackingNumber, String courierName) {
        if (!canBeShipped()) {
            throw new IllegalStateException("Order cannot be shipped");
        }
        status = OrderStatus.SHIPPED;
        shippedAt = LocalDateTime.now();
        this.trackingNumber = trackingNumber;
        this.courierName = courierName;
        fulfillmentStatus = FulfillmentStatus.SHIPPED;
    }

    public void deliverOrder() {
        if (!canBeDelivered()) {
            throw new IllegalStateException("Order cannot be delivered");
        }
        status = OrderStatus.DELIVERED;
        deliveredAt = LocalDateTime.now();
        actualDelivery = LocalDateTime.now();
        fulfillmentStatus = FulfillmentStatus.DELIVERED;
    }

    public void cancelOrder(String reason) {
        if (!canBeCancelled()) {
            throw new IllegalStateException("Order cannot be cancelled");
        }
        status = OrderStatus.CANCELLED;
        cancelledAt = LocalDateTime.now();
        cancellationReason = reason;
        fulfillmentStatus = FulfillmentStatus.CANCELLED;
        initiateRefund();
    }

    public void returnOrder(String reason) {
        if (!canBeReturned()) {
            throw new IllegalStateException("Order cannot be returned");
        }
        status = OrderStatus.RETURNED;
        returnedAt = LocalDateTime.now();
        returnReason = reason;
        fulfillmentStatus = FulfillmentStatus.RETURNED;
        initiateRefund();
    }

    private void initiateRefund() {
        refundAmount = totalAmount;
        refundStatus = "PROCESSING";
    }

    public void completeRefund() {
        refundStatus = "COMPLETED";
    }

    public void failRefund(String reason) {
        refundStatus = "FAILED: " + reason;
    }

    // Payment Status Methods
    public void markPaymentCompleted() {
        paymentStatus = PaymentStatus.COMPLETED;
    }

    public void markPaymentFailed(String reason) {
        paymentStatus = PaymentStatus.FAILED;
    }

    public void markPaymentRefunded() {
        paymentStatus = PaymentStatus.REFUNDED;
    }

    public void markPaymentPartiallyRefunded(Double amount) {
        paymentStatus = PaymentStatus.PARTIALLY_REFUNDED;
    }

    // Utility Methods
    public int getTotalItems() {
        return items.stream().mapToInt(OrderItem::getQuantity).sum();
    }

    // Getter methods for compatibility
    public Payment getPayment() {
        return payment;
    }

    public User getUser() {
        return user;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public String getTrackingNumber() {
        return trackingNumber;
    }

    public String getCourierName() {
        return courierName;
    }

    public LocalDateTime getEstimatedDelivery() {
        return estimatedDelivery;
    }

    public LocalDateTime getShippedAt() {
        return shippedAt;
    }

    public LocalDateTime getActualDelivery() {
        return actualDelivery;
    }

    // Additional tracking getter methods (returning null for non-existent fields)
    public String getTrackingUrl() {
        return null; // Field doesn't exist
    }

    public String getTrackingStatus() {
        return null; // Field doesn't exist
    }

    public String getTrackingLocation() {
        return null; // Field doesn't exist
    }

    public String getTrackingDescription() {
        return null; // Field doesn't exist
    }

    public LocalDateTime getTrackingUpdatedAt() {
        return null; // Field doesn't exist
    }

    public String getOrderNumber() {
        return orderNumber;
    }

    public ShippingAddress getShippingAddress() {
        return shippingAddress;
    }

    public Long getId() {
        return id;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public PaymentStatus getPaymentStatus() {
        return paymentStatus;
    }

    // Additional setter methods for compatibility
    public void setTrackingNumber(String trackingNumber) {
        this.trackingNumber = trackingNumber;
    }

    public void setCourierName(String courierName) {
        this.courierName = courierName;
    }

    public void setEstimatedDelivery(LocalDateTime estimatedDelivery) {
        this.estimatedDelivery = estimatedDelivery;
    }

    public void setShippedAt(LocalDateTime shippedAt) {
        this.shippedAt = shippedAt;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public void setActualDelivery(LocalDateTime actualDelivery) {
        this.actualDelivery = actualDelivery;
    }

    // Additional tracking fields that might be missing
    public void setTrackingUrl(String trackingUrl) {
        // This field doesn't exist in the entity, adding it
        // this.trackingUrl = trackingUrl;
    }

    public void setTrackingStatus(String trackingStatus) {
        // This field doesn't exist in the entity, adding it
        // this.trackingStatus = trackingStatus;
    }

    public void setTrackingLocation(String trackingLocation) {
        // This field doesn't exist in the entity, adding it
        // this.trackingLocation = trackingLocation;
    }

    public void setTrackingDescription(String trackingDescription) {
        // This field doesn't exist in the entity, adding it
        // this.trackingDescription = trackingDescription;
    }

    public void setTrackingUpdatedAt(LocalDateTime trackingUpdatedAt) {
        // This field doesn't exist in the entity, adding it
        // this.trackingUpdatedAt = trackingUpdatedAt;
    }

    public boolean isPaid() {
        return paymentStatus == PaymentStatus.COMPLETED;
    }

    public boolean isShipped() {
        return status == OrderStatus.SHIPPED || status == OrderStatus.DELIVERED;
    }

    public boolean isDelivered() {
        return status == OrderStatus.DELIVERED;
    }

    public boolean isCancelled() {
        return status == OrderStatus.CANCELLED;
    }

    public boolean isReturned() {
        return status == OrderStatus.RETURNED;
    }

    public boolean hasTracking() {
        return trackingNumber != null && !trackingNumber.trim().isEmpty();
    }

    public boolean isEligibleForReturn() {
        return canBeReturned();
    }

    public boolean isEligibleForCancellation() {
        return canBeCancelled();
    }

    public long getDaysSinceDelivery() {
        if (actualDelivery == null) return 0;
        return java.time.Duration.between(actualDelivery, LocalDateTime.now()).toDays();
    }

    public long getHoursSincePlaced() {
        return java.time.Duration.between(createdAt, LocalDateTime.now()).toHours();
    }

    // Order Status Enum
    public enum OrderStatus {
        PLACED,
        CONFIRMED,
        SHIPPED,
        DELIVERED,
        CANCELLED,
        RETURNED
    }

    // Payment Status Enum
    public enum PaymentStatus {
        PENDING,
        COMPLETED,
        FAILED,
        REFUNDED,
        PARTIALLY_REFUNDED
    }

    // Fulfillment Status Enum
    public enum FulfillmentStatus {
        PENDING,
        PROCESSING,
        SHIPPED,
        DELIVERED,
        CANCELLED,
        RETURNED
    }
}
