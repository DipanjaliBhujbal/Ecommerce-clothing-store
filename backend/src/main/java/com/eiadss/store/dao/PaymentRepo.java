package com.eiadss.store.dao;

import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Order;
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
public interface PaymentRepo extends JpaRepository<Payment, Long> {

    // Basic Payment Queries
    Optional<Payment> findByPaymentId(String paymentId);
    
    List<Payment> findByUserId(Long userId);
    
    Page<Payment> findByUserId(Long userId, Pageable pageable);
    
    List<Payment> findByUser(User user);
    
    Page<Payment> findByUser(User user, Pageable pageable);
    
    List<Payment> findByOrderId(Long orderId);
    
    Optional<Payment> findByOrder(Order order);

    // Gateway and Method Queries
    List<Payment> findByGateway(Payment.PaymentGateway gateway);
    
    List<Payment> findByMethod(Payment.PaymentMethod method);
    
    Page<Payment> findByGateway(Payment.PaymentGateway gateway, Pageable pageable);
    
    Page<Payment> findByMethod(Payment.PaymentMethod method, Pageable pageable);
    
    @Query("SELECT p FROM Payment p WHERE p.gateway = :gateway AND p.method = :method")
    List<Payment> findByGatewayAndMethod(@Param("gateway") Payment.PaymentGateway gateway, @Param("method") Payment.PaymentMethod method);

    // Status-based Queries
    List<Payment> findByStatus(Payment.PaymentStatus status);
    
    Page<Payment> findByStatus(Payment.PaymentStatus status, Pageable pageable);
    
    @Query("SELECT p FROM Payment p WHERE p.status IN :statuses")
    List<Payment> findByStatusIn(@Param("statuses") List<Payment.PaymentStatus> statuses);
    
    @Query("SELECT p FROM Payment p WHERE p.status = :status AND p.gateway = :gateway")
    List<Payment> findByStatusAndGateway(@Param("status") Payment.PaymentStatus status, @Param("gateway") Payment.PaymentGateway gateway);

    // Transaction ID Queries
    List<Payment> findByTransactionId(String transactionId);
    
    Optional<Payment> findByTransactionIdAndGateway(String transactionId, Payment.PaymentGateway gateway);
    
    List<Payment> findByGatewayOrderId(String gatewayOrderId);
    
    List<Payment> findByGatewayPaymentId(String gatewayPaymentId);
    
    List<Payment> findByGatewayRefundId(String gatewayRefundId);

    // Amount-based Queries
    @Query("SELECT p FROM Payment p WHERE p.amount >= :minAmount")
    List<Payment> findByAmountGreaterThanEqual(@Param("minAmount") Double minAmount);
    
    @Query("SELECT p FROM Payment p WHERE p.amount <= :maxAmount")
    List<Payment> findByAmountLessThanEqual(@Param("maxAmount") Double maxAmount);
    
    @Query("SELECT p FROM Payment p WHERE p.amount BETWEEN :minAmount AND :maxAmount")
    List<Payment> findByAmountBetween(@Param("minAmount") Double minAmount, @Param("maxAmount") Double maxAmount);
    
    @Query("SELECT p FROM Payment p WHERE p.amount >= :minAmount ORDER BY p.amount DESC")
    Page<Payment> findHighValuePayments(@Param("minAmount") Double minAmount, Pageable pageable);

    // Date-based Queries
    @Query("SELECT p FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate")
    List<Payment> findByCreatedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p FROM Payment p WHERE p.createdAt >= :startDate")
    List<Payment> findByCreatedAtAfter(@Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT p FROM Payment p WHERE p.createdAt <= :endDate")
    List<Payment> findByCreatedAtBefore(@Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p FROM Payment p WHERE p.completedAt BETWEEN :startDate AND :endDate")
    List<Payment> findByCompletedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p FROM Payment p WHERE p.failedAt BETWEEN :startDate AND :endDate")
    List<Payment> findByFailedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Cash on Delivery Queries
    @Query("SELECT p FROM Payment p WHERE p.cashOnDelivery = true")
    List<Payment> findCashOnDeliveryPayments();
    
    @Query("SELECT p FROM Payment p WHERE p.cashOnDelivery = false")
    List<Payment> findOnlinePayments();

    // Refund-related Queries
    @Query("SELECT p FROM Payment p WHERE p.refundAmount > 0")
    List<Payment> findPaymentsWithRefunds();
    
    @Query("SELECT p FROM Payment p WHERE p.partialRefundAmount > 0")
    List<Payment> findPaymentsWithPartialRefunds();
    
    @Query("SELECT p FROM Payment p WHERE p.refundStatus IS NOT NULL")
    List<Payment> findPaymentsWithRefundStatus();
    
    @Query("SELECT p FROM Payment p WHERE p.refundStatus = 'PROCESSING'")
    List<Payment> findPaymentsWithProcessingRefunds();
    
    @Query("SELECT p FROM Payment p WHERE p.refundStatus = 'COMPLETED'")
    List<Payment> findPaymentsWithCompletedRefunds();

    // Retry and Failure Queries
    @Query("SELECT p FROM Payment p WHERE p.retryCount > 0")
    List<Payment> findRetriedPayments();
    
    @Query("SELECT p FROM Payment p WHERE p.retryCount >= p.maxRetries")
    List<Payment> findMaxRetriesExceededPayments();
    
    @Query("SELECT p FROM Payment p WHERE p.status = :status AND p.nextRetryAt <= :currentTime")
    List<Payment> findPaymentsReadyForRetry(@Param("status") Payment.PaymentStatus status, @Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT p FROM Payment p WHERE p.failureCode = :failureCode")
    List<Payment> findByFailureCode(@Param("failureCode") String failureCode);

    // Card and Payment Method Details Queries
    @Query("SELECT p FROM Payment p WHERE p.cardLastFour IS NOT NULL")
    List<Payment> findCardPayments();
    
    @Query("SELECT p FROM Payment p WHERE p.cardBrand = :brand")
    List<Payment> findByCardBrand(@Param("brand") String brand);
    
    @Query("SELECT p FROM Payment p WHERE p.upiId IS NOT NULL")
    List<Payment> findUpiPayments();
    
    @Query("SELECT p FROM Payment p WHERE p.walletType IS NOT NULL")
    List<Payment> findWalletPayments();
    
    @Query("SELECT p FROM Payment p WHERE p.bankName IS NOT NULL")
    List<Payment> findBankPayments();

    // Search Queries
    @Query("SELECT p FROM Payment p WHERE p.paymentId LIKE %:keyword% OR p.transactionId LIKE %:keyword% OR p.gatewayOrderId LIKE %:keyword%")
    List<Payment> searchPayments(@Param("keyword") String keyword);
    
    @Query("SELECT p FROM Payment p WHERE p.paymentId LIKE %:keyword% OR p.transactionId LIKE %:keyword% OR p.gatewayOrderId LIKE %:keyword%")
    Page<Payment> searchPayments(@Param("keyword") String keyword, Pageable pageable);

    // Count Queries
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.status = :status")
    Long countByStatus(@Param("status") Payment.PaymentStatus status);
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.gateway = :gateway")
    Long countByGateway(@Param("gateway") Payment.PaymentGateway gateway);
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.method = :method")
    Long countByMethod(@Param("method") Payment.PaymentMethod method);
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.cashOnDelivery = true")
    Long countCashOnDeliveryPayments();
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate")
    Long countPaymentsBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.refundAmount > 0")
    Long countPaymentsWithRefunds();

    // Sum and Aggregate Queries
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = :status")
    Double sumAmountByStatus(@Param("status") Payment.PaymentStatus status);
    
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.gateway = :gateway")
    Double sumAmountByGateway(@Param("gateway") Payment.PaymentGateway gateway);
    
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.method = :method")
    Double sumAmountByMethod(@Param("method") Payment.PaymentMethod method);
    
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate")
    Double sumAmountBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT AVG(p.amount) FROM Payment p WHERE p.status = :status")
    Double avgAmountByStatus(@Param("status") Payment.PaymentStatus status);
    
    @Query("SELECT SUM(p.refundAmount) FROM Payment p WHERE p.refundStatus = 'COMPLETED'")
    Double sumCompletedRefunds();
    
    @Query("SELECT SUM(p.partialRefundAmount) FROM Payment p WHERE p.partialRefundAmount > 0")
    Double sumPartialRefunds();

    // Dashboard and Analytics Queries
    @Query("SELECT p.gateway, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.gateway")
    List<Object[]> getPaymentStatsByGateway(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p.method, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.method")
    List<Object[]> getPaymentStatsByMethod(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p.status, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.status")
    List<Object[]> getPaymentStatsByStatus(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT DATE(p.createdAt), COUNT(p), SUM(p.amount) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(p.createdAt) ORDER BY DATE(p.createdAt)")
    List<Object[]> getDailyPaymentStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT MONTH(p.createdAt), COUNT(p), SUM(p.amount) FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate GROUP BY MONTH(p.createdAt) ORDER BY MONTH(p.createdAt)")
    List<Object[]> getMonthlyPaymentStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Recent Payments Queries
    @Query("SELECT p FROM Payment p WHERE p.user.id = :userId ORDER BY p.createdAt DESC")
    List<Payment> findRecentPaymentsByUser(@Param("userId") Long userId);
    
    @Query("SELECT p FROM Payment p WHERE p.user.id = :userId ORDER BY p.createdAt DESC")
    Page<Payment> findRecentPaymentsByUser(@Param("userId") Long userId, Pageable pageable);
    
    @Query("SELECT p FROM Payment p ORDER BY p.createdAt DESC")
    List<Payment> findRecentPayments();
    
    @Query("SELECT p FROM Payment p ORDER BY p.createdAt DESC")
    Page<Payment> findRecentPayments(Pageable pageable);

    // Payment Processing Queries
    @Query("SELECT p FROM Payment p WHERE p.status = :status AND p.createdAt < :cutoffDate")
    List<Payment> findStuckPayments(@Param("status") Payment.PaymentStatus status, @Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT p FROM Payment p WHERE p.canBeRetried = true")
    List<Payment> findRetriablePayments();
    
    @Query("SELECT p FROM Payment p WHERE p.canBeProcessed = true")
    List<Payment> findProcessablePayments();

    // Order Payment Relationship Queries
    @Query("SELECT p FROM Payment p JOIN p.order o WHERE o.status = :orderStatus")
    List<Payment> findPaymentsByOrderStatus(@Param("orderStatus") Order.OrderStatus orderStatus);
    
    @Query("SELECT p FROM Payment p JOIN p.order o WHERE o.user.id = :userId AND p.status = :paymentStatus")
    List<Payment> findPaymentsByUserAndStatus(@Param("userId") Long userId, @Param("paymentStatus") Payment.PaymentStatus paymentStatus);

    // Advanced Filtering Queries
    @Query("SELECT p FROM Payment p WHERE " +
           "(:userId IS NULL OR p.user.id = :userId) AND " +
           "(:gateway IS NULL OR p.gateway = :gateway) AND " +
           "(:method IS NULL OR p.method = :method) AND " +
           "(:status IS NULL OR p.status = :status) AND " +
           "(:startDate IS NULL OR p.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR p.createdAt <= :endDate) AND " +
           "(:minAmount IS NULL OR p.amount >= :minAmount) AND " +
           "(:maxAmount IS NULL OR p.amount <= :maxAmount)")
    Page<Payment> findPaymentsWithFilters(
        @Param("userId") Long userId,
        @Param("gateway") Payment.PaymentGateway gateway,
        @Param("method") Payment.PaymentMethod method,
        @Param("status") Payment.PaymentStatus status,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate,
        @Param("minAmount") Double minAmount,
        @Param("maxAmount") Double maxAmount,
        Pageable pageable
    );

    // Payment Method Statistics
    @Query("SELECT p.cardBrand, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.cardBrand IS NOT NULL AND p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.cardBrand")
    List<Object[]> getCardBrandStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p.walletType, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.walletType IS NOT NULL AND p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.walletType")
    List<Object[]> getWalletTypeStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Failure Analysis Queries
    @Query("SELECT p.failureCode, COUNT(p), SUM(p.amount) FROM Payment p WHERE p.status = 'FAILED' AND p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.failureCode")
    List<Object[]> getFailureStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p.gateway, p.failureCode, COUNT(p) FROM Payment p WHERE p.status = 'FAILED' AND p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.gateway, p.failureCode")
    List<Object[]> getGatewayFailureStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Refund Analysis Queries
    @Query("SELECT p.gateway, COUNT(p), SUM(p.refundAmount) FROM Payment p WHERE p.refundAmount > 0 AND p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.gateway")
    List<Object[]> getRefundStatsByGateway(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p.refundStatus, COUNT(p), SUM(p.refundAmount) FROM Payment p WHERE p.refundAmount > 0 GROUP BY p.refundStatus")
    List<Object[]> getRefundStatsByStatus();

    // Payment Success Rate Queries
    @Query("SELECT p.gateway, " +
           "COUNT(CASE WHEN p.status = 'COMPLETED' THEN 1 END) as successful, " +
           "COUNT(CASE WHEN p.status = 'FAILED' THEN 1 END) as failed, " +
           "COUNT(*) as total " +
           "FROM Payment p WHERE p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.gateway")
    List<Object[]> getGatewaySuccessRates(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Payment Method Preference Queries
    @Query("SELECT p.user.id, p.method, COUNT(p) as usage_count FROM Payment p WHERE p.status = 'COMPLETED' AND p.createdAt BETWEEN :startDate AND :endDate GROUP BY p.user.id, p.method")
    List<Object[]> getUserPaymentMethodPreferences(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
}
