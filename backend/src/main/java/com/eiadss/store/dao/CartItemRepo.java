package com.eiadss.store.dao;

import com.eiadss.store.entity.CartItem;
import com.eiadss.store.entity.Cart;
import com.eiadss.store.entity.ProductVariant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartItemRepo extends JpaRepository<CartItem, Long> {
    List<CartItem> findByCart(Cart cart);
    List<CartItem> findByCartId(Long cartId);
    
    Optional<CartItem> findByCartAndProductVariant(Cart cart, ProductVariant productVariant);
    Optional<CartItem> findByCartIdAndProductVariantId(Long cartId, Long productVariantId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId")
    List<CartItem> findItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.id = :productVariantId")
    Optional<CartItem> findItemByCartAndVariant(@Param("cartId") Long cartId, @Param("productVariantId") Long productVariantId);
    
    @Query("SELECT COUNT(ci) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Long countItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT SUM(ci.quantity) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Long getTotalQuantityByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT SUM(ci.totalPrice) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Double getTotalPriceByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId ORDER BY ci.addedAt DESC")
    List<CartItem> findItemsByCartIdOrderByAddedAt(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId ORDER BY ci.updatedAt DESC")
    List<CartItem> findItemsByCartIdOrderByUpdatedAt(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.stock > 0")
    List<CartItem> findInStockItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.stock < ci.quantity")
    List<CartItem> findOutOfStockItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.discountPrice IS NOT NULL AND ci.productVariant.discountPrice > 0")
    List<CartItem> findDiscountedItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.product.id = :productId")
    List<CartItem> findItemsByCartIdAndProductId(@Param("cartId") Long cartId, @Param("productId") Long productId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.product.category = :category")
    List<CartItem> findItemsByCartIdAndCategory(@Param("cartId") Long cartId, @Param("category") String category);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.product.brand = :brand")
    List<CartItem> findItemsByCartIdAndBrand(@Param("cartId") Long cartId, @Param("brand") String brand);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.product.gender = :gender")
    List<CartItem> findItemsByCartIdAndGender(@Param("cartId") Long cartId, @Param("gender") Integer gender);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.unitPrice >= :minPrice")
    List<CartItem> findItemsByCartIdWithMinPrice(@Param("cartId") Long cartId, @Param("minPrice") Double minPrice);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.unitPrice <= :maxPrice")
    List<CartItem> findItemsByCartIdWithMaxPrice(@Param("cartId") Long cartId, @Param("maxPrice") Double maxPrice);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.unitPrice BETWEEN :minPrice AND :maxPrice")
    List<CartItem> findItemsByCartIdInPriceRange(@Param("cartId") Long cartId, @Param("minPrice") Double minPrice, @Param("maxPrice") Double maxPrice);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.quantity >= :minQuantity")
    List<CartItem> findItemsByCartIdWithMinQuantity(@Param("cartId") Long cartId, @Param("minQuantity") Integer minQuantity);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.quantity <= :maxQuantity")
    List<CartItem> findItemsByCartIdWithMaxQuantity(@Param("cartId") Long cartId, @Param("maxQuantity") Integer maxQuantity);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.addedAt >= :since")
    List<CartItem> findItemsByCartIdAddedSince(@Param("cartId") Long cartId, @Param("since") java.time.LocalDateTime since);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.updatedAt >= :since")
    List<CartItem> findItemsByCartIdUpdatedSince(@Param("cartId") Long cartId, @Param("since") java.time.LocalDateTime since);
    
    @Query("SELECT DISTINCT ci.productVariant.product.id FROM CartItem ci WHERE ci.cart.id = :cartId")
    List<Long> findDistinctProductIdsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT DISTINCT ci.productVariant.product.category FROM CartItem ci WHERE ci.cart.id = :cartId")
    List<String> findDistinctCategoriesByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT DISTINCT ci.productVariant.product.brand FROM CartItem ci WHERE ci.cart.id = :cartId")
    List<String> findDistinctBrandsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT COUNT(DISTINCT ci.productVariant.product.id) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Long countDistinctProductsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT AVG(ci.unitPrice) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Double getAverageItemPriceByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT MAX(ci.unitPrice) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Double getMaxItemPriceByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT MIN(ci.unitPrice) FROM CartItem ci WHERE ci.cart.id = :cartId")
    Double getMinItemPriceByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId ORDER BY ci.unitPrice DESC")
    List<CartItem> findItemsByCartIdOrderByPriceDesc(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId ORDER BY ci.unitPrice ASC")
    List<CartItem> findItemsByCartIdOrderByPriceAsc(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId ORDER BY ci.quantity DESC")
    List<CartItem> findItemsByCartIdOrderByQuantityDesc(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId ORDER BY ci.quantity ASC")
    List<CartItem> findItemsByCartIdOrderByQuantityAsc(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.stock >= ci.quantity")
    List<CartItem> findAvailableItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.stock < ci.quantity")
    List<CartItem> findUnavailableItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.isActive = true")
    List<CartItem> findActiveVariantItemsByCartId(@Param("cartId") Long cartId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.id = :cartId AND ci.productVariant.isActive = false")
    List<CartItem> findInactiveVariantItemsByCartId(@Param("cartId") Long cartId);
}
