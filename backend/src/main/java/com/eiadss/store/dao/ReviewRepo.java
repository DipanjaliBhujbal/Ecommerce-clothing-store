package com.eiadss.store.dao;

import com.eiadss.store.entity.Review;
import com.eiadss.store.entity.Product;
import com.eiadss.store.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepo extends JpaRepository<Review, Long> {
    List<Review> findByProduct(Product product);
    List<Review> findByProductId(Long productId);
    
    Page<Review> findByProduct(Product product, Pageable pageable);
    Page<Review> findByProductId(Long productId, Pageable pageable);
    
    List<Review> findByProductAndIsApproved(Product product, Boolean isApproved);
    List<Review> findByProductIdAndIsApproved(Long productId, Boolean isApproved);
    
    Page<Review> findByProductAndIsApproved(Product product, Boolean isApproved, Pageable pageable);
    Page<Review> findByProductIdAndIsApproved(Long productId, Boolean isApproved, Pageable pageable);
    
    List<Review> findByUser(User user);
    List<Review> findByUserId(Long userId);
    
    Optional<Review> findByProductAndUser(Product product, User user);
    Optional<Review> findByProductIdAndUserId(Long productId, Long userId);
    
    List<Review> findByProductAndIsApprovedAndIsVerified(Product product, Boolean isApproved, Boolean isVerified);
    List<Review> findByProductIdAndIsApprovedAndIsVerified(Long productId, Boolean isApproved, Boolean isVerified);
    
    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.product.id = :productId AND r.isApproved = true")
    Double findAverageRatingByProductId(@Param("productId") Long productId);
    
    @Query("SELECT COUNT(r) FROM Review r WHERE r.product.id = :productId AND r.isApproved = true")
    Long countApprovedReviewsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT r FROM Review r WHERE r.product.id = :productId AND r.isApproved = true ORDER BY r.helpfulCount DESC")
    List<Review> findMostHelpfulReviewsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT r FROM Review r WHERE r.product.id = :productId AND r.isApproved = true ORDER BY r.createdAt DESC")
    List<Review> findLatestReviewsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT r FROM Review r WHERE r.product.id = :productId AND r.isApproved = true ORDER BY r.rating DESC")
    List<Review> findHighestRatedReviewsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT r FROM Review r WHERE r.product.id = :productId AND r.isApproved = true ORDER BY r.rating ASC")
    List<Review> findLowestRatedReviewsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT COUNT(r) FROM Review r WHERE r.rating = :rating AND r.product.id = :productId AND r.isApproved = true")
    Long countReviewsByRatingAndProductId(@Param("rating") Integer rating, @Param("productId") Long productId);
    
    @Query("SELECT r.rating, COUNT(r) FROM Review r WHERE r.product.id = :productId AND r.isApproved = true GROUP BY r.rating ORDER BY r.rating DESC")
    List<Object[]> getRatingDistributionByProductId(@Param("productId") Long productId);
    
    @Query("SELECT r FROM Review r WHERE r.isApproved = false")
    List<Review> findPendingReviews();
    
    @Query("SELECT COUNT(r) FROM Review r WHERE r.isApproved = false")
    Long countPendingReviews();
    
    @Query("SELECT r FROM Review r WHERE r.isVerified = true AND r.isApproved = true")
    List<Review> findVerifiedReviews();
    
    @Query("SELECT r FROM Review r WHERE r.product.id = :productId AND r.isApproved = true AND (r.title LIKE %:keyword% OR r.comment LIKE %:keyword%)")
    List<Review> searchReviewsByProductId(@Param("productId") Long productId, @Param("keyword") String keyword);
    
    @Query("SELECT r FROM Review r WHERE r.isApproved = true AND r.rating BETWEEN :minRating AND :maxRating")
    List<Review> findByRatingRange(@Param("minRating") Integer minRating, @Param("maxRating") Integer maxRating);
    
    @Query("SELECT r FROM Review r WHERE r.product.id = :productId AND r.isApproved = true AND r.rating BETWEEN :minRating AND :maxRating")
    List<Review> findByProductIdAndRatingRange(@Param("productId") Long productId, @Param("minRating") Integer minRating, @Param("maxRating") Integer maxRating);
}
