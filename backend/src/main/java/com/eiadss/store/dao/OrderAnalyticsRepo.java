package com.eiadss.store.dao;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.Refund;
import com.eiadss.store.entity.User;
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
public interface OrderRepo extends JpaRepository<Order, Long> {

    // Basic CRUD operations inherited from JpaRepository

    // Find by user
    Page<Order> findByUserId(Long userId, Pageable pageable);
    List<Order> findByUserId(Long userId);

    // Find by order number
    Optional<Order> findByOrderNumber(String orderNumber);

    // Find by status
    List<Order> findByStatus(Order.OrderStatus status);
    Long countByStatus(Order.OrderStatus status);

    // Find by payment status
    List<Order> findByPaymentStatus(Order.PaymentStatus paymentStatus);

    // Find by date range
    List<Order> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Long countOrdersBetween(LocalDateTime startDate, LocalDateTime endDate);

    // Find by amount range
    List<Order> findByTotalAmountBetween(Double minAmount, Double maxAmount);

    // Complex filtering queries
    @Query("SELECT o FROM Order o WHERE " +
           "(:userId IS NULL OR o.user.id = :userId) AND " +
           "(:status IS NULL OR o.status = :status) AND " +
           "(:paymentStatus IS NULL OR o.paymentStatus = :paymentStatus) AND " +
           "(:startDate IS NULL OR o.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR o.createdAt <= :endDate) AND " +
           "(:minAmount IS NULL OR o.totalAmount >= :minAmount) AND " +
           "(:maxAmount IS NULL OR o.totalAmount <= :maxAmount)")
    Page<Order> findOrdersWithFilters(
            @Param("userId") Long userId,
            @Param("status") Order.OrderStatus status,
            @Param("paymentStatus") Order.PaymentStatus paymentStatus,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            @Param("minAmount") Double minAmount,
            @Param("maxAmount") Double maxAmount,
            Pageable pageable
    );

    // Aggregation queries for analytics
    @Query("SELECT COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    Long countOrdersBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    Double sumTotalAmountBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT AVG(o.totalAmount) FROM Order o WHERE o.status = :status")
    Double avgTotalAmountByStatus(@Param("status") Order.OrderStatus status);

    @Query("SELECT MAX(o.totalAmount) FROM Order o")
    Double findMaxOrderAmount();

    @Query("SELECT MIN(o.totalAmount) FROM Order o WHERE o.totalAmount > 0")
    Double findMinOrderAmount();

    // Daily/Monthly statistics
    @Query("SELECT o.status, COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.status")
    List<Object[]> getOrderStatsByStatus(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT DATE(o.createdAt), COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(o.createdAt) ORDER BY DATE(o.createdAt)")
    List<Object[]> getDailyOrderStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT MONTH(o.createdAt), YEAR(o.createdAt), COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY MONTH(o.createdAt), YEAR(o.createdAt) ORDER BY YEAR(o.createdAt), MONTH(o.createdAt)")
    List<Object[]> getMonthlyOrderStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Revenue analytics
    @Query("SELECT o.status, SUM(o.totalAmount), COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.status")
    List<Object[]> getRevenueByStatus(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // User analytics
    @Query("SELECT COUNT(DISTINCT o.user.id) FROM Order o WHERE o.createdAt >= :date")
    Long countDistinctUsersByCreatedAtAfter(@Param("date") LocalDateTime date);

    // Recent orders
    List<Order> findTop10ByOrderByCreatedAtDesc();

    // Search functionality
    @Query("SELECT o FROM Order o WHERE " +
           "o.orderNumber LIKE %:keyword% OR " +
           "o.user.userName LIKE %:keyword% OR " +
           "o.user.email LIKE %:keyword%")
    Page<Order> searchOrders(@Param("keyword") String keyword, Pageable pageable);

    // Order status transitions
    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.createdAt < :cutoffTime")
    List<Order> findStuckOrders(@Param("status") Order.OrderStatus status, @Param("cutoffTime") LocalDateTime cutoffTime);

    // Payment related queries
    @Query("SELECT o FROM Order o WHERE o.payment.id = :paymentId")
    List<Order> findByPaymentId(@Param("paymentId") Long paymentId);

    // Refund related queries
    @Query("SELECT o FROM Order o WHERE o.refund.id = :refundId")
    List<Order> findByRefundId(@Param("refundId") Long refundId);

    // Delivery partner queries
    @Query("SELECT o FROM Order o WHERE o.deliveryPartnerId = :partnerId")
    List<Order> findByDeliveryPartnerId(@Param("partnerId") String partnerId);

    // Order fulfillment analytics
    @Query("SELECT o.courierName, COUNT(o) FROM Order o WHERE o.status = 'SHIPPED' AND o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.courierName")
    List<Object[]> getOrdersByCourier(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Average order value by time period
    @Query("SELECT DATE(o.createdAt), AVG(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(o.createdAt)")
    List<Object[]> getAverageOrderValueByDay(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Order completion rate
    @Query("SELECT " +
           "COUNT(CASE WHEN o.status = 'DELIVERED' THEN 1 END) * 100.0 / COUNT(o), " +
           "COUNT(CASE WHEN o.status = 'CANCELLED' THEN 1 END) * 100.0 / COUNT(o), " +
           "COUNT(CASE WHEN o.status = 'RETURNED' THEN 1 END) * 100.0 / COUNT(o) " +
           "FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    Object[] getOrderCompletionRates(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Top customers by order value
    @Query("SELECT o.user.id, o.user.userName, SUM(o.totalAmount), COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.user.id, o.user.userName ORDER BY SUM(o.totalAmount) DESC")
    List<Object[]> getTopCustomersByRevenue(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Order trends by hour of day
    @Query("SELECT HOUR(o.createdAt), COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY HOUR(o.createdAt) ORDER BY HOUR(o.createdAt)")
    List<Object[]> getOrdersByHourOfDay(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Order trends by day of week
    @Query("SELECT DAYOFWEEK(o.createdAt), COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY DAYOFWEEK(o.createdAt) ORDER BY DAYOFWEEK(o.createdAt)")
    List<Object[]> getOrdersByDayOfWeek(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Geographic distribution (assuming address fields)
    @Query("SELECT o.shippingAddress, COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.shippingAddress ORDER BY COUNT(o) DESC")
    List<Object[]> getOrdersByRegion(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Product performance in orders
    @Query("SELECT oi.product.id, oi.product.productName, SUM(oi.quantity), SUM(oi.quantity * oi.price) FROM OrderItem oi JOIN oi.order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY oi.product.id, oi.product.productName ORDER BY SUM(oi.quantity) DESC")
    List<Object[]> getTopSellingProducts(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Order value distribution
    @Query("SELECT " +
           "CASE " +
           "WHEN o.totalAmount < 100 THEN 'Under 100' " +
           "WHEN o.totalAmount BETWEEN 100 AND 500 THEN '100-500' " +
           "WHEN o.totalAmount BETWEEN 500 AND 1000 THEN '500-1000' " +
           "WHEN o.totalAmount BETWEEN 1000 AND 5000 THEN '1000-5000' " +
           "ELSE 'Over 5000' " +
           "END, COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY " +
           "CASE " +
           "WHEN o.totalAmount < 100 THEN 'Under 100' " +
           "WHEN o.totalAmount BETWEEN 100 AND 500 THEN '100-500' " +
           "WHEN o.totalAmount BETWEEN 500 AND 1000 THEN '500-1000' " +
           "WHEN o.totalAmount BETWEEN 1000 AND 5000 THEN '1000-5000' " +
           "ELSE 'Over 5000' " +
           "END")
    List<Object[]> getOrderValueDistribution(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Conversion funnel metrics
    @Query("SELECT " +
           "COUNT(CASE WHEN o.status = 'PLACED' THEN 1 END) as placed, " +
           "COUNT(CASE WHEN o.status = 'CONFIRMED' THEN 1 END) as confirmed, " +
           "COUNT(CASE WHEN o.status = 'SHIPPED' THEN 1 END) as shipped, " +
           "COUNT(CASE WHEN o.status = 'DELIVERED' THEN 1 END) as delivered " +
           "FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    Object[] getConversionFunnel(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Customer retention metrics
    @Query("SELECT " +
           "COUNT(DISTINCT o1.user.id) as new_customers, " +
           "COUNT(DISTINCT CASE WHEN o2.user.id IS NOT NULL THEN o1.user.id END) as returning_customers " +
           "FROM Order o1 LEFT JOIN Order o2 ON o1.user.id = o2.user.id " +
           "AND o2.createdAt < :startDate " +
           "WHERE o1.createdAt BETWEEN :startDate AND :endDate")
    Object[] getCustomerRetentionMetrics(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Average time to complete orders
    @Query("SELECT AVG(TIMESTAMPDIFF(HOUR, o.createdAt, o.deliveredAt)) FROM Order o WHERE o.status = 'DELIVERED' AND o.createdAt BETWEEN :startDate AND :endDate")
    Double getAverageOrderCompletionTime(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Orders with specific payment methods
    @Query("SELECT o FROM Order o JOIN o.payment p WHERE p.method = :method AND o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findByPaymentMethod(@Param("method") Payment.PaymentMethod method, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Orders with refunds
    @Query("SELECT o FROM Order o WHERE o.refund IS NOT NULL AND o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findOrdersWithRefunds(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Failed payment orders
    @Query("SELECT o FROM Order o JOIN o.payment p WHERE p.status = 'FAILED' AND o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findOrdersWithFailedPayments(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Orders by shipping method
    @Query("SELECT o.methodOfPayment, COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.methodOfPayment")
    List<Object[]> getOrdersByPaymentMethod(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Order cancellation analysis
    @Query("SELECT o.cancellationReason, COUNT(o) FROM Order o WHERE o.status = 'CANCELLED' AND o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.cancellationReason")
    List<Object[]> getCancellationReasons(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Order return analysis
    @Query("SELECT o.returnReason, COUNT(o) FROM Order o WHERE o.status = 'RETURNED' AND o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.returnReason")
    List<Object[]> getReturnReasons(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Peak ordering times
    @Query("SELECT HOUR(o.createdAt), COUNT(o) as order_count FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY HOUR(o.createdAt) ORDER BY order_count DESC LIMIT 5")
    List<Object[]> getPeakOrderingHours(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Monthly growth rate
    @Query("SELECT " +
           "MONTH(o.createdAt) as month, " +
           "YEAR(o.createdAt) as year, " +
           "COUNT(o) as orders, " +
           "LAG(COUNT(o)) OVER (ORDER BY YEAR(o.createdAt), MONTH(o.createdAt)) as previous_month_orders " +
           "FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate " +
           "GROUP BY YEAR(o.createdAt), MONTH(o.createdAt) " +
           "ORDER BY YEAR(o.createdAt), MONTH(o.createdAt)")
    List<Object[]> getMonthlyGrowthRate(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
}
