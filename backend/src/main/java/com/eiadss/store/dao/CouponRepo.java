package com.eiadss.store.dao;

import com.eiadss.store.entity.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CouponRepo extends JpaRepository<Coupon, Long> {
    Optional<Coupon> findByCode(String code);
    
    List<Coupon> findByIsActive(Boolean isActive);
    
    @Query("SELECT c FROM Coupon c WHERE c.code = :code AND c.isActive = true")
    Optional<Coupon> findActiveCouponByCode(@Param("code") String code);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now)")
    List<Coupon> findValidCoupons(@Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now) AND c.usageLimit > c.usedCount")
    List<Coupon> findAvailableCoupons(@Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.code = :code AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now)")
    Optional<Coupon> findValidCouponByCode(@Param("code") String code, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usageLimit > c.usedCount")
    List<Coupon> findCouponsWithRemainingUsage();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now) ORDER BY c.discountValue DESC")
    List<Coupon> findValidCouponsOrderByDiscount(@Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now) ORDER BY c.createdAt DESC")
    List<Coupon> findValidCouponsOrderByCreated(@Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.discountType = :discountType")
    List<Coupon> findByDiscountType(@Param("discountType") Coupon.DiscountType discountType);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.minimumAmount <= :amount AND (c.endDate IS NULL OR c.endDate >= :now)")
    List<Coupon> findCouponsApplicableToAmount(@Param("amount") Double amount, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usageLimitPerUser > :userUsageCount")
    List<Coupon> findCouponsAvailableForUser(@Param("userUsageCount") Integer userUsageCount);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.applicableCategories IS NOT NULL AND c.applicableCategories LIKE %:category%")
    List<Coupon> findCouponsForCategory(@Param("category") String category, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.applicableProducts IS NOT NULL AND c.applicableProducts LIKE %:productId%")
    List<Coupon> findCouponsForProduct(@Param("productId") String productId, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.minimumAmount IS NOT NULL")
    List<Coupon> findCouponsWithMinimumAmount();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.maximumDiscount IS NOT NULL")
    List<Coupon> findCouponsWithMaximumDiscount();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usageLimit IS NOT NULL")
    List<Coupon> findCouponsWithUsageLimit();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usageLimitPerUser IS NOT NULL")
    List<Coupon> findCouponsWithUsageLimitPerUser();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate IS NOT NULL AND c.endDate IS NOT NULL")
    List<Coupon> findCouponsWithDateRange();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND c.endDate >= :now AND c.minimumAmount <= :amount AND c.discountType = :discountType")
    List<Coupon> findCouponsForAmountAndType(@Param("amount") Double amount, @Param("discountType") Coupon.DiscountType discountType, @Param("now") LocalDateTime now);
    
    @Query("SELECT COUNT(c) FROM Coupon c WHERE c.isActive = true")
    Long countActiveCoupons();
    
    @Query("SELECT COUNT(c) FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now)")
    Long countValidCoupons(@Param("now") LocalDateTime now);
    
    @Query("SELECT COUNT(c) FROM Coupon c WHERE c.isActive = true AND c.usageLimit > c.usedCount")
    Long countAvailableCoupons();
    
    @Query("SELECT SUM(c.usedCount) FROM Coupon c WHERE c.isActive = true")
    Long getTotalUsedCount();
    
    @Query("SELECT SUM(c.usageLimit) FROM Coupon c WHERE c.isActive = true AND c.usageLimit IS NOT NULL")
    Long getTotalUsageLimit();
    
    @Query("SELECT AVG(c.discountValue) FROM Coupon c WHERE c.isActive = true AND c.discountType = 'PERCENTAGE'")
    Double getAveragePercentageDiscount();
    
    @Query("SELECT AVG(c.discountValue) FROM Coupon c WHERE c.isActive = true AND c.discountType = 'FLAT_AMOUNT'")
    Double getAverageFlatDiscount();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.description LIKE %:keyword%")
    List<Coupon> searchCouponsByDescription(@Param("keyword") String keyword);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.code LIKE %:keyword%")
    List<Coupon> searchCouponsByCode(@Param("keyword") String keyword);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND (:categoryId IS NULL OR c.applicableCategories LIKE %:categoryId%)")
    List<Coupon> findCouponsByCategoryFilter(@Param("categoryId") String categoryId, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND (:productId IS NULL OR c.applicableProducts LIKE %:productId%)")
    List<Coupon> findCouponsByProductFilter(@Param("productId") String productId, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.minimumAmount <= :amount AND c.maximumDiscount >= :discount")
    List<Coupon> findCouponsForAmountRange(@Param("amount") Double amount, @Param("discount") Double discount, @Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usedCount >= :minUsage")
    List<Coupon> findCouponsWithMinUsage(@Param("minUsage") Integer minUsage);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usedCount < :maxUsage")
    List<Coupon> findCouponsWithMaxUsage(@Param("maxUsage") Integer maxUsage);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate > :now")
    List<Coupon> findUpcomingCoupons(@Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.endDate < :now")
    List<Coupon> findExpiredCoupons(@Param("now") LocalDateTime now);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.startDate <= :now AND (c.endDate IS NULL OR c.endDate >= :now) AND (:categoryId IS NULL OR c.applicableCategories LIKE %:categoryId%) AND (:productId IS NULL OR c.applicableProducts LIKE %:productId%) AND (:minAmount IS NULL OR c.minimumAmount <= :amount)")
    List<Coupon> findCouponsWithAllFilters(@Param("categoryId") String categoryId, @Param("productId") String productId, @Param("amount") Double amount, @Param("now") LocalDateTime now);
    
    @Query("SELECT DISTINCT c.discountType FROM Coupon c WHERE c.isActive = true")
    List<Coupon.DiscountType> findAllDiscountTypes();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.createdAt >= :since")
    List<Coupon> findCouponsCreatedSince(@Param("since") LocalDateTime since);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.updatedAt >= :since")
    List<Coupon> findCouponsUpdatedSince(@Param("since") LocalDateTime since);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usedCount = 0")
    List<Coupon> findUnusedCoupons();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usedCount > 0")
    List<Coupon> findUsedCoupons();
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.usedCount >= :usageThreshold")
    List<Coupon> findFrequentlyUsedCoupons(@Param("usageThreshold") Integer usageThreshold);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.discountValue >= :minValue")
    List<Coupon> findCouponsWithMinDiscountValue(@Param("minValue") Double minValue);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.discountValue <= :maxValue")
    List<Coupon> findCouponsWithMaxDiscountValue(@Param("maxValue") Double maxValue);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.code IN :codes")
    List<Coupon> findByCodes(@Param("codes") List<String> codes);
    
    @Query("SELECT c FROM Coupon c WHERE c.isActive = true AND c.id IN :ids")
    List<Coupon> findByIds(@Param("ids") List<Long> ids);
}
