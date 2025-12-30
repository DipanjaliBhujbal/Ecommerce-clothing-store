package com.eiadss.store.dao;

import com.eiadss.store.entity.ProductVariant;
import com.eiadss.store.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductVariantRepo extends JpaRepository<ProductVariant, Long> {
    List<ProductVariant> findByProduct(Product product);
    List<ProductVariant> findByProductId(Long productId);
    List<ProductVariant> findByProductAndIsActive(Product product, Boolean isActive);
    List<ProductVariant> findByProductIdAndIsActive(Long productId, Boolean isActive);
    
    Optional<ProductVariant> findByProductAndSizeAndColorAndIsActive(Product product, String size, String color, Boolean isActive);
    Optional<ProductVariant> findByProductIdAndSizeAndColorAndIsActive(Long productId, String size, String color, Boolean isActive);
    
    Optional<ProductVariant> findBySkuAndIsActive(String sku, Boolean isActive);
    
    List<ProductVariant> findByProductAndSizeAndIsActive(Product product, String size, Boolean isActive);
    List<ProductVariant> findByProductIdAndSizeAndIsActive(Long productId, String size, Boolean isActive);
    
    List<ProductVariant> findByProductAndColorAndIsActive(Product product, String color, Boolean isActive);
    List<ProductVariant> findByProductIdAndColorAndIsActive(Long productId, String color, Boolean isActive);
    
    @Query("SELECT DISTINCT pv.size FROM ProductVariant pv WHERE pv.product.id = :productId AND pv.isActive = true")
    List<String> findDistinctSizesByProductId(@Param("productId") Long productId);
    
    @Query("SELECT DISTINCT pv.color FROM ProductVariant pv WHERE pv.product.id = :productId AND pv.isActive = true")
    List<String> findDistinctColorsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT pv FROM ProductVariant pv WHERE pv.stock > 0 AND pv.isActive = true")
    List<ProductVariant> findAvailableVariants();
    
    @Query("SELECT pv FROM ProductVariant pv WHERE pv.product.id = :productId AND pv.stock > 0 AND pv.isActive = true")
    List<ProductVariant> findAvailableVariantsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT COUNT(pv) FROM ProductVariant pv WHERE pv.product.id = :productId AND pv.stock > 0 AND pv.isActive = true")
    Long countAvailableVariantsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT MIN(pv.price) FROM ProductVariant pv WHERE pv.product.id = :productId AND pv.isActive = true")
    Float findMinPriceByProductId(@Param("productId") Long productId);
    
    @Query("SELECT MAX(pv.price) FROM ProductVariant pv WHERE pv.product.id = :productId AND pv.isActive = true")
    Float findMaxPriceByProductId(@Param("productId") Long productId);
    
    @Query("SELECT pv FROM ProductVariant pv WHERE pv.price <= :maxPrice AND pv.stock > 0 AND pv.isActive = true")
    List<ProductVariant> findByMaxPrice(@Param("maxPrice") Float maxPrice);
    
    @Query("SELECT pv FROM ProductVariant pv WHERE pv.price >= :minPrice AND pv.price <= :maxPrice AND pv.stock > 0 AND pv.isActive = true")
    List<ProductVariant> findByPriceRange(@Param("minPrice") Float minPrice, @Param("maxPrice") Float maxPrice);
}
