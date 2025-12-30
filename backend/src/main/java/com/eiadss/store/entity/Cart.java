package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "cart")
public class Cart {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "userId")
    private User user;

    @Column(name = "sessionId")
    private String sessionId;

    @Column(name = "isActive")
    private Boolean isActive = true;

    @Column(name = "createdAt")
    private LocalDateTime createdAt;

    @Column(name = "updatedAt")
    private LocalDateTime updatedAt;

    @Column(name = "expiresAt")
    private LocalDateTime expiresAt;

    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<CartItem> items;

    public Cart() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.expiresAt = LocalDateTime.now().plusDays(30); // Guest carts expire after 30 days
    }

    public Cart(User user) {
        this();
        this.user = user;
    }

    public Cart(String sessionId) {
        this();
        this.sessionId = sessionId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }

    public List<CartItem> getItems() {
        return items;
    }

    public void setItems(List<CartItem> items) {
        this.items = items;
    }

    public boolean isGuestCart() {
        return user == null && sessionId != null;
    }

    public boolean isUserCart() {
        return user != null;
    }

    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiresAt);
    }

    public void extendExpiration() {
        this.expiresAt = LocalDateTime.now().plusDays(30);
        this.updatedAt = LocalDateTime.now();
    }

    public int getTotalItems() {
        if (items == null || items.isEmpty()) {
            return 0;
        }
        return items.stream()
                .mapToInt(item -> item.getQuantity())
                .sum();
    }

    public Double getSubtotal() {
        if (items == null || items.isEmpty()) {
            return 0.0;
        }
        return items.stream()
                .mapToDouble(item -> item.getTotalPrice())
                .sum();
    }

    public void addItem(CartItem item) {
        if (items == null) {
            items = new java.util.ArrayList<>();
        }
        
        // Check if item already exists
        for (CartItem existingItem : items) {
            if (existingItem.getProductVariant().getId().equals(item.getProductVariant().getId())) {
                existingItem.setQuantity(existingItem.getQuantity() + item.getQuantity());
                existingItem.setUpdatedAt(LocalDateTime.now());
                this.updatedAt = LocalDateTime.now();
                return;
            }
        }
        
        items.add(item);
        this.updatedAt = LocalDateTime.now();
    }

    public void removeItem(Long productVariantId) {
        if (items != null) {
            items.removeIf(item -> item.getProductVariant().getId().equals(productVariantId));
            this.updatedAt = LocalDateTime.now();
        }
    }

    public void updateItemQuantity(Long productVariantId, Integer quantity) {
        if (items != null) {
            for (CartItem item : items) {
                if (item.getProductVariant().getId().equals(productVariantId)) {
                    if (quantity <= 0) {
                        removeItem(productVariantId);
                    } else {
                        item.setQuantity(quantity);
                        item.setUpdatedAt(LocalDateTime.now());
                    }
                    this.updatedAt = LocalDateTime.now();
                    return;
                }
            }
        }
    }

    public void clearCart() {
        if (items != null) {
            items.clear();
        }
        this.updatedAt = LocalDateTime.now();
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Cart)) return false;
        Cart cart = (Cart) o;
        return Objects.equals(getId(), cart.getId()) &&
               Objects.equals(getUser(), cart.getUser()) &&
               Objects.equals(getSessionId(), cart.getSessionId());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getUser(), getSessionId());
    }

    @Override
    public String toString() {
        return "Cart{" +
                "id=" + id +
                ", user=" + (user != null ? user.getId() : null) +
                ", sessionId='" + sessionId + '\'' +
                ", isActive=" + isActive +
                ", totalItems=" + getTotalItems() +
                ", subtotal=" + getSubtotal() +
                '}';
    }
}
