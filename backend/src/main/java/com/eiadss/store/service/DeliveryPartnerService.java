package com.eiadss.store.service;

import com.eiadss.store.entity.DeliveryPartner;
import com.eiadss.store.entity.Order;
import com.eiadss.store.dao.DeliveryPartnerRepo;
import com.eiadss.store.dao.OrderRepo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class DeliveryPartnerService {

    private static final Logger logger = LoggerFactory.getLogger(DeliveryPartnerService.class);

    @Autowired
    private DeliveryPartnerRepo deliveryPartnerRepo;

    @Autowired
    private OrderRepo orderRepo;

    // Create new delivery partner
    public DeliveryPartner createDeliveryPartner(DeliveryPartner deliveryPartner) {
        try {
            // Check if partner code already exists
            if (deliveryPartnerRepo.findByPartnerCode(deliveryPartner.getPartnerCode()).isPresent()) {
                throw new RuntimeException("Partner code already exists: " + deliveryPartner.getPartnerCode());
            }

            // Set initial values
            deliveryPartner.setCreatedAt(LocalDateTime.now());
            deliveryPartner.setUpdatedAt(LocalDateTime.now());
            
            DeliveryPartner savedPartner = deliveryPartnerRepo.save(deliveryPartner);
            logger.info("Created delivery partner: {} with code: {}", 
                       savedPartner.getPartnerName(), savedPartner.getPartnerCode());
            
            return savedPartner;
        } catch (Exception e) {
            logger.error("Failed to create delivery partner: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to create delivery partner", e);
        }
    }

    // Get delivery partner by ID
    public DeliveryPartner getDeliveryPartnerById(Long id) {
        try {
            return deliveryPartnerRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Delivery partner not found with ID: " + id));
        } catch (Exception e) {
            logger.error("Failed to get delivery partner by ID {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to get delivery partner", e);
        }
    }

    // Get delivery partner by code
    public DeliveryPartner getDeliveryPartnerByCode(String partnerCode) {
        try {
            return deliveryPartnerRepo.findByPartnerCode(partnerCode)
                    .orElseThrow(() -> new RuntimeException("Delivery partner not found with code: " + partnerCode));
        } catch (Exception e) {
            logger.error("Failed to get delivery partner by code {}: {}", partnerCode, e.getMessage(), e);
            throw new RuntimeException("Failed to get delivery partner", e);
        }
    }

    // Get all delivery partners
    public Page<DeliveryPartner> getAllDeliveryPartners(int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return deliveryPartnerRepo.findAll(pageable);
        } catch (Exception e) {
            logger.error("Failed to get all delivery partners: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get all delivery partners", e);
        }
    }

    // Get active and available partners
    public List<DeliveryPartner> getAvailablePartners() {
        try {
            return deliveryPartnerRepo.findByIsActiveTrueAndIsAvailableTrue();
        } catch (Exception e) {
            logger.error("Failed to get available partners: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get available partners", e);
        }
    }

    // Get available partners with capacity
    public List<DeliveryPartner> getAvailablePartnersWithCapacity() {
        try {
            return deliveryPartnerRepo.findAvailablePartnersWithCapacity();
        } catch (Exception e) {
            logger.error("Failed to get available partners with capacity: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get available partners with capacity", e);
        }
    }

    // Get partners by city
    public List<DeliveryPartner> getPartnersByCity(String city) {
        try {
            return deliveryPartnerRepo.findByCity(city);
        } catch (Exception e) {
            logger.error("Failed to get partners by city {}: {}", city, e.getMessage(), e);
            throw new RuntimeException("Failed to get partners by city", e);
        }
    }

    // Get partners by service area
    public List<DeliveryPartner> getPartnersByServiceArea(String city) {
        try {
            return deliveryPartnerRepo.findPartnersByServiceArea(city);
        } catch (Exception e) {
            logger.error("Failed to get partners by service area {}: {}", city, e.getMessage(), e);
            throw new RuntimeException("Failed to get partners by service area", e);
        }
    }

    // Assign delivery partner to order
    public Order assignDeliveryPartner(Long orderId, Long partnerId) {
        try {
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found with ID: " + orderId));
            
            DeliveryPartner partner = getDeliveryPartnerById(partnerId);
            
            // Check if order can be shipped
            if (!order.canBeShipped()) {
                throw new RuntimeException("Order cannot be shipped in current status: " + order.getStatus());
            }
            
            // Check if partner can accept order
            if (!partner.canAcceptOrder()) {
                throw new RuntimeException("Partner cannot accept orders: " + partner.getPartnerName());
            }
            
            // Assign partner to order
            partner.assignOrder();
            
            // Update order with partner information
            // This would require adding partner fields to Order entity
            // order.setDeliveryPartner(partner);
            // order.setDeliveryPartnerCode(partner.getPartnerCode());
            
            // Ship the order
            order.shipOrder("AUTO-" + partner.getPartnerCode(), partner.getPartnerName());
            
            // Save both entities
            deliveryPartnerRepo.save(partner);
            Order savedOrder = orderRepo.save(order);
            
            logger.info("Assigned delivery partner {} to order {}", 
                       partner.getPartnerName(), order.getOrderNumber());
            
            return savedOrder;
        } catch (Exception e) {
            logger.error("Failed to assign delivery partner {} to order {}: {}", 
                        partnerId, orderId, e.getMessage(), e);
            throw new RuntimeException("Failed to assign delivery partner", e);
        }
    }

    // Auto-assign best delivery partner for order
    public Order autoAssignDeliveryPartner(Long orderId) {
        try {
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found with ID: " + orderId));
            
            if (!order.canBeShipped()) {
                throw new RuntimeException("Order cannot be shipped in current status: " + order.getStatus());
            }
            
            // Get shipping address city
            String city = order.getShippingAddress() != null ? order.getShippingAddress().getCity() : null;
            
            // Find best partner based on multiple criteria
            List<DeliveryPartner> availablePartners = getAvailablePartnersWithCapacity();
            
            // Filter by service area if city is available
            if (city != null) {
                availablePartners = availablePartners.stream()
                        .filter(partner -> partner.getServiceAreas() != null && 
                                       partner.getServiceAreas().contains(city))
                        .collect(Collectors.toList());
            }
            
            if (availablePartners.isEmpty()) {
                throw new RuntimeException("No available delivery partners found for order");
            }
            
            // Select best partner based on rating and current load
            DeliveryPartner bestPartner = availablePartners.stream()
                    .max((p1, p2) -> {
                        double score1 = calculatePartnerScore(p1);
                        double score2 = calculatePartnerScore(p2);
                        return Double.compare(score1, score2);
                    })
                    .orElseThrow(() -> new RuntimeException("Failed to select best partner"));
            
            return assignDeliveryPartner(orderId, bestPartner.getId());
        } catch (Exception e) {
            logger.error("Failed to auto-assign delivery partner for order {}: {}", orderId, e.getMessage(), e);
            throw new RuntimeException("Failed to auto-assign delivery partner", e);
        }
    }

    // Calculate partner score for selection
    private double calculatePartnerScore(DeliveryPartner partner) {
        double score = 0.0;
        
        // Rating weight: 40%
        score += partner.getRating() * 0.4;
        
        // Success rate weight: 30%
        double successRate = partner.getSuccessRate();
        score += (successRate / 100.0) * 0.3;
        
        // Load availability weight: 20%
        double loadScore = 1.0;
        if (partner.getMaxCapacity() != null) {
            loadScore = 1.0 - (double) partner.getCurrentLoad() / partner.getMaxCapacity();
        }
        score += loadScore * 0.2;
        
        // Experience weight: 10%
        double experienceScore = Math.min(partner.getTotalDeliveries() / 100.0, 1.0);
        score += experienceScore * 0.1;
        
        return score;
    }

    // Update delivery partner
    public DeliveryPartner updateDeliveryPartner(Long id, DeliveryPartner deliveryPartner) {
        try {
            DeliveryPartner existingPartner = getDeliveryPartnerById(id);
            
            // Update fields
            existingPartner.setPartnerName(deliveryPartner.getPartnerName());
            existingPartner.setContactPerson(deliveryPartner.getContactPerson());
            existingPartner.setPhoneNumber(deliveryPartner.getPhoneNumber());
            existingPartner.setEmail(deliveryPartner.getEmail());
            existingPartner.setAddress(deliveryPartner.getAddress());
            existingPartner.setCity(deliveryPartner.getCity());
            existingPartner.setState(deliveryPartner.getState());
            existingPartner.setPostalCode(deliveryPartner.getPostalCode());
            existingPartner.setCountry(deliveryPartner.getCountry());
            existingPartner.setMaxCapacity(deliveryPartner.getMaxCapacity());
            existingPartner.setCostPerDelivery(deliveryPartner.getCostPerDelivery());
            existingPartner.setCostPerKm(deliveryPartner.getCostPerKm());
            existingPartner.setInsuranceCoverage(deliveryPartner.getInsuranceCoverage());
            existingPartner.setInsuranceAmount(deliveryPartner.getInsuranceAmount());
            existingPartner.setContractStartDate(deliveryPartner.getContractStartDate());
            existingPartner.setContractEndDate(deliveryPartner.getContractEndDate());
            existingPartner.setPaymentTerms(deliveryPartner.getPaymentTerms());
            existingPartner.setSpecialInstructions(deliveryPartner.getSpecialInstructions());
            existingPartner.setServiceAreas(deliveryPartner.getServiceAreas());
            existingPartner.setVehicleTypes(deliveryPartner.getVehicleTypes());
            existingPartner.setUpdatedAt(LocalDateTime.now());
            
            DeliveryPartner savedPartner = deliveryPartnerRepo.save(existingPartner);
            logger.info("Updated delivery partner: {}", savedPartner.getPartnerName());
            
            return savedPartner;
        } catch (Exception e) {
            logger.error("Failed to update delivery partner {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to update delivery partner", e);
        }
    }

    // Activate delivery partner
    public DeliveryPartner activateDeliveryPartner(Long id) {
        try {
            DeliveryPartner partner = getDeliveryPartnerById(id);
            partner.activate();
            return deliveryPartnerRepo.save(partner);
        } catch (Exception e) {
            logger.error("Failed to activate delivery partner {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to activate delivery partner", e);
        }
    }

    // Deactivate delivery partner
    public DeliveryPartner deactivateDeliveryPartner(Long id) {
        try {
            DeliveryPartner partner = getDeliveryPartnerById(id);
            partner.deactivate();
            return deliveryPartnerRepo.save(partner);
        } catch (Exception e) {
            logger.error("Failed to deactivate delivery partner {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to deactivate delivery partner", e);
        }
    }

    // Suspend delivery partner
    public DeliveryPartner suspendDeliveryPartner(Long id) {
        try {
            DeliveryPartner partner = getDeliveryPartnerById(id);
            partner.suspend();
            return deliveryPartnerRepo.save(partner);
        } catch (Exception e) {
            logger.error("Failed to suspend delivery partner {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to suspend delivery partner", e);
        }
    }

    // Terminate delivery partner
    public DeliveryPartner terminateDeliveryPartner(Long id) {
        try {
            DeliveryPartner partner = getDeliveryPartnerById(id);
            partner.terminate();
            return deliveryPartnerRepo.save(partner);
        } catch (Exception e) {
            logger.error("Failed to terminate delivery partner {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to terminate delivery partner", e);
        }
    }

    // Update partner availability
    public DeliveryPartner updatePartnerAvailability(Long id, Boolean isAvailable) {
        try {
            DeliveryPartner partner = getDeliveryPartnerById(id);
            partner.setIsAvailable(isAvailable);
            partner.setUpdatedAt(LocalDateTime.now());
            return deliveryPartnerRepo.save(partner);
        } catch (Exception e) {
            logger.error("Failed to update availability for delivery partner {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to update partner availability", e);
        }
    }

    // Complete delivery and update partner performance
    public void completeDelivery(Long orderId, boolean successful) {
        try {
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found with ID: " + orderId));
            
            // This would require getting the delivery partner from the order
            // For now, we'll just log the completion
            if (successful) {
                order.deliverOrder();
                logger.info("Order {} delivered successfully", order.getOrderNumber());
            } else {
                logger.warn("Order {} delivery failed", order.getOrderNumber());
            }
            
            orderRepo.save(order);
            
            // Update partner performance would go here
            // if (order.getDeliveryPartner() != null) {
            //     order.getDeliveryPartner().completeOrder(successful);
            //     deliveryPartnerRepo.save(order.getDeliveryPartner());
            // }
        } catch (Exception e) {
            logger.error("Failed to complete delivery for order {}: {}", orderId, e.getMessage(), e);
            throw new RuntimeException("Failed to complete delivery", e);
        }
    }

    // Get delivery partner statistics
    public Map<String, Object> getDeliveryPartnerStatistics() {
        try {
            Map<String, Object> stats = new java.util.HashMap<>();
            
            // Status breakdown
            List<Object[]> statusStats = deliveryPartnerRepo.getPartnerStatusStats();
            Map<String, Long> statusBreakdown = statusStats.stream()
                    .collect(Collectors.toMap(
                            arr -> ((DeliveryPartner.PartnerStatus) arr[0]).toString(),
                            arr -> (Long) arr[1]
                    ));
            stats.put("statusBreakdown", statusBreakdown);
            
            // City distribution
            List<Object[]> cityStats = deliveryPartnerRepo.getPartnerCityStats();
            stats.put("cityDistribution", cityStats);
            
            // Rating distribution
            List<Object[]> ratingStats = deliveryPartnerRepo.getPartnerRatingStats();
            stats.put("ratingDistribution", ratingStats);
            
            // Performance metrics
            Double avgRating = deliveryPartnerRepo.getAverageRating();
            Double avgSuccessRate = deliveryPartnerRepo.getAverageSuccessRate();
            Double avgDeliveryTime = deliveryPartnerRepo.getAverageDeliveryTime();
            
            stats.put("averageRating", avgRating);
            stats.put("averageSuccessRate", avgSuccessRate);
            stats.put("averageDeliveryTime", avgDeliveryTime);
            
            // Load metrics
            Integer totalCurrentLoad = deliveryPartnerRepo.getTotalCurrentLoad();
            Integer totalMaxCapacity = deliveryPartnerRepo.getTotalMaxCapacity();
            
            stats.put("totalCurrentLoad", totalCurrentLoad);
            stats.put("totalMaxCapacity", totalMaxCapacity);
            
            // Count metrics
            Long totalPartners = deliveryPartnerRepo.count();
            Long activePartners = deliveryPartnerRepo.countByIsActiveTrue();
            Long availablePartners = deliveryPartnerRepo.countByIsActiveTrueAndIsAvailableTrue();
            
            stats.put("totalPartners", totalPartners);
            stats.put("activePartners", activePartners);
            stats.put("availablePartners", availablePartners);
            
            // Dashboard stats
            Object[] dashboardStats = deliveryPartnerRepo.getPartnerDashboardStats();
            stats.put("dashboardStats", Map.of(
                "totalPartners", dashboardStats[0],
                "activePartners", dashboardStats[1],
                "availablePartners", dashboardStats[2],
                "experiencedPartners", dashboardStats[3],
                "busyPartners", dashboardStats[4],
                "averageRating", dashboardStats[5],
                "totalCurrentLoad", dashboardStats[6],
                "totalMaxCapacity", dashboardStats[7]
            ));
            
            return stats;
        } catch (Exception e) {
            logger.error("Failed to get delivery partner statistics: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get delivery partner statistics", e);
        }
    }

    // Search delivery partners
    public Page<DeliveryPartner> searchDeliveryPartners(String keyword, int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return deliveryPartnerRepo.searchDeliveryPartners(keyword, pageable);
        } catch (Exception e) {
            logger.error("Failed to search delivery partners with keyword '{}': {}", keyword, e.getMessage(), e);
            throw new RuntimeException("Failed to search delivery partners", e);
        }
    }

    // Get delivery partners with filters
    public Page<DeliveryPartner> getDeliveryPartnersWithFilters(DeliveryPartner.PartnerStatus status, 
                                                               String city, String state, 
                                                               Double minRating, Boolean isActive, 
                                                               Boolean isAvailable, Integer maxLoad,
                                                               int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return deliveryPartnerRepo.findDeliveryPartnersWithFilters(
                    status, city, state, minRating, isActive, isAvailable, maxLoad, pageable);
        } catch (Exception e) {
            logger.error("Failed to get delivery partners with filters: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get delivery partners with filters", e);
        }
    }

    // Get top performing partners
    public List<DeliveryPartner> getTopPerformingPartners(Integer minDeliveries, int limit) {
        try {
            Pageable pageable = PageRequest.of(0, limit);
            return deliveryPartnerRepo.findTopPerformingPartners(minDeliveries, pageable);
        } catch (Exception e) {
            logger.error("Failed to get top performing partners: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get top performing partners", e);
        }
    }

    // Get partners with expiring contracts
    public List<DeliveryPartner> getPartnersWithExpiringContracts(int daysFromNow) {
        try {
            LocalDateTime startDate = LocalDateTime.now();
            LocalDateTime endDate = LocalDateTime.now().plusDays(daysFromNow);
            return deliveryPartnerRepo.findPartnersWithExpiringContracts(startDate, endDate);
        } catch (Exception e) {
            logger.error("Failed to get partners with expiring contracts: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners with expiring contracts", e);
        }
    }

    // Get idle partners
    public List<DeliveryPartner> getIdlePartners(int hours) {
        try {
            LocalDateTime cutoffDate = LocalDateTime.now().minusHours(hours);
            return deliveryPartnerRepo.findIdlePartners(cutoffDate);
        } catch (Exception e) {
            logger.error("Failed to get idle partners: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get idle partners", e);
        }
    }

    // Get partners by performance criteria
    public List<DeliveryPartner> getPartnersByPerformance(Integer minDeliveries, Double minSuccessRate, Double minRating) {
        try {
            return deliveryPartnerRepo.findPartnersByPerformance(minDeliveries, minSuccessRate);
        } catch (Exception e) {
            logger.error("Failed to get partners by performance: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners by performance", e);
        }
    }

    // Get partners with capacity for bulk orders
    public List<DeliveryPartner> getPartnersWithCapacityForBulk(Integer requiredCapacity) {
        try {
            return deliveryPartnerRepo.findPartnersWithCapacityForBulk(requiredCapacity);
        } catch (Exception e) {
            logger.error("Failed to get partners with capacity for bulk orders: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners with capacity for bulk orders", e);
        }
    }

    // Get partners by delivery time
    public List<DeliveryPartner> getPartnersByDeliveryTime(Integer maxTime) {
        try {
            return deliveryPartnerRepo.findPartnersByDeliveryTime(maxTime);
        } catch (Exception e) {
            logger.error("Failed to get partners by delivery time: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners by delivery time", e);
        }
    }

    // Get cost-efficient partners
    public List<DeliveryPartner> getCostEfficientPartners() {
        try {
            return deliveryPartnerRepo.findPartnersByCostEfficiency();
        } catch (Exception e) {
            logger.error("Failed to get cost-efficient partners: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get cost-efficient partners", e);
        }
    }

    // Get partner performance summary
    public List<Object[]> getPartnerPerformanceSummary() {
        try {
            return deliveryPartnerRepo.getPartnerPerformanceSummary();
        } catch (Exception e) {
            logger.error("Failed to get partner performance summary: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partner performance summary", e);
        }
    }

    // Get partners with recent activity
    public List<DeliveryPartner> getPartnersWithRecentActivity(int hours) {
        try {
            LocalDateTime since = LocalDateTime.now().minusHours(hours);
            return deliveryPartnerRepo.findPartnersWithRecentActivity(since);
        } catch (Exception e) {
            logger.error("Failed to get partners with recent activity: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners with recent activity", e);
        }
    }

    // Get partners with no recent activity
    public List<DeliveryPartner> getPartnersWithNoRecentActivity(int hours) {
        try {
            LocalDateTime since = LocalDateTime.now().minusHours(hours);
            return deliveryPartnerRepo.findPartnersWithNoRecentActivity(since);
        } catch (Exception e) {
            logger.error("Failed to get partners with no recent activity: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners with no recent activity", e);
        }
    }

    // Get partners with expired contracts
    public List<DeliveryPartner> getPartnersWithExpiredContracts() {
        try {
            LocalDateTime now = LocalDateTime.now();
            return deliveryPartnerRepo.findPartnersWithExpiredContracts(now);
        } catch (Exception e) {
            logger.error("Failed to get partners with expired contracts: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners with expired contracts", e);
        }
    }

    // Get partners with upcoming renewals
    public List<DeliveryPartner> getPartnersWithUpcomingRenewals(int daysFromNow) {
        try {
            LocalDateTime startDate = LocalDateTime.now();
            LocalDateTime endDate = LocalDateTime.now().plusDays(daysFromNow);
            return deliveryPartnerRepo.findPartnersWithUpcomingRenewals(startDate, endDate);
        } catch (Exception e) {
            logger.error("Failed to get partners with upcoming renewals: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners with upcoming renewals", e);
        }
    }

    // Get partner load distribution
    public List<Object[]> getPartnerLoadDistribution() {
        try {
            return deliveryPartnerRepo.getPartnerLoadDistribution();
        } catch (Exception e) {
            logger.error("Failed to get partner load distribution: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partner load distribution", e);
        }
    }

    // Get partner rating distribution
    public List<Object[]> getPartnerRatingDistribution() {
        try {
            return deliveryPartnerRepo.getPartnerRatingDistribution();
        } catch (Exception e) {
            logger.error("Failed to get partner rating distribution: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partner rating distribution", e);
        }
    }

    // Get partners by service quality
    public List<DeliveryPartner> getPartnersByServiceQuality(Integer minDeliveries, Double minSuccessRate, Double minRating) {
        try {
            return deliveryPartnerRepo.findPartnersByServiceQuality(minDeliveries, minSuccessRate, minRating);
        } catch (Exception e) {
            logger.error("Failed to get partners by service quality: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get partners by service quality", e);
        }
    }
}
