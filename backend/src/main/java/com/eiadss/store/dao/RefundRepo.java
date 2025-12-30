package com.eiadss.store.dao;

import com.eiadss.store.entity.Refund;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Payment;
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
public interface RefundRepo extends JpaRepository<Refund, Long> {

    // Basic Refund Queries
    Optional<Refund> findByRefundId(String refundId);
    
    List<Refund> findByUserId(Long userId);
    
    Page<Refund> findByUserId(Long userId, Pageable pageable);
    
    List<Refund> findByUser(User user);
    
    Page<Refund> findByUser(User user, Pageable pageable);
    
    List<Refund> findByOrderId(Long orderId);
    
    Optional<Refund> findByOrder(Order order);
    
    List<Refund> findByPaymentId(Long paymentId);
    
    Optional<Refund> findByPayment(Payment payment);

    // Status-based Queries
    List<Refund> findByStatus(Refund.RefundStatus status);
    
    Page<Refund> findByStatus(Refund.RefundStatus status, Pageable pageable);
    
    @Query("SELECT r FROM Refund r WHERE r.status IN :statuses")
    List<Refund> findByStatusIn(@Param("statuses") List<Refund.RefundStatus> statuses);
    
    @Query("SELECT r FROM Refund r WHERE r.status = :status AND r.type = :type")
    List<Refund> findByStatusAndType(@Param("status") Refund.RefundStatus status, @Param("type") Refund.RefundType type);

    // Type and Reason Queries
    List<Refund> findByType(Refund.RefundType type);
    
    List<Refund> findByReason(Refund.RefundReason reason);
    
    Page<Refund> findByType(Refund.RefundType type, Pageable pageable);
    
    @Query("SELECT r FROM Refund r WHERE r.type = :type AND r.reason = :reason")
    List<Refund> findByTypeAndReason(@Param("type") Refund.RefundType type, @Param("reason") Refund.RefundReason reason);

    // Gateway Refund Queries
    List<Refund> findByGatewayRefundId(String gatewayRefundId);
    
    @Query("SELECT r FROM Refund r WHERE r.gatewayRefundId IS NOT NULL")
    List<Refund> findRefundsWithGatewayRefundId();
    
    @Query("SELECT r FROM Refund r WHERE r.gatewayRefundStatus = :status")
    List<Refund> findByGatewayRefundStatus(@Param("status") String status);

    // Amount-based Queries
    @Query("SELECT r FROM Refund r WHERE r.refundAmount >= :minAmount")
    List<Refund> findByRefundAmountGreaterThanEqual(@Param("minAmount") Double minAmount);
    
    @Query("SELECT r FROM Refund r WHERE r.refundAmount <= :maxAmount")
    List<Refund> findByRefundAmountLessThanEqual(@Param("maxAmount") Double maxAmount);
    
    @Query("SELECT r FROM Refund r WHERE r.refundAmount BETWEEN :minAmount AND :maxAmount")
    List<Refund> findByRefundAmountBetween(@Param("minAmount") Double minAmount, @Param("maxAmount") Double maxAmount);
    
    @Query("SELECT r FROM Refund r WHERE r.finalRefundAmount >= :minAmount")
    List<Refund> findByFinalRefundAmountGreaterThanEqual(@Param("minAmount") Double minAmount);

    // Date-based Queries
    @Query("SELECT r FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate")
    List<Refund> findByCreatedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r FROM Refund r WHERE r.createdAt >= :startDate")
    List<Refund> findByCreatedAtAfter(@Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT r FROM Refund r WHERE r.createdAt <= :endDate")
    List<Refund> findByCreatedAtBefore(@Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r FROM Refund r WHERE r.initiatedAt BETWEEN :startDate AND :endDate")
    List<Refund> findByInitiatedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r FROM Refund r WHERE r.completedAt BETWEEN :startDate AND :endDate")
    List<Refund> findByCompletedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r FROM Refund r WHERE r.processedAt BETWEEN :startDate AND :endDate")
    List<Refund> findByProcessedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Processing and Approval Queries
    @Query("SELECT r FROM Refund r WHERE r.refundApprovalRequired = true")
    List<Refund> findRefundsWithApprovalRequired();
    
    @Query("SELECT r FROM Refund r WHERE r.approvedBy = :approvedBy")
    List<Refund> findByApprovedBy(@Param("approvedBy") String approvedBy);
    
    @Query("SELECT r FROM Refund r WHERE r.processedBy IS NOT NULL")
    List<Refund> findProcessedRefunds();
    
    @Query("SELECT r FROM Refund r WHERE r.isReadyForProcessing = true")
    List<Refund> findRefundsReadyForProcessing();

    // Quality Check and Return Queries
    @Query("SELECT r FROM Refund r WHERE r.itemReceived = true")
    List<Refund> findRefundsWithItemReceived();
    
    @Query("SELECT r FROM Refund r WHERE r.imagesReceived = true")
    List<Refund> findRefundsWithImagesReceived();
    
    @Query("SELECT r FROM Refund r WHERE r.qualityCheckPassed = true")
    List<Refund> findRefundsWithQualityCheckPassed();
    
    @Query("SELECT r FROM Refund r WHERE r.qualityCheckPassed = false")
    List<Refund> findRefundsWithQualityCheckFailed();
    
    @Query("SELECT r FROM Refund r WHERE r.isQualityCheckRequired = true")
    List<Refund> findRefundsRequiringQualityCheck();

    // Return Tracking Queries
    @Query("SELECT r FROM Refund r WHERE r.returnTrackingNumber IS NOT NULL")
    List<Refund> findRefundsWithReturnTracking();
    
    @Query("SELECT r FROM Refund r WHERE r.returnTrackingNumber = :trackingNumber")
    Optional<Refund> findByReturnTrackingNumber(@Param("trackingNumber") String trackingNumber);
    
    @Query("SELECT r FROM Refund r WHERE r.returnCourier = :courier")
    List<Refund> findByReturnCourier(@Param("courier") String courier);

    // Refund Method Queries
    @Query("SELECT r FROM Refund r WHERE r.refundMethod = :method")
    List<Refund> findByRefundMethod(@Param("method") String method);
    
    @Query("SELECT r FROM Refund r WHERE r.refundToAccount IS NOT NULL")
    List<Refund> findRefundsWithAccountDetails();
    
    @Query("SELECT r FROM Refund r WHERE r.upiId IS NOT NULL")
    List<Refund> findUpiRefunds();
    
    @Query("SELECT r FROM Refund r WHERE r.walletDetails IS NOT NULL")
    List<Refund> findWalletRefunds();
    
    @Query("SELECT r FROM Refund r WHERE r.bankName IS NOT NULL")
    List<Refund> findBankRefunds();

    // Search Queries
    @Query("SELECT r FROM Refund r WHERE r.refundId LIKE %:keyword% OR r.gatewayRefundId LIKE %:keyword% OR r.customerNotes LIKE %:keyword%")
    List<Refund> searchRefunds(@Param("keyword") String keyword);
    
    @Query("SELECT r FROM Refund r WHERE r.refundId LIKE %:keyword% OR r.gatewayRefundId LIKE %:keyword% OR r.customerNotes LIKE %:keyword%")
    Page<Refund> searchRefunds(@Param("keyword") String keyword, Pageable pageable);

    // Count Queries
    @Query("SELECT COUNT(r) FROM Refund r WHERE r.status = :status")
    Long countByStatus(@Param("status") Refund.RefundStatus status);
    
    @Query("SELECT COUNT(r) FROM Refund r WHERE r.type = :type")
    Long countByType(@Param("type") Refund.RefundType type);
    
    @Query("SELECT COUNT(r) FROM Refund r WHERE r.reason = :reason")
    Long countByReason(@Param("reason") Refund.RefundReason reason);
    
    @Query("SELECT COUNT(r) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate")
    Long countRefundsBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(r) FROM Refund r WHERE r.refundApprovalRequired = true")
    Long countRefundsRequiringApproval();
    
    @Query("SELECT COUNT(r) FROM Refund r WHERE r.isOverdue = true")
    Long countOverdueRefunds();

    // Sum and Aggregate Queries
    @Query("SELECT SUM(r.refundAmount) FROM Refund r WHERE r.status = :status")
    Double sumRefundAmountByStatus(@Param("status") Refund.RefundStatus status);
    
    @Query("SELECT SUM(r.refundAmount) FROM Refund r WHERE r.type = :type")
    Double sumRefundAmountByType(@Param("type") Refund.RefundType type);
    
    @Query("SELECT SUM(r.refundAmount) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate")
    Double sumRefundAmountBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT SUM(r.finalRefundAmount) FROM Refund r WHERE r.status = 'COMPLETED'")
    Double sumCompletedRefundAmounts();
    
    @Query("SELECT AVG(r.refundAmount) FROM Refund r WHERE r.status = :status")
    Double avgRefundAmountByStatus(@Param("status") Refund.RefundStatus status);
    
    @Query("SELECT MAX(r.refundAmount) FROM Refund r")
    Double findMaxRefundAmount();
    
    @Query("SELECT MIN(r.refundAmount) FROM Refund r")
    Double findMinRefundAmount();

    // Dashboard and Analytics Queries
    @Query("SELECT r.status, COUNT(r), SUM(r.refundAmount) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate GROUP BY r.status")
    List<Object[]> getRefundStatsByStatus(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r.type, COUNT(r), SUM(r.refundAmount) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate GROUP BY r.type")
    List<Object[]> getRefundStatsByType(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r.reason, COUNT(r), SUM(r.refundAmount) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate GROUP BY r.reason")
    List<Object[]> getRefundStatsByReason(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT r.refundMethod, COUNT(r), SUM(r.refundAmount) FROM Refund r WHERE r.status = 'COMPLETED' GROUP BY r.refundMethod")
    List<Object[]> getRefundStatsByMethod();
    
    @Query("SELECT DATE(r.createdAt), COUNT(r), SUM(r.refundAmount) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(r.createdAt) ORDER BY DATE(r.createdAt)")
    List<Object[]> getDailyRefundStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT MONTH(r.createdAt), COUNT(r), SUM(r.refundAmount) FROM Refund r WHERE r.createdAt BETWEEN :startDate AND :endDate GROUP BY MONTH(r.createdAt) ORDER BY MONTH(r.createdAt)")
    List<Object[]> getMonthlyRefundStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Recent Refunds Queries
    @Query("SELECT r FROM Refund r WHERE r.user.id = :userId ORDER BY r.createdAt DESC")
    List<Refund> findRecentRefundsByUser(@Param("userId") Long userId);
    
    @Query("SELECT r FROM Refund r WHERE r.user.id = :userId ORDER BY r.createdAt DESC")
    Page<Refund> findRecentRefundsByUser(@Param("userId") Long userId, Pageable pageable);
    
    @Query("SELECT r FROM Refund r ORDER BY r.createdAt DESC")
    List<Refund> findRecentRefunds();
    
    @Query("SELECT r FROM Refund r ORDER BY r.createdAt DESC")
    Page<Refund> findRecentRefunds(Pageable pageable);

    // Refund Processing Queries
    @Query("SELECT r FROM Refund r WHERE r.status = :status AND r.initiatedAt < :cutoffDate")
    List<Refund> findStuckRefunds(@Param("status") Refund.RefundStatus status, @Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT r FROM Refund r WHERE r.isOverdue = true")
    List<Refund> findOverdueRefunds();
    
    @Query("SELECT r FROM Refund r WHERE r.canBeApproved = true")
    List<Refund> findApprovableRefunds();
    
    @Query("SELECT r FROM Refund r WHERE r.canBeProcessed = true")
    List<Refund> findProcessableRefunds();

    // Order Refund Relationship Queries
    @Query("SELECT r FROM Refund r JOIN r.order o WHERE o.status = :orderStatus")
    List<Refund> findRefundsByOrderStatus(@Param("orderStatus") Order.OrderStatus orderStatus);
    
    @Query("SELECT r FROM Refund r JOIN r.order o WHERE o.user.id = :userId AND r.status = :refundStatus")
    List<Refund> findRefundsByUserAndStatus(@Param("userId") Long userId, @Param("refundStatus") Refund.RefundStatus refundStatus);

    // Advanced Filtering Queries
    @Query("SELECT r FROM Refund r WHERE " +
           "(:userId IS NULL OR r.user.id = :userId) AND " +
           "(:status IS NULL OR r.status = :status) AND " +
           "(:type IS NULL OR r.type = :type) AND " +
           "(:reason IS NULL OR r.reason = :reason) AND " +
           "(:startDate IS NULL OR r.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR r.createdAt <= :endDate) AND " +
           "(:minAmount IS NULL OR r.refundAmount >= :minAmount) AND " +
           "(:maxAmount IS NULL OR r.refundAmount <= :maxAmount)")
    Page<Refund> findRefundsWithFilters(
        @Param("userId") Long userId,
        @Param("status") Refund.RefundStatus status,
        @Param("type") Refund.RefundType type,
        @Param("reason") Refund.RefundReason reason,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate,
        @Param("minAmount") Double minAmount,
        @Param("maxAmount") Double maxAmount,
        Pageable pageable
    );

    // Refund Quality Analysis Queries
    @Query("SELECT r.reason, COUNT(r), AVG(CASE WHEN r.qualityCheckPassed = true THEN 1 ELSE 0 END) as approvalRate FROM Refund r WHERE r.qualityCheckPassed IS NOT NULL GROUP BY r.reason")
    List<Object[]> getQualityCheckStatsByReason();
    
    @Query("SELECT r.type, COUNT(r), AVG(r.actualProcessingDays) as avgProcessingDays FROM Refund r WHERE r.status = 'COMPLETED' AND r.actualProcessingDays IS NOT NULL GROUP BY r.type")
    List<Object[]> getProcessingStatsByType();

    // Refund Method Analysis Queries
    @Query("SELECT r.refundMethod, COUNT(r), AVG(r.actualProcessingDays) as avgProcessingDays FROM Refund r WHERE r.status = 'COMPLETED' AND r.refundMethod IS NOT NULL GROUP BY r.refundMethod")
    List<Object[]> getProcessingStatsByMethod();

    // Refund Initiation Analysis Queries
    @Query("SELECT r.refundInitiatedBy, COUNT(r), SUM(r.refundAmount) FROM Refund r GROUP BY r.refundInitiatedBy")
    List<Object[]> getRefundInitiationStats();
    
    @Query("SELECT r.refundInitiatedBy, r.status, COUNT(r) FROM Refund r GROUP BY r.refundInitiatedBy, r.status")
    List<Object[]> getRefundInitiationStatusStats();

    // Refund Timeline Queries
    @Query("SELECT r.id, r.initiatedAt, r.approvedAt, r.processedAt, r.completedAt FROM Refund r WHERE r.status = 'COMPLETED' ORDER BY r.initiatedAt DESC")
    List<Object[]> getRefundTimelineStats();
    
    @Query("SELECT AVG(r.actualProcessingDays) as avgDays, MAX(r.actualProcessingDays) as maxDays, MIN(r.actualProcessingDays) as minDays FROM Refund r WHERE r.status = 'COMPLETED' AND r.actualProcessingDays IS NOT NULL")
    List<Object[]> getProcessingTimeStats();

    // Customer Communication Queries
    @Query("SELECT r FROM Refund r WHERE r.customerNotified = false")
    List<Refund> findRefundsWithUnnotifiedCustomers();
    
    @Query("SELECT r FROM Refund r WHERE r.notificationSentAt BETWEEN :startDate AND :endDate")
    List<Refund> findRefundsWithNotificationsBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Refund Rejection Analysis Queries
    @Query("SELECT r.rejectionReason, COUNT(r) FROM Refund r WHERE r.status = 'REJECTED' GROUP BY r.rejectionReason")
    List<Object[]> getRejectionReasonStats();
    
    @Query("SELECT r.type, r.rejectionReason, COUNT(r) FROM Refund r WHERE r.status = 'REJECTED' GROUP BY r.type, r.rejectionReason")
    List<Object[]> getRejectionStatsByTypeAndReason();

    // Refund Amount Distribution Queries
    @Query("SELECT " +
           "CASE " +
           "WHEN r.refundAmount < 50 THEN '0-50' " +
           "WHEN r.refundAmount < 100 THEN '50-100' " +
           "WHEN r.refundAmount < 200 THEN '100-200' " +
           "WHEN r.refundAmount < 500 THEN '200-500' " +
           "ELSE '500+' " +
           "END as amountRange, " +
           "COUNT(r), SUM(r.refundAmount) " +
           "FROM Refund r GROUP BY " +
           "CASE " +
           "WHEN r.refundAmount < 50 THEN '0-50' " +
           "WHEN r.refundAmount < 100 THEN '50-100' " +
           "WHEN r.refundAmount < 200 THEN '100-200' " +
           "WHEN r.refundAmount < 500 THEN '200-500' " +
           "ELSE '500+' " +
           "END")
    List<Object[]> getRefundAmountDistribution();
}
