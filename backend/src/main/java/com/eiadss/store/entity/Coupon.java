package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "coupon")
public class Coupon {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = "code", unique = true, nullable = false)
    private String code;

    @Column(name = "description")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "discountType")
    private DiscountType discountType;

    @Column(name = "discountValue")
    private Double discountValue;

    @Column(name = "minimumAmount")
    private Double minimumAmount;

    @Column(name = "maximumDiscount")
    private Double maximumDiscount;

    @Column(name = "usageLimit")
    private Integer usageLimit;

    @Column(name = "usageLimitPerUser")
    private Integer usageLimitPerUser;

    @Column(name = "usedCount")
    private Integer usedCount = 0;

    @Column(name = "isActive")
    private Boolean isActive = true;

    @Column(name = "startDate")
    private LocalDateTime startDate;

    @Column(name = "endDate")
    private LocalDateTime endDate;

    @Column(name = "createdAt")
    private LocalDateTime createdAt;

    @Column(name = "updatedAt")
    private LocalDateTime updatedAt;

    @Column(name = "applicableProducts")
    private String applicableProducts; // JSON array of product IDs

    @Column(name = "applicableCategories")
    private String applicableCategories; // JSON array of category names

    public enum DiscountType {
        PERCENTAGE,
        FLAT_AMOUNT,
        FREE_SHIPPING
    }

    public Coupon() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public Coupon(String code, String description, DiscountType discountType, Double discountValue) {
        this();
        this.code = code.toUpperCase();
        this.description = description;
        this.discountType = discountType;
        this.discountValue = discountValue;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code.toUpperCase();
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public DiscountType getDiscountType() {
        return discountType;
    }

    public void setDiscountType(DiscountType discountType) {
        this.discountType = discountType;
    }

    public Double getDiscountValue() {
        return discountValue;
    }

    public void setDiscountValue(Double discountValue) {
        this.discountValue = discountValue;
    }

    public Double getMinimumAmount() {
        return minimumAmount;
    }

    public void setMinimumAmount(Double minimumAmount) {
        this.minimumAmount = minimumAmount;
    }

    public Double getMaximumDiscount() {
        return maximumDiscount;
    }

    public void setMaximumDiscount(Double maximumDiscount) {
        this.maximumDiscount = maximumDiscount;
    }

    public Integer getUsageLimit() {
        return usageLimit;
    }

    public void setUsageLimit(Integer usageLimit) {
        this.usageLimit = usageLimit;
    }

    public Integer getUsageLimitPerUser() {
        return usageLimitPerUser;
    }

    public void setUsageLimitPerUser(Integer usageLimitPerUser) {
        this.usageLimitPerUser = usageLimitPerUser;
    }

    public Integer getUsedCount() {
        return usedCount;
    }

    public void setUsedCount(Integer usedCount) {
        this.usedCount = usedCount;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public LocalDateTime getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDateTime startDate) {
        this.startDate = startDate;
    }

    public LocalDateTime getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDateTime endDate) {
        this.endDate = endDate;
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

    public String getApplicableProducts() {
        return applicableProducts;
    }

    public void setApplicableProducts(String applicableProducts) {
        this.applicableProducts = applicableProducts;
    }

    public String getApplicableCategories() {
        return applicableCategories;
    }

    public void setApplicableCategories(String applicableCategories) {
        this.applicableCategories = applicableCategories;
    }

    public boolean isValid() {
        LocalDateTime now = LocalDateTime.now();
        return isActive && 
               (startDate == null || !now.isBefore(startDate)) && 
               (endDate == null || !now.isAfter(endDate)) &&
               (usageLimit == null || usedCount < usageLimit);
    }

    public boolean canBeUsedByUser(Integer userUsageCount) {
        return isValid() && 
               (usageLimitPerUser == null || userUsageCount < usageLimitPerUser);
    }

    public Double calculateDiscount(Double cartAmount) {
        if (!isValid() || (minimumAmount != null && cartAmount < minimumAmount)) {
            return 0.0;
        }

        Double discount = 0.0;
        
        switch (discountType) {
            case PERCENTAGE:
                discount = cartAmount * (discountValue / 100);
                break;
            case FLAT_AMOUNT:
                discount = discountValue;
                break;
            case FREE_SHIPPING:
                // This would be handled in the pricing service
                discount = 0.0;
                break;
        }

        // Apply maximum discount limit if set
        if (maximumDiscount != null && discount > maximumDiscount) {
            discount = maximumDiscount;
        }

        // Discount cannot exceed cart amount
        if (discount > cartAmount) {
            discount = cartAmount;
        }

        return discount;
    }

    public void incrementUsage() {
        this.usedCount++;
        this.updatedAt = LocalDateTime.now();
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Coupon)) return false;
        Coupon coupon = (Coupon) o;
        return Objects.equals(getId(), coupon.getId()) &&
               Objects.equals(getCode(), coupon.getCode());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getCode());
    }

    @Override
    public String toString() {
        return "Coupon{" +
                "id=" + id +
                ", code='" + code + '\'' +
                ", discountType=" + discountType +
                ", discountValue=" + discountValue +
                ", isActive=" + isActive +
                ", usedCount=" + usedCount +
                ", usageLimit=" + usageLimit +
                '}';
    }
}
