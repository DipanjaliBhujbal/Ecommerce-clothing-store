package com.eiadss.store.service;

import com.eiadss.store.entity.Product;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Wishlist;
import com.eiadss.store.entity.Bought;
import com.eiadss.store.dao.ProductRepo;
import com.eiadss.store.dao.WishlistRepo;
import com.eiadss.store.dao.BoughtRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private WishlistRepo wishlistRepo;

    @Autowired
    private BoughtRepo boughtRepo;

    public List<Product> getRecommendationsForUser(Long userId, int limit) {
        List<Product> recommendations = new ArrayList<>();
        
        // Get user's purchase history
        List<Product> purchasedProducts = getUserPurchasedProducts(userId);
        
        // Get user's wishlist
        List<Product> wishlistProducts = getUserWishlistProducts(userId);
        
        // Combine user's interests
        Set<String> userCategories = new HashSet<>();
        Set<String> userBrands = new HashSet<>();
        Set<Integer> userGenders = new HashSet<>();
        
        for (Product product : purchasedProducts) {
            if (product.getCategory() != null) userCategories.add(product.getCategory());
            if (product.getBrand() != null) userBrands.add(product.getBrand());
            userGenders.add(product.getGender());
        }
        
        for (Product product : wishlistProducts) {
            if (product.getCategory() != null) userCategories.add(product.getCategory());
            if (product.getBrand() != null) userBrands.add(product.getBrand());
            userGenders.add(product.getGender());
        }
        
        // Get products based on user preferences
        recommendations.addAll(getProductsByCategories(new ArrayList<>(userCategories), limit / 2));
        recommendations.addAll(getProductsByBrands(new ArrayList<>(userBrands), limit / 2));
        recommendations.addAll(getProductsByGender(new ArrayList<>(userGenders), limit / 4));
        
        // Add trending products
        recommendations.addAll(getTrendingProducts(limit / 4));
        
        // Remove already purchased/wishlisted products and limit results
        Set<Long> excludedProductIds = new HashSet<>();
        purchasedProducts.forEach(p -> excludedProductIds.add(p.getId()));
        wishlistProducts.forEach(p -> excludedProductIds.add(p.getId()));
        
        return recommendations.stream()
                .filter(p -> !excludedProductIds.contains(p.getId()))
                .distinct()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public List<Product> getSimilarProducts(Long productId, int limit) {
        Optional<Product> productOpt = productRepo.findById(productId);
        if (!productOpt.isPresent()) {
            return new ArrayList<>();
        }
        
        Product product = productOpt.get();
        List<Product> similarProducts = new ArrayList<>();
        
        // Get products in same category
        if (product.getCategory() != null) {
            similarProducts.addAll(productRepo.findByCategory(product.getCategory()));
        }
        
        // Get products from same brand
        if (product.getBrand() != null) {
            similarProducts.addAll(productRepo.findByBrand(product.getBrand()));
        }
        
        // Get products with same gender
        similarProducts.addAll(productRepo.findByGender(product.getGender()));
        
        // Remove the original product and limit results
        return similarProducts.stream()
                .filter(p -> !p.getId().equals(productId))
                .filter(p -> p.getIsActive())
                .distinct()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public List<Product> getTrendingProducts(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return productRepo.findBestSellingProducts(pageable).getContent();
    }

    public List<Product> getBestSellingProducts(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return productRepo.findMostReviewedProducts(pageable).getContent();
    }

    public List<Product> getTopRatedProducts(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return productRepo.findTopRatedProducts(pageable).getContent();
    }

    public List<Product> getNewArrivals(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return productRepo.findNewestProducts(pageable).getContent();
    }

    public List<Product> getDiscountedProducts(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return productRepo.findDiscountedProducts(pageable).getContent();
    }

    public List<Product> getProductsByCategories(List<String> categories, int limit) {
        List<Product> products = new ArrayList<>();
        for (String category : categories) {
            products.addAll(productRepo.findByCategory(category));
        }
        return products.stream()
                .filter(p -> p.getIsActive())
                .distinct()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public List<Product> getProductsByBrands(List<String> brands, int limit) {
        List<Product> products = new ArrayList<>();
        for (String brand : brands) {
            products.addAll(productRepo.findByBrand(brand));
        }
        return products.stream()
                .filter(p -> p.getIsActive())
                .distinct()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public List<Product> getProductsByGender(List<Integer> genders, int limit) {
        List<Product> products = new ArrayList<>();
        for (Integer gender : genders) {
            products.addAll(productRepo.findByGender(gender));
        }
        return products.stream()
                .filter(p -> p.getIsActive())
                .distinct()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public List<Product> getYouMayAlsoLikeProducts(Long userId, int limit) {
        // This is a more sophisticated recommendation algorithm
        List<Product> userProducts = getUserPurchasedProducts(userId);
        if (userProducts.isEmpty()) {
            return getTrendingProducts(limit);
        }
        
        // Find products frequently bought together
        Map<Long, Integer> productFrequency = new HashMap<>();
        
        for (Product userProduct : userProducts) {
            List<Product> relatedProducts = getSimilarProducts(userProduct.getId(), 20);
            for (Product related : relatedProducts) {
                productFrequency.put(related.getId(), productFrequency.getOrDefault(related.getId(), 0) + 1);
            }
        }
        
        // Sort by frequency and get top recommendations
        List<Long> recommendedIds = productFrequency.entrySet().stream()
                .sorted(Map.Entry.<Long, Integer>comparingByValue().reversed())
                .limit(limit)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
        
        return recommendedIds.stream()
                .map(id -> productRepo.findById(id))
                .filter(Optional::isPresent)
                .map(Optional::get)
                .collect(Collectors.toList());
    }

    private List<Product> getUserPurchasedProducts(Long userId) {
        // This would typically involve joining through orders
        // For now, return empty list - implement based on your order structure
        return new ArrayList<>();
    }

    private List<Product> getUserWishlistProducts(Long userId) {
        List<Wishlist> wishlistItems = wishlistRepo.findByUserId(userId);
        return wishlistItems.stream()
                .map(Wishlist::getProduct)
                .collect(Collectors.toList());
    }
}
