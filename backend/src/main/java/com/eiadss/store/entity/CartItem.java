package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "cart_item")
public class CartItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cartId")
    private Cart cart;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "productVariantId")
    private ProductVariant productVariant;

    @Column(name = "quantity")
    private Integer quantity;

    @Column(name = "unitPrice")
    private Double unitPrice;

    @Column(name = "totalPrice")
    private Double totalPrice;

    @Column(name = "addedAt")
    private LocalDateTime addedAt;

    @Column(name = "updatedAt")
    private LocalDateTime updatedAt;

    public CartItem() {
        this.addedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public CartItem(Cart cart, ProductVariant productVariant, Integer quantity) {
        this();
        this.cart = cart;
        this.productVariant = productVariant;
        this.quantity = quantity;
        this.unitPrice = productVariant.getCurrentPrice();
        this.totalPrice = this.unitPrice * quantity;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Cart getCart() {
        return cart;
    }

    public void setCart(Cart cart) {
        this.cart = cart;
    }

    public ProductVariant getProductVariant() {
        return productVariant;
    }

    public void setProductVariant(ProductVariant productVariant) {
        this.productVariant = productVariant;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
        updateTotalPrice();
    }

    public Double getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(Double unitPrice) {
        this.unitPrice = unitPrice;
        updateTotalPrice();
    }

    public Double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }

    public LocalDateTime getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(LocalDateTime addedAt) {
        this.addedAt = addedAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    private void updateTotalPrice() {
        if (unitPrice != null && quantity != null) {
            this.totalPrice = unitPrice * quantity;
        }
        this.updatedAt = LocalDateTime.now();
    }

    public void updatePrice() {
        if (productVariant != null) {
            this.unitPrice = productVariant.getCurrentPrice();
            updateTotalPrice();
        }
    }

    public boolean isInStock() {
        return productVariant != null && 
               productVariant.getStock() != null && 
               productVariant.getStock() > 0 &&
               quantity <= productVariant.getStock();
    }

    public Integer getAvailableStock() {
        return productVariant != null && productVariant.getStock() != null ? 
               productVariant.getStock() : 0;
    }

    public boolean hasDiscount() {
        return productVariant != null && productVariant.hasDiscount();
    }

    public Double getDiscountAmount() {
        if (productVariant != null && productVariant.hasDiscount()) {
            return productVariant.getPrice() - productVariant.getCurrentPrice();
        }
        return 0.0;
    }

    public Double getDiscountPercentage() {
        if (productVariant != null) {
            return productVariant.getDiscountPercentage();
        }
        return 0.0;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof CartItem)) return false;
        CartItem cartItem = (CartItem) o;
        return Objects.equals(getId(), cartItem.getId()) &&
               Objects.equals(getCart(), cartItem.getCart()) &&
               Objects.equals(getProductVariant(), cartItem.getProductVariant());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getCart(), getProductVariant());
    }

    @Override
    public String toString() {
        return "CartItem{" +
                "id=" + id +
                ", quantity=" + quantity +
                ", unitPrice=" + unitPrice +
                ", totalPrice=" + totalPrice +
                ", productVariant=" + (productVariant != null ? productVariant.getId() : null) +
                ", addedAt=" + addedAt +
                '}';
    }
}
