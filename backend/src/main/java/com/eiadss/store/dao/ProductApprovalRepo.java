package com.eiadss.store.dao;

import com.eiadss.store.entity.ProductApproval;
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
public interface ProductApprovalRepo extends JpaRepository<ProductApproval, Long> {

    // Find by status
    List<ProductApproval> findByStatus(String status);
    Page<ProductApproval> findByStatus(String status, Pageable pageable);

    // Find by product
    List<ProductApproval> findByProductId(Long productId);
    Optional<ProductApproval> findByProductIdAndStatus(Long productId, String status);

    // Find by user
    List<ProductApproval> findByUserId(Long userId);
    Page<ProductApproval> findByUserId(Long userId, Pageable pageable);

    // Find by admin
    List<ProductApproval> findByAdminId(Long adminId);
    Page<ProductApproval> findByAdminId(Long adminId, Pageable pageable);

    // Find pending approvals
    List<ProductApproval> findByStatusOrderByRequestedAtDesc(String status);
    Page<ProductApproval> findByStatusOrderByRequestedAtDesc(String status, Pageable pageable);

    // Find by date range
    List<ProductApproval> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find by requested date range
    List<ProductApproval> findByRequestedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByRequestedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find by approved date range
    List<ProductApproval> findByApprovedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByApprovedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find by rejected date range
    List<ProductApproval> findByRejectedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByRejectedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Complex filtering
    @Query("SELECT pa FROM ProductApproval pa WHERE " +
           "(:productId IS NULL OR pa.productId = :productId) AND " +
           "(:userId IS NULL OR pa.userId = :userId) AND " +
           "(:adminId IS NULL OR pa.adminId = :adminId) AND " +
           "(:status IS NULL OR pa.status = :status) AND " +
           "(:reason IS NULL OR pa.reason = :reason) AND " +
           "(:startDate IS NULL OR pa.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR pa.createdAt <= :endDate)")
    Page<ProductApproval> findProductApprovalsWithFilters(
            @Param("productId") Long productId,
            @Param("userId") Long userId,
            @Param("adminId") Long adminId,
            @Param("status") String status,
            @Param("reason") String reason,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            Pageable pageable
    );

    // Count by status
    Long countByStatus(String status);

    // Count by product and status
    Long countByProductIdAndStatus(Long productId, String status);

    // Count by user and status
    Long countByUserIdAndStatus(Long userId, String status);

    // Count by admin and status
    Long countByAdminIdAndStatus(Long adminId, String status);

    // Find recent approvals
    List<ProductApproval> findTop10ByOrderByCreatedAtDesc();

    // Find pending approvals for admin
    List<ProductApproval> findTop20ByStatusOrderByRequestedAtDesc(String status);

    // Find approvals by reason
    List<ProductApproval> findByReason(String reason);
    Page<ProductApproval> findByReason(String reason, Pageable pageable);

    // Search functionality
    @Query("SELECT pa FROM ProductApproval pa WHERE " +
           "pa.reason LIKE %:keyword% OR " +
           "pa.adminNotes LIKE %:keyword%")
    Page<ProductApproval> searchProductApprovals(@Param("keyword") String keyword, Pageable pageable);

    // Analytics queries
    @Query("SELECT pa.status, COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt BETWEEN :startDate AND :endDate GROUP BY pa.status")
    List<Object[]> getApprovalStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT pa.reason, COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt BETWEEN :startDate AND :endDate AND pa.reason IS NOT NULL GROUP BY pa.reason ORDER BY COUNT(pa) DESC")
    List<Object[]> getReasonStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT DATE(pa.createdAt), COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(pa.createdAt) ORDER BY DATE(pa.createdAt)")
    List<Object[]> getDailyApprovalStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT pa.adminId, COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt BETWEEN :startDate AND :endDate GROUP BY pa.adminId ORDER BY COUNT(pa) DESC")
    List<Object[]> getAdminActivityStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT pa.userId, COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt BETWEEN :startDate AND :endDate GROUP BY pa.userId ORDER BY COUNT(pa) DESC")
    List<Object[]> getUserApprovalStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Performance metrics
    @Query("SELECT AVG(TIMESTAMPDIFF(SECOND, pa.requestedAt, pa.approvedAt)) FROM ProductApproval pa WHERE pa.status = 'APPROVED' AND pa.approvedAt IS NOT NULL AND pa.requestedAt IS NOT NULL")
    Double getAverageApprovalTime();

    @Query("SELECT AVG(TIMESTAMPDIFF(SECOND, pa.requestedAt, pa.rejectedAt)) FROM ProductApproval pa WHERE pa.status = 'REJECTED' AND pa.rejectedAt IS NOT NULL AND pa.requestedAt IS NOT NULL")
    Double getAverageRejectionTime();

    // Find overdue approvals (pending for more than X days)
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status = 'PENDING' AND pa.requestedAt < :cutoffDate")
    List<ProductApproval> findOverdueApprovals(@Param("cutoffDate") LocalDateTime cutoffDate);

    // Find approvals pending for admin
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status = 'PENDING' AND pa.adminId = :adminId")
    List<ProductApproval> findPendingApprovalsForAdmin(@Param("adminId") Long adminId);

    // Find approvals by product name (join with product table)
    @Query("SELECT pa FROM ProductApproval pa JOIN Product p ON pa.productId = p.id WHERE p.name LIKE %:productName%")
    List<ProductApproval> findByProductName(@Param("productName") String productName);

    // Find approvals with admin notes
    List<ProductApproval> findByAdminNotesIsNotNull();
    Page<ProductApproval> findByAdminNotesIsNotNull(Pageable pageable);

    // Count pending approvals
    @Query("SELECT COUNT(pa) FROM ProductApproval pa WHERE pa.status = 'PENDING'")
    Long countPendingApprovals();

    // Count approvals in last N days
    @Query("SELECT COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt >= :since")
    Long countApprovalsSince(@Param("since") LocalDateTime since);

    // Find approvals by multiple statuses
    List<ProductApproval> findByStatusIn(List<String> statuses);
    Page<ProductApproval> findByStatusIn(List<String> statuses, Pageable pageable);

    // Find approvals by date and status
    List<ProductApproval> findByCreatedAtBetweenAndStatus(LocalDateTime startDate, LocalDateTime endDate, String status);
    Page<ProductApproval> findByCreatedAtBetweenAndStatus(LocalDateTime startDate, LocalDateTime endDate, String status, Pageable pageable);

    // Find approvals by requested date and status
    List<ProductApproval> findByRequestedAtBetweenAndStatus(LocalDateTime startDate, LocalDateTime endDate, String status);
    Page<ProductApproval> findByRequestedAtBetweenAndStatus(LocalDateTime startDate, LocalDateTime endDate, String status, Pageable pageable);

    // Find approvals by admin and date range
    List<ProductApproval> findByAdminIdAndCreatedAtBetween(Long adminId, LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByAdminIdAndCreatedAtBetween(Long adminId, LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find approvals by user and date range
    List<ProductApproval> findByUserIdAndCreatedAtBetween(Long userId, LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByUserIdAndCreatedAtBetween(Long userId, LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find approvals with specific reason and date range
    List<ProductApproval> findByReasonAndCreatedAtBetween(String reason, LocalDateTime startDate, LocalDateTime endDate);
    Page<ProductApproval> findByReasonAndCreatedAtBetween(String reason, LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find approvals processed by admin in date range
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.adminId = :adminId AND (pa.approvedAt BETWEEN :startDate AND :endDate OR pa.rejectedAt BETWEEN :startDate AND :endDate)")
    List<ProductApproval> findProcessedApprovalsByAdminAndDateRange(@Param("adminId") Long adminId, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Find approvals that were processed quickly (within X hours)
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status IN ('APPROVED', 'REJECTED') AND " +
           "((pa.approvedAt IS NOT NULL AND TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.approvedAt) <= :hours) OR " +
           "(pa.rejectedAt IS NOT NULL AND TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.rejectedAt) <= :hours))")
    List<ProductApproval> findQuickApprovals(@Param("hours") Integer hours);

    // Find approvals that took long to process (more than X hours)
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status IN ('APPROVED', 'REJECTED') AND " +
           "((pa.approvedAt IS NOT NULL AND TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.approvedAt) > :hours) OR " +
           "(pa.rejectedAt IS NOT NULL AND TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.rejectedAt) > :hours))")
    List<ProductApproval> findSlowApprovals(@Param("hours") Integer hours);

    // Find approvals by admin performance
    @Query("SELECT pa.adminId, COUNT(pa), " +
           "SUM(CASE WHEN pa.status = 'APPROVED' THEN 1 ELSE 0 END) as approved, " +
           "SUM(CASE WHEN pa.status = 'REJECTED' THEN 1 ELSE 0 END) as rejected, " +
           "AVG(CASE WHEN pa.approvedAt IS NOT NULL THEN TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.approvedAt) " +
           "WHEN pa.rejectedAt IS NOT NULL THEN TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.rejectedAt) ELSE NULL END) as avgTime " +
           "FROM ProductApproval pa WHERE pa.adminId IS NOT NULL GROUP BY pa.adminId")
    List<Object[]> getAdminPerformanceStats();

    // Find approval trends
    @Query("SELECT DATE(pa.createdAt) as date, pa.status, COUNT(pa) FROM ProductApproval pa WHERE pa.createdAt >= :since GROUP BY DATE(pa.createdAt), pa.status ORDER BY DATE(pa.createdAt)")
    List<Object[]> getApprovalTrends(@Param("since") LocalDateTime since);

    // Find approval reasons by admin
    @Query("SELECT pa.adminId, pa.reason, COUNT(pa) FROM ProductApproval pa WHERE pa.reason IS NOT NULL AND pa.adminId IS NOT NULL GROUP BY pa.adminId, pa.reason ORDER BY COUNT(pa) DESC")
    List<Object[]> getReasonStatsByAdmin();

    // Find approvals by product category (join with product)
    @Query("SELECT p.category, COUNT(pa) FROM ProductApproval pa JOIN Product p ON pa.productId = p.id GROUP BY p.category ORDER BY COUNT(pa) DESC")
    List<Object[]> getApprovalStatsByCategory();

    // Find approvals that need attention (pending for more than threshold)
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status = 'PENDING' AND pa.requestedAt < :threshold")
    List<ProductApproval> findApprovalsNeedingAttention(@Param("threshold") LocalDateTime threshold);

    // Find approvals by time of day
    @Query("SELECT HOUR(pa.approvedAt), COUNT(pa) FROM ProductApproval pa WHERE pa.status = 'APPROVED' AND pa.approvedAt IS NOT NULL GROUP BY HOUR(pa.approvedAt) ORDER BY HOUR(pa.approvedAt)")
    List<Object[]> getApprovalsByHourOfDay();

    // Find approvals by day of week
    @Query("SELECT DAYNAME(pa.approvedAt), COUNT(pa) FROM ProductApproval pa WHERE pa.status = 'APPROVED' AND pa.approvedAt IS NOT NULL GROUP BY DAYNAME(pa.approvedAt)")
    List<Object[]> getApprovalsByDayOfWeek();

    // Find approvals by month
    @Query("SELECT YEAR(pa.approvedAt), MONTH(pa.approvedAt), COUNT(pa) FROM ProductApproval pa WHERE pa.status = 'APPROVED' AND pa.approvedAt IS NOT NULL GROUP BY YEAR(pa.approvedAt), MONTH(pa.approvedAt) ORDER BY YEAR(pa.approvedAt), MONTH(pa.approvedAt)")
    List<Object[]> getApprovalsByMonth();

    // Find approvals with missing admin assignment
    List<ProductApproval> findByStatusAndAdminIdIsNull(String status);

    // Find approvals that were processed without admin notes
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status IN ('APPROVED', 'REJECTED') AND (pa.adminNotes IS NULL OR pa.adminNotes = '')")
    List<ProductApproval> findApprovalsWithoutAdminNotes();

    // Find approvals by processing time range
    @Query("SELECT pa FROM ProductApproval pa WHERE pa.status IN ('APPROVED', 'REJECTED') AND " +
           "((pa.approvedAt IS NOT NULL AND TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.approvedAt) BETWEEN :minHours AND :maxHours) OR " +
           "(pa.rejectedAt IS NOT NULL AND TIMESTAMPDIFF(HOUR, pa.requestedAt, pa.rejectedAt) BETWEEN :minHours AND :maxHours))")
    List<ProductApproval> findApprovalsByProcessingTime(@Param("minHours") Integer minHours, @Param("maxHours") Integer maxHours);

    // Find approvals by multiple criteria
    @Query("SELECT pa FROM ProductApproval pa WHERE " +
           "(:status IS NULL OR pa.status = :status) AND " +
           "(:reason IS NULL OR pa.reason = :reason) AND " +
           "(:adminId IS NULL OR pa.adminId = :adminId) AND " +
           "(:startDate IS NULL OR pa.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR pa.createdAt <= :endDate) AND " +
           "(:hasAdminNotes IS NULL OR (:hasAdminNotes = true AND pa.adminNotes IS NOT NULL AND pa.adminNotes != '') OR (:hasAdminNotes = false AND (pa.adminNotes IS NULL OR pa.adminNotes = '')))")
    List<ProductApproval> findApprovalsByMultipleCriteria(
            @Param("status") String status,
            @Param("reason") String reason,
            @Param("adminId") Long adminId,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            @Param("hasAdminNotes") Boolean hasAdminNotes
    );
}
