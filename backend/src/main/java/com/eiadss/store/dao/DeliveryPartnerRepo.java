package com.eiadss.store.dao;

import com.eiadss.store.entity.DeliveryPartner;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface DeliveryPartnerRepo extends JpaRepository<DeliveryPartner, Long> {

    // Find by status
    List<DeliveryPartner> findByStatus(DeliveryPartner.PartnerStatus status);
    Page<DeliveryPartner> findByStatus(DeliveryPartner.PartnerStatus status, Pageable pageable);

    // Find by partner code
    Optional<DeliveryPartner> findByPartnerCode(String partnerCode);

    // Find active and available partners
    List<DeliveryPartner> findByIsActiveTrueAndIsAvailableTrue();
    Page<DeliveryPartner> findByIsActiveTrueAndIsAvailableTrue(Pageable pageable);

    // Find partners by city/state
    List<DeliveryPartner> findByCity(String city);
    List<DeliveryPartner> findByState(String state);
    List<DeliveryPartner> findByCityAndState(String city, String state);

    // Find partners by rating
    List<DeliveryPartner> findByRatingGreaterThanEqual(Double rating);
    Page<DeliveryPartner> findByRatingGreaterThanEqual(Double rating, Pageable pageable);

    // Find partners with capacity
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.isAvailable = true AND " +
           "(dp.maxCapacity IS NULL OR dp.currentLoad < dp.maxCapacity)")
    List<DeliveryPartner> findAvailablePartnersWithCapacity();

    // Find partners by service area (assuming serviceAreas contains city names)
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.isAvailable = true AND " +
           "dp.serviceAreas LIKE %:city%")
    List<DeliveryPartner> findPartnersByServiceArea(@Param("city") String city);

    // Find partners by load
    List<DeliveryPartner> findByCurrentLoadLessThan(Integer load);
    List<DeliveryPartner> findByCurrentLoadBetween(Integer minLoad, Integer maxLoad);

    // Find partners by delivery performance
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.totalDeliveries >= :minDeliveries AND " +
           "(dp.successfulDeliveries * 1.0 / dp.totalDeliveries) >= :successRate")
    List<DeliveryPartner> findPartnersByPerformance(@Param("minDeliveries") Integer minDeliveries, 
                                                   @Param("successRate") Double successRate);

    // Search functionality
    @Query("SELECT dp FROM DeliveryPartner dp WHERE " +
           "dp.partnerName LIKE %:keyword% OR " +
           "dp.partnerCode LIKE %:keyword% OR " +
           "dp.contactPerson LIKE %:keyword% OR " +
           "dp.city LIKE %:keyword% OR " +
           "dp.state LIKE %:keyword%")
    Page<DeliveryPartner> searchDeliveryPartners(@Param("keyword") String keyword, Pageable pageable);

    // Complex filtering
    @Query("SELECT dp FROM DeliveryPartner dp WHERE " +
           "(:status IS NULL OR dp.status = :status) AND " +
           "(:city IS NULL OR dp.city = :city) AND " +
           "(:state IS NULL OR dp.state = :state) AND " +
           "(:minRating IS NULL OR dp.rating >= :minRating) AND " +
           "(:isActive IS NULL OR dp.isActive = :isActive) AND " +
           "(:isAvailable IS NULL OR dp.isAvailable = :isAvailable) AND " +
           "(:maxLoad IS NULL OR dp.currentLoad <= :maxLoad)")
    Page<DeliveryPartner> findDeliveryPartnersWithFilters(
            @Param("status") DeliveryPartner.PartnerStatus status,
            @Param("city") String city,
            @Param("state") String state,
            @Param("minRating") Double minRating,
            @Param("isActive") Boolean isActive,
            @Param("isAvailable") Boolean isAvailable,
            @Param("maxLoad") Integer maxLoad,
            Pageable pageable
    );

    // Analytics queries
    @Query("SELECT dp.status, COUNT(dp) FROM DeliveryPartner dp GROUP BY dp.status")
    List<Object[]> getPartnerStatusStats();

    @Query("SELECT dp.city, COUNT(dp) FROM DeliveryPartner dp WHERE dp.isActive = true GROUP BY dp.city ORDER BY COUNT(dp) DESC")
    List<Object[]> getPartnerCityStats();

    @Query("SELECT dp.rating, COUNT(dp) FROM DeliveryPartner dp WHERE dp.isActive = true GROUP BY dp.rating ORDER BY dp.rating DESC")
    List<Object[]> getPartnerRatingStats();

    @Query("SELECT dp.totalDeliveries, COUNT(dp) FROM DeliveryPartner dp GROUP BY dp.totalDeliveries ORDER BY dp.totalDeliveries DESC")
    List<Object[]> getPartnerDeliveryStats();

    // Performance metrics
    @Query("SELECT AVG(dp.rating) FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.totalDeliveries > 0")
    Double getAverageRating();

    @Query("SELECT AVG(dp.successfulDeliveries * 1.0 / dp.totalDeliveries) FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.totalDeliveries > 0")
    Double getAverageSuccessRate();

    @Query("SELECT AVG(dp.averageDeliveryTime) FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.averageDeliveryTime IS NOT NULL")
    Double getAverageDeliveryTime();

    @Query("SELECT SUM(dp.currentLoad) FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.isAvailable = true")
    Integer getTotalCurrentLoad();

    @Query("SELECT SUM(dp.maxCapacity) FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.isAvailable = true AND dp.maxCapacity IS NOT NULL")
    Integer getTotalMaxCapacity();

    // Find partners by contract dates
    List<DeliveryPartner> findByContractStartDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    List<DeliveryPartner> findByContractEndDateBetween(LocalDateTime startDate, LocalDateTime endDate);

    // Find partners with expiring contracts
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.contractEndDate BETWEEN :startDate AND :endDate AND dp.isActive = true")
    List<DeliveryPartner> findPartnersWithExpiringContracts(@Param("startDate") LocalDateTime startDate, 
                                                            @Param("endDate") LocalDateTime endDate);

    // Find partners by insurance coverage
    List<DeliveryPartner> findByInsuranceCoverage(Boolean insuranceCoverage);

    // Find partners by cost
    List<DeliveryPartner> findByCostPerDeliveryBetween(Double minCost, Double maxCost);
    List<DeliveryPartner> findByCostPerKmBetween(Double minCost, Double maxCost);

    // Find partners by vehicle types (assuming vehicleTypes is JSON)
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.vehicleTypes LIKE %:vehicleType%")
    List<DeliveryPartner> findPartnersByVehicleType(@Param("vehicleType") String vehicleType);

    // Find partners by load percentage
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.maxCapacity IS NOT NULL AND " +
           "(dp.currentLoad * 100.0 / dp.maxCapacity) >= :loadPercentage")
    List<DeliveryPartner> findPartnersByLoadPercentage(@Param("loadPercentage") Double loadPercentage);

    // Find top performing partners
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.totalDeliveries >= :minDeliveries " +
           "ORDER BY (dp.successfulDeliveries * 1.0 / dp.totalDeliveries) DESC, dp.rating DESC")
    List<DeliveryPartner> findTopPerformingPartners(@Param("minDeliveries") Integer minDeliveries, Pageable pageable);

    // Find partners by last assignment date
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.lastAssignedAt IS NULL OR dp.lastAssignedAt < :cutoffDate")
    List<DeliveryPartner> findIdlePartners(@Param("cutoffDate") LocalDateTime cutoffDate);

    // Find partners by creation date
    List<DeliveryPartner> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<DeliveryPartner> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Count partners by status
    Long countByStatus(DeliveryPartner.PartnerStatus status);

    // Count active partners
    Long countByIsActiveTrue();

    // Count available partners
    Long countByIsActiveTrueAndIsAvailableTrue();

    // Count partners by city
    Long countByCity(String city);

    // Count partners by state
    Long countByState(String state);

    // Find partners with minimum rating and deliveries
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.rating >= :minRating AND dp.totalDeliveries >= :minDeliveries AND dp.isActive = true")
    List<DeliveryPartner> findPartnersByMinRatingAndDeliveries(@Param("minRating") Double minRating, 
                                                               @Param("minDeliveries") Integer minDeliveries);

    // Find partners by multiple criteria
    @Query("SELECT dp FROM DeliveryPartner dp WHERE " +
           "(:isActive IS NULL OR dp.isActive = :isActive) AND " +
           "(:isAvailable IS NULL OR dp.isAvailable = :isAvailable) AND " +
           "(:hasInsurance IS NULL OR dp.insuranceCoverage = :hasInsurance) AND " +
           "(:minRating IS NULL OR dp.rating >= :minRating) AND " +
           "(:maxLoad IS NULL OR dp.currentLoad <= :maxLoad)")
    List<DeliveryPartner> findPartnersByMultipleCriteria(@Param("isActive") Boolean isActive,
                                                          @Param("isAvailable") Boolean isAvailable,
                                                          @Param("hasInsurance") Boolean hasInsurance,
                                                          @Param("minRating") Double minRating,
                                                          @Param("maxLoad") Integer maxLoad);

    // Get partner performance summary
    @Query("SELECT dp.partnerName, dp.totalDeliveries, dp.successfulDeliveries, dp.rating, dp.currentLoad, dp.maxCapacity " +
           "FROM DeliveryPartner dp WHERE dp.isActive = true ORDER BY dp.rating DESC")
    List<Object[]> getPartnerPerformanceSummary();

    // Find partners with specific payment terms
    List<DeliveryPartner> findByPaymentTerms(String paymentTerms);

    // Find partners by contact information
    List<DeliveryPartner> findByEmail(String email);
    List<DeliveryPartner> findByPhoneNumber(String phoneNumber);

    // Find partners with special instructions
    List<DeliveryPartner> findBySpecialInstructionsIsNotNull();
    List<DeliveryPartner> findBySpecialInstructionsContaining(String keyword);

    // Get partners sorted by different criteria
    List<DeliveryPartner> findByIsActiveTrueOrderByRatingDesc();
    List<DeliveryPartner> findByIsActiveTrueOrderByTotalDeliveriesDesc();
    List<DeliveryPartner> findByIsActiveTrueOrderByCurrentLoadAsc();
    List<DeliveryPartner> findByIsActiveTrueOrderByPartnerNameAsc();

    // Find partners with capacity for bulk orders
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.isAvailable = true AND " +
           "dp.maxCapacity IS NOT NULL AND (dp.maxCapacity - dp.currentLoad) >= :requiredCapacity")
    List<DeliveryPartner> findPartnersWithCapacityForBulk(@Param("requiredCapacity") Integer requiredCapacity);

    // Find partners by delivery time performance
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.averageDeliveryTime IS NOT NULL AND " +
           "dp.averageDeliveryTime <= :maxTime ORDER BY dp.averageDeliveryTime ASC")
    List<DeliveryPartner> findPartnersByDeliveryTime(@Param("maxTime") Integer maxTime);

    // Find partners by cost efficiency
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.costPerDelivery IS NOT NULL " +
           "ORDER BY dp.costPerDelivery ASC")
    List<DeliveryPartner> findPartnersByCostEfficiency();

    // Get partner statistics for dashboard
    @Query("SELECT " +
           "COUNT(dp) as totalPartners, " +
           "SUM(CASE WHEN dp.isActive = true THEN 1 ELSE 0 END) as activePartners, " +
           "SUM(CASE WHEN dp.isAvailable = true THEN 1 ELSE 0 END) as availablePartners, " +
           "SUM(CASE WHEN dp.totalDeliveries > 0 THEN 1 ELSE 0 END) as experiencedPartners, " +
           "SUM(CASE WHEN dp.currentLoad > 0 THEN 1 ELSE 0 END) as busyPartners, " +
           "AVG(dp.rating) as averageRating, " +
           "SUM(dp.currentLoad) as totalCurrentLoad, " +
           "SUM(dp.maxCapacity) as totalMaxCapacity " +
           "FROM DeliveryPartner dp")
    Object[] getPartnerDashboardStats();

    // Find partners with recent activity
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.lastAssignedAt >= :since AND dp.isActive = true")
    List<DeliveryPartner> findPartnersWithRecentActivity(@Param("since") LocalDateTime since);

    // Find partners with no recent activity
    @Query("SELECT dp FROM DeliveryPartner dp WHERE (dp.lastAssignedAt IS NULL OR dp.lastAssignedAt < :since) AND dp.isActive = true")
    List<DeliveryPartner> findPartnersWithNoRecentActivity(@Param("since") LocalDateTime since);

    // Find partners by contract status
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.contractEndDate < :now AND dp.isActive = true")
    List<DeliveryPartner> findPartnersWithExpiredContracts(@Param("now") LocalDateTime now);

    // Find partners with upcoming contract renewals
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.contractEndDate BETWEEN :startDate AND :endDate AND dp.isActive = true")
    List<DeliveryPartner> findPartnersWithUpcomingRenewals(@Param("startDate") LocalDateTime startDate, 
                                                          @Param("endDate") LocalDateTime endDate);

    // Get partner load distribution
    @Query("SELECT dp.currentLoad, COUNT(dp) FROM DeliveryPartner dp WHERE dp.isActive = true GROUP BY dp.currentLoad ORDER BY dp.currentLoad")
    List<Object[]> getPartnerLoadDistribution();

    // Get partner rating distribution
    @Query("SELECT " +
           "CASE " +
           "  WHEN dp.rating >= 4.5 THEN 'Excellent' " +
           "  WHEN dp.rating >= 4.0 THEN 'Good' " +
           "  WHEN dp.rating >= 3.5 THEN 'Average' " +
           "  WHEN dp.rating >= 3.0 THEN 'Below Average' " +
           "  ELSE 'Poor' " +
           "END as ratingCategory, COUNT(dp) " +
           "FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.totalDeliveries > 0 " +
           "GROUP BY ratingCategory ORDER BY ratingCategory")
    List<Object[]> getPartnerRatingDistribution();

    // Find partners by service quality metrics
    @Query("SELECT dp FROM DeliveryPartner dp WHERE dp.isActive = true AND dp.totalDeliveries >= :minDeliveries AND " +
           "(dp.successfulDeliveries * 1.0 / dp.totalDeliveries) >= :minSuccessRate AND dp.rating >= :minRating")
    List<DeliveryPartner> findPartnersByServiceQuality(@Param("minDeliveries") Integer minDeliveries,
                                                        @Param("minSuccessRate") Double minSuccessRate,
                                                        @Param("minRating") Double minRating);
}
