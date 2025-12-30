package com.eiadss.store.dao;

import com.eiadss.store.entity.Product;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WishlistRepo extends JpaRepository<Wishlist, Long> {
    List<Wishlist> findByUser(User user);
    List<Wishlist> findByUserId(Long userId);
    Optional<Wishlist> findByUserAndProduct(User user, Product product);
    Optional<Wishlist> findByUserIdAndProductId(Long userId, Long productId);
    boolean existsByUserAndProduct(User user, Product product);
    boolean existsByUserIdAndProductId(Long userId, Long productId);
    
    @Query("SELECT w FROM Wishlist w WHERE w.user.id = :userId ORDER BY w.addedAt DESC")
    List<Wishlist> findByUserIdOrderByAddedAtDesc(@Param("userId") Long userId);
    
    void deleteByUserAndProduct(User user, Product product);
    void deleteByUserIdAndProductId(Long userId, Long productId);
}
