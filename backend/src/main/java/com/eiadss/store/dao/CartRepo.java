package com.eiadss.store.dao;

import com.eiadss.store.entity.Cart;
import com.eiadss.store.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepo extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUser(User user);
    Optional<Cart> findBySessionId(String sessionId);
    
    List<Cart> findByUserAndIsActive(User user, Boolean isActive);
    List<Cart> findBySessionIdAndIsActive(String sessionId, Boolean isActive);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true")
    Optional<Cart> findActiveCartByUserId(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true")
    Optional<Cart> findActiveCartBySessionId(@Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE (c.user.id = :userId OR c.sessionId = :sessionId) AND c.isActive = true")
    Optional<Cart> findActiveCartByUserOrSessionId(@Param("userId") Long userId, @Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE c.expiresAt < :now")
    List<Cart> findExpiredCarts(@Param("now") java.time.LocalDateTime now);
    
    @Query("SELECT COUNT(c) FROM Cart c WHERE c.user.id = :userId AND c.isActive = true")
    Long countActiveCartsByUserId(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(c) FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true")
    Long countActiveCartsBySessionId(@Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE c.isActive = true ORDER BY c.updatedAt DESC")
    List<Cart> findAllActiveCarts();
    
    @Query("SELECT c FROM Cart c WHERE c.isActive = true AND c.user IS NOT NULL ORDER BY c.updatedAt DESC")
    List<Cart> findAllActiveUserCarts();
    
    @Query("SELECT c FROM Cart c WHERE c.isActive = true AND c.sessionId IS NOT NULL ORDER BY c.updatedAt DESC")
    List<Cart> findAllActiveGuestCarts();
    
    @Query("SELECT COUNT(c) FROM Cart c WHERE c.isActive = true")
    Long countAllActiveCarts();
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.items IS NOT EMPTY")
    List<Cart> findActiveCartsWithItemsByUserId(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.items IS NOT EMPTY")
    List<Cart> findActiveCartsWithItemsBySessionId(@Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE c.id = :cartId AND c.isActive = true")
    Optional<Cart> findActiveCartById(@Param("cartId") Long cartId);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.createdAt >= :since")
    List<Cart> findRecentCartsByUserId(@Param("userId") Long userId, @Param("since") java.time.LocalDateTime since);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.createdAt >= :since")
    List<Cart> findRecentCartsBySessionId(@Param("sessionId") String sessionId, @Param("since") java.time.LocalDateTime since);
    
    @Query("SELECT COUNT(c) FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.createdAt >= :since")
    Long countRecentCartsByUserId(@Param("userId") Long userId, @Param("since") java.time.LocalDateTime since);
    
    @Query("SELECT COUNT(c) FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.createdAt >= :since")
    Long countRecentCartsBySessionId(@Param("sessionId") String sessionId, @Param("since") java.time.LocalDateTime since);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.totalItems > 0")
    List<Cart> findActiveCartsWithItemsByUserId(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.totalItems > 0")
    List<Cart> findActiveCartsWithItemsBySessionId(@Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.subtotal >= :minAmount")
    List<Cart> findCartsWithMinSubtotalByUserId(@Param("userId") Long userId, @Param("minAmount") Double minAmount);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.subtotal >= :minAmount")
    List<Cart> findCartsWithMinSubtotalBySessionId(@Param("sessionId") String sessionId, @Param("minAmount") Double minAmount);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.couponCode IS NOT NULL")
    List<Cart> findCartsWithCouponByUserId(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.couponCode IS NOT NULL")
    List<Cart> findCartsWithCouponBySessionId(@Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.shippingAddress IS NOT NULL")
    List<Cart> findCartsWithShippingAddressByUserId(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.shippingAddress IS NOT NULL")
    List<Cart> findCartsWithShippingAddressBySessionId(@Param("sessionId") String sessionId);
    
    @Query("SELECT c FROM Cart c WHERE c.user.id = :userId AND c.isActive = true AND c.billingAddress IS NOT NULL")
    List<Cart> findCartsWithBillingAddressByUserId(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Cart c WHERE c.sessionId = :sessionId AND c.isActive = true AND c.billingAddress IS NOT NULL")
    List<Cart> findCartsWithBillingAddressBySessionId(@Param("sessionId") String sessionId);
}
