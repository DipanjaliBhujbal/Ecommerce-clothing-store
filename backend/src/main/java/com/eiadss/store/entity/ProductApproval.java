package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "product_approval")
public class ProductApproval {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "product_id", nullable = false)
    private Long productId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "admin_id", nullable = false)
    private Long adminId;

    @Column(name = "status", nullable = false)
    private String status;

    @Column(name = "reason", nullable = true)
    private String reason;

    @Column(name = "admin_notes", nullable = true)
    private String adminNotes;

    @Column(name = "requested_at", nullable = false)
    private LocalDateTime requestedAt;

    @Column(name = "reviewed_at", nullable = false)
    private LocalDateTime reviewedAt;

    @Column(name = "approved_at", nullable = false)
    private LocalDateTime approvedAt;

    @Column(name = "rejected_at", nullable = false)
    private LocalDateTime rejectedAt;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Status enum
    public enum Status {
        PENDING,
        APPROVED,
        REJECTED
    }

    // Reason enum
    public enum Reason {
        QUALITY_ISSUE,
        WRONG_ITEM,
        DAMAGED_IN_TRANSIT,
        CUSTOMER_REQUEST,
        ADMIN_DECISION,
        PRICING_MISMATCH,
        OUT_OF_STOCK,
        POLICY_VIOLATION,
        DUPLICATE_ORDER
    }

    // Constructors
    public ProductApproval() {
        this.status = Status.PENDING;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public ProductApproval(Long productId, Long userId) {
        this.productId = productId;
        this.userId = userId;
        this.status = Status.PENDING;
        this.requestedAt = LocalDateTime.now();
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public ProductApproval(Long productId, Long userId, String reason) {
        this.productId = productId;
        this.userId = userId;
        this.reason = reason;
        this.status = Status.PENDING;
        this.requestedAt = LocalDateTime.now();
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }

    public void setId(Long id) { this.id = id; }

    public Long getProductId() { return productId; }

    public void setProductId(Long productId) { this.productId = productId; }

    public Long getUserId() { return userId; }

    public void setUserId(Long userId) { this.userId = userId; }

    public Long getAdminId() { return adminId; }

    public void setAdminId(Long adminId) { this.adminId = adminId; }

    public String getStatus() { return status; }

    public void setStatus(String status) { this.status = status; }

    public String getReason() { return reason; }

    public void setReason(String reason) { this.reason = reason; }

    public String getAdminNotes() { return adminNotes; }

    public void setAdminNotes(String adminNotes) { this.adminNotes = adminNotes; }

    public LocalDateTime getRequestedAt() { return requestedAt; }

    public void setRequestedAt(LocalDateTime requestedAt) { this.requestedAt = requestedAt; }

    public LocalDateTime getReviewedAt() { return reviewedAt; }

    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }

    public LocalDateTime getApprovedAt() { return approvedAt; }

    public void setApprovedAt(LocalDateTime approvedAt) { this.approvedAt = approvedAt; }

    public LocalDateTime getRejectedAt() { return rejectedAt; }

    public void setRejectedAt(LocalDateTime rejectedAt) { this.rejectedAt = rejectedAt; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Business Methods
    public boolean canBeApproved() {
        return status == Status.PENDING;
    }

    public boolean canBeRejected() {
        return status == Status.PENDING || status == Status.APPROVED;
    }

    public boolean isPending() {
        return status == Status.PENDING;
    }

    public boolean isApproved() {
        return status == Status.APPROVED;
    }

    public boolean isRejected() {
        return status == Status.REJECTED;
    }

    public void approve(Long adminId, String adminNotes) {
        this.adminId = adminId;
        this.status = Status.APPROVED;
        this.approvedAt = LocalDateTime.now();
        this.adminNotes = adminNotes;
        this.updatedAt = LocalDateTime.now();
    }

    public void reject(Long adminId, String reason) {
        this.adminId = adminId;
        this.status = Status.REJECTED;
        this.reason = reason;
        this.rejectedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public void markReviewed(Long adminId) {
        this.adminId = adminId;
        this.status = Status.REVIEWED;
        this.reviewedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Static factory methods
    public static ProductApproval createPending(Long productId, Long userId, String reason) {
        ProductApproval approval = new ProductApproval(productId, userId, reason);
        return approval;
    }

    public static ProductApproval createApproved(Long productId, Long userId, String adminNotes) {
        ProductApproval approval = new ProductApproval(productId, userId);
        approval.setStatus(Status.APPROVED);
        approval.setAdminId(userId); // Assuming admin is the one approving
        approval.setApprovedAt(LocalDateTime.now());
        approval.setAdminNotes(adminNotes);
        return approval;
    }

    public static ProductApproval createRejected(Long productId, Long userId, String reason) {
        ProductApproval approval = new ProductApproval(productId, userId, reason);
        approval.setStatus(Status.REJECTED);
        approval.setAdminId(userId); // Assuming admin is the one rejecting
        approval.setRejectedAt(LocalDateTime.now());
        approval.setReason(reason);
        return approval;
    }
}
