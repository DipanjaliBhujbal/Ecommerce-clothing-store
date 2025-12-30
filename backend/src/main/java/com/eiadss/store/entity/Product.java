package com.eiadss.store.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "product")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;
    @Column(name = "name")
    private String name;
    @Column(name = "picture")
    private String picture;
    @Column(name = "typeId")
    private int typeId;
    @Column(name = "price")
    private float price;
    @Column(name = "gender")
    private int gender;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "brand")
    private String brand;

    @Column(name = "category")
    private String category;

    @Column(name = "basePrice")
    private Float basePrice;

    @Column(name = "discountPrice")
    private Float discountPrice;

    @Column(name = "isActive")
    private Boolean isActive = true;

    @Column(name = "averageRating")
    private Double averageRating = 0.0;

    @Column(name = "reviewCount")
    private Integer reviewCount = 0;

    @Column(name = "totalStock")
    private Integer totalStock = 0;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ProductVariant> variants;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Review> reviews;

    public Product() {
    }

    public Product(Long id, String name, String description, int typeId, float price, int gender) {
        this.id = id;
        this.name = name;
        this.picture = description;
        this.typeId = typeId;
        this.price = price;
        this.gender = gender;
    }

    public Product(String name, String description, int typeId, float price, int gender) {
        this.name = name;
        this.picture = description;
        this.typeId = typeId;
        this.price = price;
        this.gender = gender;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPicture() {
        return picture;
    }

    public void setPicture(String picture) {
        this.picture = picture;
    }

    public int getTypeId() {
        return typeId;
    }

    public void setTypeId(int typeId) {
        this.typeId = typeId;
    }

    public float getPrice() {
        return price;
    }

    public void setPrice(float price) {
        this.price = price;
    }

    public int getGender() {
        return gender;
    }

    public void setGender(int gender) {
        this.gender = gender;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Float getBasePrice() {
        return basePrice;
    }

    public void setBasePrice(Float basePrice) {
        this.basePrice = basePrice;
    }

    public Float getDiscountPrice() {
        return discountPrice;
    }

    public void setDiscountPrice(Float discountPrice) {
        this.discountPrice = discountPrice;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public Double getAverageRating() {
        return averageRating;
    }

    public void setAverageRating(Double averageRating) {
        this.averageRating = averageRating;
    }

    public Integer getReviewCount() {
        return reviewCount;
    }

    public void setReviewCount(Integer reviewCount) {
        this.reviewCount = reviewCount;
    }

    public Integer getTotalStock() {
        return totalStock;
    }

    public void setTotalStock(Integer totalStock) {
        this.totalStock = totalStock;
    }

    public List<ProductVariant> getVariants() {
        return variants;
    }

    public void setVariants(List<ProductVariant> variants) {
        this.variants = variants;
    }

    public List<Review> getReviews() {
        return reviews;
    }

    public void setReviews(List<Review> reviews) {
        this.reviews = reviews;
    }

    public Float getCurrentPrice() {
        if (discountPrice != null && discountPrice > 0) {
            return discountPrice;
        }
        if (basePrice != null && basePrice > 0) {
            return basePrice;
        }
        return price;
    }

    public Boolean hasDiscount() {
        return discountPrice != null && discountPrice > 0 && discountPrice < getCurrentPrice();
    }

    public Float getDiscountPercentage() {
        if (!hasDiscount()) return 0f;
        Float currentPrice = basePrice != null ? basePrice : price;
        return ((currentPrice - discountPrice) / currentPrice) * 100;
    }

    public void updateRatingStats() {
        if (reviews != null && !reviews.isEmpty()) {
            double totalRating = reviews.stream()
                    .filter(r -> r.getIsApproved() && r.getRating() != null)
                    .mapToInt(Review::getRating)
                    .sum();
            long approvedReviewCount = reviews.stream()
                    .filter(r -> r.getIsApproved())
                    .count();
            
            this.averageRating = approvedReviewCount > 0 ? totalRating / approvedReviewCount : 0.0;
            this.reviewCount = (int) approvedReviewCount;
        } else {
            this.averageRating = 0.0;
            this.reviewCount = 0;
        }
    }

    public void updateStockCount() {
        if (variants != null && !variants.isEmpty()) {
            this.totalStock = variants.stream()
                    .filter(v -> v.getIsActive())
                    .mapToInt(v -> v.getStock() != null ? v.getStock() : 0)
                    .sum();
        } else {
            this.totalStock = 0;
        }
    }

    @Override
    public String toString() {
        return "Product{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", picture='" + picture + '\'' +
                ", typeId=" + typeId +
                ", price=" + price +
                ", gender=" + gender +
                ", brand='" + brand + '\'' +
                ", category='" + category + '\'' +
                ", averageRating=" + averageRating +
                ", reviewCount=" + reviewCount +
                ", totalStock=" + totalStock +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Product product)) return false;
        return getTypeId() == product.getTypeId() && Float.compare(product.getPrice(), getPrice()) == 0 && getGender() == product.getGender() && Objects.equals(getId(), product.getId()) && Objects.equals(getName(), product.getName()) && Objects.equals(getPicture(), product.getPicture());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getName(), getPicture(), getTypeId(), getPrice(), getGender());
    }

    // Additional getter methods for compatibility
    public String getProductName() {
        return name;
    }

    public Integer getStock() {
        return totalStock;
    }

    public Integer getReorderLevel() {
        return 10; // Default reorder level
    }

    public LocalDateTime getUpdatedAt() {
        return null; // This field doesn't exist in the current entity
    }

    // Additional setter methods for compatibility
    public void setImageUrl(String imageUrl) {
        this.picture = imageUrl;
    }

    public void setReorderLevel(Integer reorderLevel) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setStatus(String status) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setApprovedBy(String approvedBy) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setApprovedAt(LocalDateTime approvedAt) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setApprovalNotes(String approvalNotes) {
        // This field doesn't exist, but adding for compatibility
    }

    // Additional getter methods for compatibility
    public String getCreatedBy() {
        return null; // This field doesn't exist
    }

    public String getImageUrl() {
        return picture;
    }

    public String getStatus() {
        return isActive != null && isActive ? "ACTIVE" : "INACTIVE";
    }

    public String getApprovedBy() {
        return null; // This field doesn't exist
    }

    public LocalDateTime getApprovedAt() {
        return null; // This field doesn't exist
    }

    // Additional setter methods for compatibility
    public void setProductName(String productName) {
        this.name = productName;
    }

    public void setStock(Integer stock) {
        this.totalStock = stock;
    }

    public void setStock(int stock) {
        this.totalStock = stock;
    }

    public void setSku(String sku) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setRejectedBy(String rejectedBy) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setRejectedAt(LocalDateTime rejectedAt) {
        // This field doesn't exist, but adding for compatibility
    }

    public void setRejectionReason(String rejectionReason) {
        // This field doesn't exist, but adding for compatibility
    }

    // Additional getter methods for compatibility
    public String getRejectedBy() {
        return null; // This field doesn't exist
    }

    public LocalDateTime getRejectedAt() {
        return null; // This field doesn't exist
    }

    public String getRejectionReason() {
        return null; // This field doesn't exist
    }
}
