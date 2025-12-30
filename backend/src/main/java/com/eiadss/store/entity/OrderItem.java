package com.eiadss.store.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "order_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "variant_id")
    private ProductVariant variant;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(name = "unit_price", nullable = false)
    private Double unitPrice;

    @Column(name = "total_price", nullable = false)
    private Double totalPrice;

    @Column(name = "discount_amount")
    private Double discountAmount;

    @Column(name = "tax_amount")
    private Double taxAmount;

    @Column(name = "final_price", nullable = false)
    private Double finalPrice;

    @Column(name = "currency", nullable = false)
    private String currency = "USD";

    @Column(name = "product_name", nullable = false)
    private String productName;

    @Column(name = "product_sku")
    private String productSku;

    @Column(name = "variant_name")
    private String variantName;

    @Column(name = "variant_sku")
    private String variantSku;

    @Column(name = "product_image")
    private String productImage;

    @Column(name = "product_description")
    @Column(columnDefinition = "TEXT")
    private String productDescription;

    @Column(name = "status", nullable = false)
    private String status = "ACTIVE";

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (totalPrice == null && unitPrice != null && quantity != null) {
            totalPrice = unitPrice * quantity;
        }
        if (finalPrice == null) {
            finalPrice = totalPrice - (discountAmount != null ? discountAmount : 0.0) + (taxAmount != null ? taxAmount : 0.0);
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        // Recalculate prices
        if (unitPrice != null && quantity != null) {
            totalPrice = unitPrice * quantity;
        }
        finalPrice = totalPrice - (discountAmount != null ? discountAmount : 0.0) + (taxAmount != null ? taxAmount : 0.0);
    }

    // Business logic methods
    public Double getEffectivePrice() {
        return finalPrice != null ? finalPrice : totalPrice;
    }

    public boolean isActive() {
        return "ACTIVE".equalsIgnoreCase(status);
    }

    public void cancelItem() {
        this.status = "CANCELLED";
    }

    public void returnItem() {
        this.status = "RETURNED";
    }

    public void exchangeItem() {
        this.status = "EXCHANGED";
    }
}
