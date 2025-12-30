package com.eiadss.store.dao;

import com.eiadss.store.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public interface ProductRepo extends JpaRepository<Product, Long> {
    List<Product> findByTypeId(int typeId);
    List<Product> findByGender(int gender);
    @Query
    List<Product> findByTypeIdAndGender(@Param("typeId") int typeId, @Param("gender") int gender);

    // Search and filter methods
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND (LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.category) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Product> searchProducts(@Param("keyword") String keyword);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND (LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.category) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Product> searchProducts(@Param("keyword") String keyword, int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.gender = :gender")
    List<Product> findByGender(@Param("gender") Integer gender);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.gender = :gender")
    List<Product> findByGender(@Param("gender") Integer gender, int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.category = :category")
    List<Product> findByCategory(@Param("category") String category);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.category = :category")
    List<Product> findByCategory(@Param("category") String category, int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.brand = :brand")
    List<Product> findByBrand(@Param("brand") String brand);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.brand = :brand")
    List<Product> findByBrand(@Param("brand") String brand, int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.basePrice BETWEEN :minPrice AND :maxPrice")
    List<Product> findByPriceRange(@Param("minPrice") Float minPrice, @Param("maxPrice") Float maxPrice);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.basePrice BETWEEN :minPrice AND :maxPrice")
    List<Product> findByPriceRange(@Param("minPrice") Float minPrice, @Param("maxPrice") Float maxPrice, int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.averageRating >= :minRating")
    List<Product> findByMinRating(@Param("minRating") Double minRating);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.averageRating >= :minRating")
    List<Product> findByMinRating(@Param("minRating") Double minRating, int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.totalStock > 0")
    List<Product> findInStockProducts();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.totalStock > 0")
    List<Product> findInStockProducts(int page, int size);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.discountPrice IS NOT NULL AND p.discountPrice > 0")
    List<Product> findDiscountedProducts();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.discountPrice IS NOT NULL AND p.discountPrice > 0")
    List<Product> findDiscountedProducts(int page, int size);
    
    // Combined filter queries
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND " +
           "(:gender IS NULL OR p.gender = :gender) AND " +
           "(:category IS NULL OR p.category = :category) AND " +
           "(:brand IS NULL OR p.brand = :brand) AND " +
           "(:minPrice IS NULL OR p.basePrice >= :minPrice) AND " +
           "(:maxPrice IS NULL OR p.basePrice <= :maxPrice) AND " +
           "(:minRating IS NULL OR p.averageRating >= :minRating) AND " +
           "(:inStock IS NULL OR (:inStock = false OR p.totalStock > 0))")
    List<Product> filterProducts(@Param("gender") Integer gender, 
                               @Param("category") String category,
                               @Param("brand") String brand,
                               @Param("minPrice") Float minPrice,
                               @Param("maxPrice") Float maxPrice,
                               @Param("minRating") Double minRating,
                               @Param("inStock") Boolean inStock);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND " +
           "(LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.brand) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.category) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "(:gender IS NULL OR p.gender = :gender) AND " +
           "(:category IS NULL OR p.category = :category) AND " +
           "(:brand IS NULL OR p.brand = :brand) AND " +
           "(:minPrice IS NULL OR p.basePrice >= :minPrice) AND " +
           "(:maxPrice IS NULL OR p.basePrice <= :maxPrice) AND " +
           "(:minRating IS NULL OR p.averageRating >= :minRating) AND " +
           "(:inStock IS NULL OR (:inStock = false OR p.totalStock > 0))")
    List<Product> searchAndFilterProducts(@Param("keyword") String keyword,
                                        @Param("gender") Integer gender, 
                                        @Param("category") String category,
                                        @Param("brand") String brand,
                                        @Param("minPrice") Float minPrice,
                                        @Param("maxPrice") Float maxPrice,
                                        @Param("minRating") Double minRating,
                                        @Param("inStock") Boolean inStock);
    
    // Sorting queries
    @Query("SELECT p FROM Product p WHERE p.isActive = true ORDER BY p.averageRating DESC")
    List<Product> findTopRatedProducts();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true ORDER BY p.reviewCount DESC")
    List<Product> findMostReviewedProducts();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true ORDER BY p.basePrice ASC")
    List<Product> findProductsByPriceAsc();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true ORDER BY p.basePrice DESC")
    List<Product> findProductsByPriceDesc();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true ORDER BY p.createdAt DESC")
    List<Product> findNewestProducts();
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true ORDER BY p.averageRating DESC, p.reviewCount DESC")
    List<Product> findBestSellingProducts();
    
    // Category and brand queries
    @Query("SELECT DISTINCT p.category FROM Product p WHERE p.isActive = true AND p.category IS NOT NULL")
    List<String> findAllCategories();
    
    @Query("SELECT DISTINCT p.brand FROM Product p WHERE p.isActive = true AND p.brand IS NOT NULL")
    List<String> findAllBrands();
    
    @Query("SELECT COUNT(p) FROM Product p WHERE p.isActive = true AND p.category = :category")
    Long countProductsByCategory(@Param("category") String category);
    
    @Query("SELECT COUNT(p) FROM Product p WHERE p.isActive = true AND p.brand = :brand")
    Long countProductsByBrand(@Param("brand") String brand);
}
