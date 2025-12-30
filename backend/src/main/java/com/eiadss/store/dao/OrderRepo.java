package com.eiadss.store.dao;

import com.eiadss.store.entity.Order;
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

    // Basic Order Queries
    Optional<Order> findByOrderNumber(String orderNumber);
    
    List<Order> findByUserId(Long userId);
    
    Page<Order> findByUserId(Long userId, Pageable pageable);
    
    List<Order> findByUser(User user);
    
    Page<Order> findByUser(User user, Pageable pageable);

    // Status-based Queries
    List<Order> findByStatus(Order.OrderStatus status);
    
    Page<Order> findByStatus(Order.OrderStatus status, Pageable pageable);
    
    List<Order> findByPaymentStatus(Order.PaymentStatus paymentStatus);
    
    List<Order> findByFulfillmentStatus(Order.FulfillmentStatus fulfillmentStatus);
    
    @Query("SELECT o FROM Order o WHERE o.status IN :statuses")
    List<Order> findByStatusIn(@Param("statuses") List<Order.OrderStatus> statuses);
    
    @Query("SELECT o FROM Order o WHERE o.paymentStatus IN :paymentStatuses")
    List<Order> findByPaymentStatusIn(@Param("paymentStatuses") List<Order.PaymentStatus> paymentStatuses);
    
    @Query("SELECT o FROM Order o WHERE o.fulfillmentStatus IN :fulfillmentStatuses")
    List<Order> findByFulfillmentStatusIn(@Param("fulfillmentStatuses") List<Order.FulfillmentStatus> fulfillmentStatuses);

    // Date-based Queries
    @Query("SELECT o FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findByCreatedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT o FROM Order o WHERE o.createdAt >= :startDate")
    List<Order> findByCreatedAtAfter(@Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT o FROM Order o WHERE o.createdAt <= :endDate")
    List<Order> findByCreatedAtBefore(@Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT o FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate ORDER BY o.createdAt DESC")
    Page<Order> findByCreatedAtBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate, Pageable pageable);

    // Payment Status Queries
    @Query("SELECT o FROM Order o WHERE o.paymentStatus = :paymentStatus AND o.createdAt >= :since")
    List<Order> findByPaymentStatusAndCreatedAtAfter(@Param("paymentStatus") Order.PaymentStatus paymentStatus, @Param("since") LocalDateTime since);
    
    @Query("SELECT o FROM Order o WHERE o.paymentStatus = :paymentStatus AND o.status = :orderStatus")
    List<Order> findByPaymentStatusAndOrderStatus(@Param("paymentStatus") Order.PaymentStatus paymentStatus, @Param("orderStatus") Order.OrderStatus orderStatus);

    // Tracking and Shipping Queries
    @Query("SELECT o FROM Order o WHERE o.trackingNumber IS NOT NULL AND o.trackingNumber != ''")
    List<Order> findOrdersWithTracking();
    
    @Query("SELECT o FROM Order o WHERE o.trackingNumber = :trackingNumber")
    Optional<Order> findByTrackingNumber(@Param("trackingNumber") String trackingNumber);
    
    @Query("SELECT o FROM Order o WHERE o.courierName = :courierName")
    List<Order> findByCourierName(@Param("courierName") String courierName);
    
    @Query("SELECT o FROM Order o WHERE o.estimatedDelivery BETWEEN :startDate AND :endDate")
    List<Order> findByEstimatedDeliveryBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Cancellation and Return Queries
    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.cancelledAt BETWEEN :startDate AND :endDate")
    List<Order> findCancelledOrdersBetween(@Param("status") Order.OrderStatus status, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.returnedAt BETWEEN :startDate AND :endDate")
    List<Order> findReturnedOrdersBetween(@Param("status") Order.OrderStatus status, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT o FROM Order o WHERE o.canBeCancelled = true")
    List<Order> findCancellableOrders();
    
    @Query("SELECT o FROM Order o WHERE o.canBeReturned = true")
    List<Order> findReturnableOrders();

    // Guest Order Queries
    @Query("SELECT o FROM Order o WHERE o.isGuestOrder = true")
    List<Order> findGuestOrders();
    
    @Query("SELECT o FROM Order o WHERE o.isGuestOrder = true AND o.guestEmail = :email")
    List<Order> findGuestOrdersByEmail(@Param("email") String email);
    
    @Query("SELECT o FROM Order o WHERE o.isGuestOrder = true AND o.guestPhone = :phone")
    List<Order> findGuestOrdersByPhone(@Param("phone") String phone);

    // Amount-based Queries
    @Query("SELECT o FROM Order o WHERE o.totalAmount >= :minAmount")
    List<Order> findByTotalAmountGreaterThanEqual(@Param("minAmount") Double minAmount);
    
    @Query("SELECT o FROM Order o WHERE o.totalAmount <= :maxAmount")
    List<Order> findByTotalAmountLessThanEqual(@Param("maxAmount") Double maxAmount);
    
    @Query("SELECT o FROM Order o WHERE o.totalAmount BETWEEN :minAmount AND :maxAmount")
    List<Order> findByTotalAmountBetween(@Param("minAmount") Double minAmount, @Param("maxAmount") Double maxAmount);
    
    @Query("SELECT o FROM Order o WHERE o.totalAmount >= :minAmount ORDER BY o.totalAmount DESC")
    Page<Order> findHighValueOrders(@Param("minAmount") Double minAmount, Pageable pageable);

    // Coupon-based Queries
    @Query("SELECT o FROM Order o WHERE o.couponCode IS NOT NULL")
    List<Order> findOrdersWithCoupons();
    
    @Query("SELECT o FROM Order o WHERE o.couponCode = :couponCode")
    List<Order> findByCouponCode(@Param("couponCode") String couponCode);
    
    @Query("SELECT o FROM Order o WHERE o.couponCode IS NOT NULL AND o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findCouponOrdersBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Search Queries
    @Query("SELECT o FROM Order o WHERE o.orderNumber LIKE %:keyword% OR o.notes LIKE %:keyword%")
    List<Order> searchOrders(@Param("keyword") String keyword);
    
    @Query("SELECT o FROM Order o WHERE o.orderNumber LIKE %:keyword% OR o.notes LIKE %:keyword%")
    Page<Order> searchOrders(@Param("keyword") String keyword, Pageable pageable);

    // Count Queries
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = :status")
    Long countByStatus(@Param("status") Order.OrderStatus status);
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.paymentStatus = :paymentStatus")
    Long countByPaymentStatus(@Param("paymentStatus") Order.PaymentStatus paymentStatus);
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.fulfillmentStatus = :fulfillmentStatus")
    Long countByFulfillmentStatus(@Param("fulfillmentStatus") Order.FulfillmentStatus fulfillmentStatus);
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    Long countOrdersBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.isGuestOrder = true")
    Long countGuestOrders();
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.couponCode IS NOT NULL")
    Long countOrdersWithCoupons();

    // Sum and Aggregate Queries
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.status = :status")
    Double sumTotalAmountByStatus(@Param("status") Order.OrderStatus status);
    
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.paymentStatus = :paymentStatus")
    Double sumTotalAmountByPaymentStatus(@Param("paymentStatus") Order.PaymentStatus paymentStatus);
    
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    Double sumTotalAmountBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT AVG(o.totalAmount) FROM Order o WHERE o.status = :status")
    Double avgTotalAmountByStatus(@Param("status") Order.OrderStatus status);
    
    @Query("SELECT MAX(o.totalAmount) FROM Order o")
    Double findMaxOrderAmount();
    
    @Query("SELECT MIN(o.totalAmount) FROM Order o")
    Double findMinOrderAmount();

    // Dashboard and Analytics Queries
    @Query("SELECT o.status, COUNT(o), SUM(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.status")
    List<Object[]> getOrderStatsByStatus(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT o.paymentStatus, COUNT(o), SUM(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY o.paymentStatus")
    List<Object[]> getOrderStatsByPaymentStatus(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT DATE(o.createdAt), COUNT(o), SUM(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(o.createdAt) ORDER BY DATE(o.createdAt)")
    List<Object[]> getDailyOrderStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT MONTH(o.createdAt), COUNT(o), SUM(o.totalAmount) FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate GROUP BY MONTH(o.createdAt) ORDER BY MONTH(o.createdAt)")
    List<Object[]> getMonthlyOrderStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Recent Orders Queries
    @Query("SELECT o FROM Order o WHERE o.user.id = :userId ORDER BY o.createdAt DESC")
    List<Order> findRecentOrdersByUser(@Param("userId") Long userId);
    
    @Query("SELECT o FROM Order o WHERE o.user.id = :userId ORDER BY o.createdAt DESC")
    Page<Order> findRecentOrdersByUser(@Param("userId") Long userId, Pageable pageable);
    
    @Query("SELECT o FROM Order o ORDER BY o.createdAt DESC")
    List<Order> findRecentOrders();
    
    @Query("SELECT o FROM Order o ORDER BY o.createdAt DESC")
    Page<Order> findRecentOrders(Pageable pageable);

    // Order Processing Queries
    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.createdAt < :cutoffDate")
    List<Order> findStuckOrders(@Param("status") Order.OrderStatus status, @Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT o FROM Order o WHERE o.paymentStatus = :paymentStatus AND o.createdAt < :cutoffDate")
    List<Order> findPendingPayments(@Param("paymentStatus") Order.PaymentStatus paymentStatus, @Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT o FROM Order o WHERE o.status = :shippedStatus AND o.shippedAt < :cutoffDate")
    List<Order> findOverdueShipments(@Param("shippedStatus") Order.OrderStatus shippedStatus, @Param("cutoffDate") LocalDateTime cutoffDate);

    // Refund-related Queries
    @Query("SELECT o FROM Order o WHERE o.refundAmount > 0")
    List<Order> findOrdersWithRefunds();
    
    @Query("SELECT o FROM Order o WHERE o.refundStatus IS NOT NULL")
    List<Order> findOrdersWithRefundStatus();
    
    @Query("SELECT SUM(o.refundAmount) FROM Order o WHERE o.refundStatus = 'COMPLETED'")
    Double sumCompletedRefunds();

    // Advanced Filtering Queries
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

    // Order Item Related Queries
    @Query("SELECT DISTINCT o FROM Order o JOIN o.items i WHERE i.productVariant.product.id = :productId")
    List<Order> findOrdersByProduct(@Param("productId") Long productId);
    
    @Query("SELECT DISTINCT o FROM Order o JOIN o.items i WHERE i.productVariant.product.category = :category")
    List<Order> findOrdersByCategory(@Param("category") String category);
    
    @Query("SELECT DISTINCT o FROM Order o JOIN o.items i WHERE i.productVariant.product.brand = :brand")
    List<Order> findOrdersByBrand(@Param("brand") String brand);

    // Order Status Transition Queries
    @Query("SELECT o FROM Order o WHERE o.status = :fromStatus AND o.updatedAt < :cutoffDate")
    List<Order> findOrdersForStatusTransition(@Param("fromStatus") Order.OrderStatus fromStatus, @Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT o FROM Order o WHERE o.paymentStatus = :completedStatus AND o.status = :placedStatus")
    List<Order> findPaidOrdersToConfirm(@Param("completedStatus") Order.PaymentStatus completedStatus, @Param("placedStatus") Order.OrderStatus placedStatus);
    
    @Query("SELECT o FROM Order o WHERE o.status = :confirmedStatus AND o.fulfillmentStatus = :processingStatus")
    List<Order> findConfirmedOrdersToShip(@Param("confirmedStatus") Order.OrderStatus confirmedStatus, @Param("processingStatus") Order.FulfillmentStatus processingStatus);
}
