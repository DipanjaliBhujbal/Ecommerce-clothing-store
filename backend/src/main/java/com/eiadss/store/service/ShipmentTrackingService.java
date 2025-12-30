package com.eiadss.store.service;

import com.eiadss.store.entity.Order;
import com.eiadss.store.dao.OrderRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.ArrayList;

@Service
@Transactional
public class ShipmentTrackingService {

    @Autowired
    private OrderRepo orderRepo;

    // Shipment Tracking Methods

    /**
     * Create shipment tracking for an order
     */
    public Order createShipmentTracking(Long orderId, String trackingNumber, String courierName, 
                                         String estimatedDelivery, String trackingUrl) {
        
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        // Validate order status
        if (order.getStatus() != Order.OrderStatus.CONFIRMED) {
            throw new IllegalStateException("Order must be confirmed before shipping");
        }
        
        // Set shipment tracking details
        order.setTrackingNumber(trackingNumber);
        order.setCourierName(courierName);
        order.setEstimatedDelivery(parseEstimatedDelivery(estimatedDelivery));
        order.setTrackingUrl(trackingUrl);
        order.setShippedAt(LocalDateTime.now());
        order.setStatus(Order.OrderStatus.SHIPPED);
        
        orderRepo.save(order);
        
        // Send shipping notification
        sendShippingNotification(order);
        
        return order;
    }

    /**
     * Update shipment tracking status
     */
    public Order updateShipmentStatus(Long orderId, String status, String location, 
                                      String description, LocalDateTime timestamp) {
        
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        // Update tracking information
        order.setTrackingStatus(status);
        order.setTrackingLocation(location);
        order.setTrackingDescription(description);
        order.setTrackingUpdatedAt(timestamp != null ? timestamp : LocalDateTime.now());
        
        // Check if order is delivered
        if ("DELIVERED".equalsIgnoreCase(status)) {
            order.setStatus(Order.OrderStatus.DELIVERED);
            order.setActualDelivery(timestamp != null ? timestamp : LocalDateTime.now());
            order.setTrackingUpdatedAt(timestamp != null ? timestamp : LocalDateTime.now());
            
            // Send delivery notification
            sendDeliveryNotification(order);
        }
        
        orderRepo.save(order);
        
        return order;
    }

    /**
     * Get shipment tracking details
     */
    public Map<String, Object> getShipmentTracking(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            Map<String, Object> tracking = new HashMap<>();
            tracking.put("found", false);
            tracking.put("error", "Order not found");
            return tracking;
        }
        
        Map<String, Object> tracking = new HashMap<>();
        tracking.put("found", true);
        tracking.put("orderId", order.getId());
        tracking.put("orderNumber", order.getOrderNumber());
        tracking.put("status", order.getStatus().toString());
        tracking.put("trackingNumber", order.getTrackingNumber());
        tracking.put("courierName", order.getCourierName());
        tracking.put("trackingUrl", order.getTrackingUrl());
        tracking.put("trackingStatus", order.getTrackingStatus());
        tracking.put("trackingLocation", order.getTrackingLocation());
        tracking.put("trackingDescription", order.getTrackingDescription());
        tracking.put("shippedAt", order.getShippedAt());
        tracking.put("estimatedDelivery", order.getEstimatedDelivery());
        tracking.put("actualDelivery", order.getActualDelivery());
        tracking.put("trackingUpdatedAt", order.getTrackingUpdatedAt());
        
        // Calculate delivery status
        if (order.getEstimatedDelivery() != null) {
            if (order.getActualDelivery() != null) {
                LocalDateTime deliveryDate = order.getActualDelivery();
                LocalDateTime estimatedDate = order.getEstimatedDelivery();
                if (deliveryDate.isBefore(estimatedDate)) {
                    tracking.put("deliveryStatus", "EARLY");
                } else if (deliveryDate.isAfter(estimatedDate)) {
                    tracking.put("deliveryStatus", "LATE");
                    tracking.put("daysLate", java.time.Duration.between(estimatedDate, deliveryDate).toDays());
                } else {
                    tracking.put("deliveryStatus", "ON_TIME");
                }
            } else {
                LocalDateTime now = LocalDateTime.now();
                LocalDateTime estimatedDate = order.getEstimatedDelivery();
                if (now.isAfter(estimatedDate)) {
                    tracking.put("deliveryStatus", "OVERDUE");
                    tracking.put("daysOverdue", java.time.Duration.between(estimatedDate, now).toDays());
                } else {
                    tracking.put("deliveryStatus", "IN_TRANSIT");
                    tracking.put("daysRemaining", java.time.Duration.between(now, estimatedDate).toDays());
                }
            }
        }
        
        // Get tracking history (would integrate with courier API)
        List<Map<String, Object>> trackingHistory = getTrackingHistory(order);
        tracking.put("trackingHistory", trackingHistory);
        
        return tracking;
    }

    /**
     * Get tracking history from courier API
     */
    private List<Map<String, Object>> getTrackingHistory(Order order) {
        List<Map<String, Object>> history = new ArrayList<>();
        
        if (order.getShippedAt() != null) {
            Map<String, Object> event = new HashMap<>();
            event.put("timestamp", order.getShippedAt());
            event.put("status", "SHIPPED");
            event.put("location", "Warehouse");
            event.put("description", "Package shipped from warehouse");
            history.add(event);
        }
        
        if (order.getTrackingStatus() != null) {
            Map<String, Object> event = new HashMap<>();
            event.put("timestamp", order.getTrackingUpdatedAt());
            event.put("status", order.getTrackingStatus());
            event.put("location", order.getTrackingLocation());
            event.put("description", order.getTrackingDescription());
            history.add(event);
        }
        
        if (order.getActualDelivery() != null) {
            Map<String, Object> event = new HashMap<>();
            event.put("timestamp", order.getActualDelivery());
            event.put("status", "DELIVERED");
            event.put("location", "Customer Address");
            event.put("description", "Package delivered successfully");
            history.add(event);
        }
        
        return history;
    }

    /**
     * Track multiple orders
     */
    public Map<String, Object> trackMultipleOrders(List<Long> orderIds) {
        Map<String, Object> result = new HashMap<>();
        List<Map<String, Object>> trackingResults = new ArrayList<>();
        
        for (Long orderId : orderIds) {
            try {
                Map<String, Object> tracking = getShipmentTracking(orderId);
                trackingResults.add(tracking);
            } catch (Exception e) {
                Map<String, Object> errorResult = new HashMap<>();
                errorResult.put("orderId", orderId);
                errorResult.put("found", false);
                errorResult.put("error", e.getMessage());
                trackingResults.add(errorResult);
            }
        }
        
        result.put("trackingResults", trackingResults);
        result.put("totalOrders", orderIds.size());
        result.put("successfulTracking", (int) trackingResults.stream().filter(t -> (Boolean) t.get("found")).count());
        
        return result;
    }

    /**
     * Auto-update tracking information
     */
    @Scheduled(cron = "0 */4 * * * ?") // Run every 4 hours
    public void autoUpdateTracking() {
        // Find orders that are shipped but not delivered
        List<Order> shippedOrders = orderRepo.findByStatus(Order.OrderStatus.SHIPPED);
        
        for (Order order : shippedOrders) {
            try {
                if (order.getTrackingNumber() != null) {
                    // Update tracking from courier API
                    updateTrackingFromCourier(order);
                }
            } catch (Exception e) {
                System.err.println("Failed to update tracking for order " + order.getOrderNumber() + ": " + e.getMessage());
            }
        }
    }

    /**
     * Update tracking information from courier API
     */
    private void updateTrackingFromCourier(Order order) {
        // This would integrate with actual courier APIs
        // For now, simulate tracking updates
        
        String courierName = order.getCourierName();
        String trackingNumber = order.getTrackingNumber();
        
        // Simulate different courier integrations
        switch (courierName.toLowerCase()) {
            case "fedex":
                updateFedExTracking(order, trackingNumber);
                break;
            case "ups":
                updateUPSTracking(order, trackingNumber);
                break;
            case "dhl":
                updateDHLTracking(order, trackingNumber);
                break;
            case "bluedart":
                updateBlueDartTracking(order, trackingNumber);
                break;
            case "delhivery":
                updateDelhiveryTracking(order, trackingNumber);
                break;
            default:
                // Generic tracking update
                updateGenericTracking(order, trackingNumber);
                break;
        }
    }

    // Courier-specific tracking methods (placeholders)

    private void updateFedExTracking(Order order, String trackingNumber) {
        // FedEx API integration placeholder
        // In production, this would call FedEx API
        
        // Simulate tracking update
        if (order.getShippedAt() != null && order.getShippedAt().isBefore(LocalDateTime.now().minusDays(2))) {
            // Simulate in-transit status
            if (order.getTrackingStatus() == null || order.getTrackingStatus().equals("SHIPPED")) {
                updateShipmentStatus(order.getId(), "IN_TRANSIT", "Distribution Center", 
                                   "Package in transit to destination", LocalDateTime.now());
            }
        }
    }

    private void updateUPSTracking(Order order, String trackingNumber) {
        // UPS API integration placeholder
        // In production, this would call UPS API
        
        // Simulate tracking update
        if (order.getShippedAt() != null && order.getShippedAt().isBefore(LocalDateTime.now().minusDays(1))) {
            // Simulate out for delivery
            if (order.getTrackingStatus() != null && order.getTrackingStatus().equals("IN_TRANSIT")) {
                updateShipmentStatus(order.getId(), "OUT_FOR_DELIVERY", "Local Facility", 
                                   "Package out for delivery", LocalDateTime.now());
            }
        }
    }

    private void updateDHLTracking(Order order, String trackingNumber) {
        // DHL API integration placeholder
        // In production, this would call DHL API
        
        // Simulate tracking update
        if (order.getShippedAt() != null && order.getShippedAt().isBefore(LocalDateTime.now().minusDays(3))) {
            // Simulate delivered status
            if (order.getTrackingStatus() != null && order.getTrackingStatus().equals("OUT_FOR_DELIVERY")) {
                updateShipmentStatus(order.getId(), "DELIVERED", "Customer Address", 
                                   "Package delivered successfully", LocalDateTime.now());
            }
        }
    }

    private void updateBlueDartTracking(Order order, String trackingNumber) {
        // Blue Dart API integration placeholder
        // In production, this would call Blue Dart API
        
        // Similar logic as other couriers
        updateGenericTracking(order, trackingNumber);
    }

    private void updateDelhiveryTracking(Order order, String trackingNumber) {
        // Delhivery API integration placeholder
        // In production, this would call Delhivery API
        
        // Similar logic as other couriers
        updateGenericTracking(order, trackingNumber);
    }

    private void updateGenericTracking(Order order, String trackingNumber) {
        // Generic tracking update for unknown couriers
        
        // Simulate basic tracking progression
        LocalDateTime shippedAt = order.getShippedAt();
        if (shippedAt != null) {
            long daysSinceShipped = java.time.Duration.between(shippedAt, LocalDateTime.now()).toDays();
            
            if (daysSinceShipped >= 1 && (order.getTrackingStatus() == null || order.getTrackingStatus().equals("SHIPPED"))) {
                updateShipmentStatus(order.getId(), "IN_TRANSIT", "Transit Hub", 
                                   "Package in transit", LocalDateTime.now());
            } else if (daysSinceShipped >= 3 && order.getTrackingStatus().equals("IN_TRANSIT")) {
                updateShipmentStatus(order.getId(), "OUT_FOR_DELIVERY", "Local Facility", 
                                   "Package out for delivery", LocalDateTime.now());
            } else if (daysSinceShipped >= 4 && order.getTrackingStatus().equals("OUT_FOR_DELIVERY")) {
                updateShipmentStatus(order.getId(), "DELIVERED", "Customer Address", 
                                   "Package delivered successfully", LocalDateTime.now());
            }
        }
    }

    // Shipment Analytics

    public Map<String, Object> getShipmentStatistics(
            LocalDateTime startDate, 
            LocalDateTime endDate) {
        
        Map<String, Object> stats = new HashMap<>();
        
        // Basic shipment stats
        stats.put("totalShippedOrders", orderRepo.countOrdersBetween(startDate, endDate));
        stats.put("shippedOrders", orderRepo.countByStatus(Order.OrderStatus.SHIPPED));
        stats.put("deliveredOrders", orderRepo.countByStatus(Order.OrderStatus.DELIVERED));
        
        // Delivery performance
        List<Object[]> deliveryStats = getDeliveryPerformanceStats(startDate, endDate);
        stats.put("deliveryPerformance", deliveryStats);
        
        // Courier performance
        List<Object[]> courierStats = getCourierPerformanceStats(startDate, endDate);
        stats.put("courierPerformance", courierStats);
        
        // Average delivery time
        Double avgDeliveryTime = calculateAverageDeliveryTime(startDate, endDate);
        stats.put("averageDeliveryTime", avgDeliveryTime);
        
        // On-time delivery rate
        Double onTimeRate = calculateOnTimeDeliveryRate(startDate, endDate);
        stats.put("onTimeDeliveryRate", onTimeRate);
        
        // Tracking accuracy
        Double trackingAccuracy = calculateTrackingAccuracy(startDate, endDate);
        stats.put("trackingAccuracy", trackingAccuracy);
        
        return stats;
    }

    // Helper Methods

    private LocalDateTime parseEstimatedDelivery(String estimatedDelivery) {
        try {
            // Parse different date formats
            if (estimatedDelivery.matches("\\d{4}-\\d{2}-\\d{2}")) {
                return LocalDateTime.parse(estimatedDelivery + "T00:00:00");
            } else if (estimatedDelivery.matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}")) {
                return LocalDateTime.parse(estimatedDelivery);
            } else if (estimatedDelivery.matches("\\d{2}-\\d{2}-\\d{4}")) {
                return LocalDateTime.parse(estimatedDelivery.substring(6) + "-" + estimatedDelivery.substring(3, 5) + "-" + estimatedDelivery.substring(0, 2) + "T00:00:00");
            }
        } catch (Exception e) {
            System.err.println("Failed to parse estimated delivery date: " + estimatedDelivery);
        }
        
        // Default to 7 days from now if parsing fails
        return LocalDateTime.now().plusDays(7);
    }

    private void sendShippingNotification(Order order) {
        // This would integrate with email/SMS notification service
        // For now, just log the notification
        System.out.println("Shipping Notification:");
        System.out.println("Order: " + order.getOrderNumber());
        System.out.println("Customer: " + order.getUser().getEmail());
        System.out.println("Tracking Number: " + order.getTrackingNumber());
        System.out.println("Courier: " + order.getCourierName());
        System.out.println("Estimated Delivery: " + order.getEstimatedDelivery());
        System.out.println("Tracking URL: " + order.getTrackingUrl());
    }

    private void sendDeliveryNotification(Order order) {
        // This would integrate with email/SMS notification service
        // For now, just log the notification
        System.out.println("Delivery Notification:");
        System.out.println("Order: " + order.getOrderNumber());
        System.out.println("Customer: " + order.getUser().getEmail());
        System.out.println("Delivered At: " + order.getActualDelivery());
        System.out.println("Tracking Number: " + order.getTrackingNumber());
    }

    private List<Object[]> getDeliveryPerformanceStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query delivery performance data from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"ON_TIME", 75L});
        stats.add(new Object[]{"EARLY", 15L});
        stats.add(new Object[]{"LATE", 8L});
        stats.add(new Object[]{"OVERDUE", 2L});
        return stats;
    }

    private List<Object[]> getCourierPerformanceStats(LocalDateTime startDate, LocalDateTime endDate) {
        // This would query courier performance data from the database
        // For now, return placeholder data
        List<Object[]> stats = new ArrayList<>();
        stats.add(new Object[]{"FedEx", 85L, 4.2});
        stats.add(new Object[]{"UPS", 80L, 4.5});
        stats.add(new Object[]{"DHL", 75L, 4.0});
        stats.add(new Object[]{"Blue Dart", 70L, 3.8});
        stats.add(new Object[]{"Delhivery", 65L, 3.5});
        return stats;
    }

    private Double calculateAverageDeliveryTime(LocalDateTime startDate, LocalDateTime endDate) {
        // This would calculate actual average delivery time from database
        // For now, return placeholder value
        return 3.5; // 3.5 days average
    }

    private Double calculateOnTimeDeliveryRate(LocalDateTime startDate, LocalDateTime endDate) {
        // This would calculate on-time delivery rate from database
        // For now, return placeholder value
        return 0.75; // 75% on-time delivery
    }

    private Double calculateTrackingAccuracy(LocalDateTime startDate, LocalDateTime endDate) {
        // This would calculate tracking accuracy from database
        // For now, return placeholder value
        return 0.95; // 95% tracking accuracy
    }

    // Shipment Validation

    public Map<String, Object> validateShipmentRequest(Long orderId, String trackingNumber, String courierName) {
        Map<String, Object> validation = new HashMap<>();
        
        // Validate order exists
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) {
            validation.put("valid", false);
            validation.put("error", "Order not found");
            return validation;
        }
        
        // Validate order status
        if (order.getStatus() != Order.OrderStatus.CONFIRMED) {
            validation.put("valid", false);
            validation.put("error", "Order must be confirmed before shipping");
            validation.put("currentStatus", order.getStatus().toString());
            return validation;
        }
        
        // Validate tracking number
        if (trackingNumber == null || trackingNumber.trim().isEmpty()) {
            validation.put("valid", false);
            validation.put("error", "Tracking number is required");
            return validation;
        }
        
        // Validate tracking number format
        if (!isValidTrackingNumber(trackingNumber)) {
            validation.put("valid", false);
            validation.put("error", "Invalid tracking number format");
            return validation;
        }
        
        // Validate courier name
        if (courierName == null || courierName.trim().isEmpty()) {
            validation.put("valid", false);
            validation.put("error", "Courier name is required");
            return validation;
        }
        
        // Check if tracking number is already used
        if (orderRepo.findByTrackingNumber(trackingNumber).isPresent()) {
            validation.put("valid", false);
            validation.put("error", "Tracking number is already in use");
            return validation;
        }
        
        validation.put("valid", true);
        validation.put("message", "Shipment request is valid");
        validation.put("orderNumber", order.getOrderNumber());
        validation.put("customerEmail", order.getUser().getEmail());
        validation.put("shippingAddress", order.getShippingAddress());
        
        return validation;
    }

    private boolean isValidTrackingNumber(String trackingNumber) {
        // Basic validation for tracking number format
        // In production, this would be more sophisticated and courier-specific
        
        // Remove spaces and convert to uppercase
        String cleanNumber = trackingNumber.replaceAll("\\s+", "").toUpperCase();
        
        // Check minimum length
        if (cleanNumber.length() < 8) {
            return false;
        }
        
        // Check if it contains only alphanumeric characters
        if (!cleanNumber.matches("[A-Z0-9]+")) {
            return false;
        }
        
        // Additional format checks based on courier
        if (cleanNumber.matches("^1Z[A-Z0-9]{16}$")) {
            // UPS format
            return true;
        } else if (cleanNumber.matches("^\\d{12,20}$")) {
            // FedEx/DHL numeric format
            return true;
        } else if (cleanNumber.matches("^[A-Z]{2}\\d{14}$")) {
            // Some international formats
            return true;
        }
        
        // Generic validation - allow most formats
        return cleanNumber.length() >= 8 && cleanNumber.length() <= 25;
    }

    // Shipment Route Optimization

    public Map<String, Object> optimizeShipmentRoute(List<Long> orderIds) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            // Get orders to be shipped
            List<Order> orders = orderRepo.findAllById(orderIds);
            
            // Group orders by region/city for optimization
            Map<String, List<Order>> ordersByRegion = groupOrdersByRegion(orders);
            
            // Calculate optimal routes (simplified)
            List<Map<String, Object>> optimizedRoutes = calculateOptimalRoutes(ordersByRegion);
            
            result.put("optimizedRoutes", optimizedRoutes);
            result.put("totalOrders", orders.size());
            result.put("regions", ordersByRegion.size());
            result.put("estimatedSavings", calculateEstimatedSavings(optimizedRoutes));
            
        } catch (Exception e) {
            result.put("error", "Failed to optimize shipment routes: " + e.getMessage());
        }
        
        return result;
    }

    private Map<String, List<Order>> groupOrdersByRegion(List<Order> orders) {
        Map<String, List<Order>> ordersByRegion = new HashMap<>();
        
        for (Order order : orders) {
            String region = extractRegionFromAddress(order.getShippingAddress());
            ordersByRegion.computeIfAbsent(region, k -> new ArrayList<>()).add(order);
        }
        
        return ordersByRegion;
    }

    private String extractRegionFromAddress(String address) {
        // Simple region extraction - in production, this would use geocoding
        if (address == null) return "UNKNOWN";
        
        String addressLower = address.toLowerCase();
        
        if (addressLower.contains("delhi") || addressLower.contains("new delhi")) {
            return "DELHI_NCR";
        } else if (addressLower.contains("mumbai") || addressLower.contains("bombay")) {
            return "MUMBAI";
        } else if (addressLower.contains("bangalore") || addressLower.contains("bengaluru")) {
            return "BANGALORE";
        } else if (addressLower.contains("chennai") || addressLower.contains("madras")) {
            return "CHENNAI";
        } else if (addressLower.contains("kolkata") || addressLower.contains("calcutta")) {
            return "KOLKATA";
        } else if (addressLower.contains("hyderabad")) {
            return "HYDERABAD";
        } else if (addressLower.contains("pune")) {
            return "PUNE";
        } else if (addressLower.contains("ahmedabad")) {
            return "AHMEDABAD";
        } else {
            return "OTHER";
        }
    }

    private List<Map<String, Object>> calculateOptimalRoutes(Map<String, List<Order>> ordersByRegion) {
        List<Map<String, Object>> routes = new ArrayList<>();
        
        for (Map.Entry<String, List<Order>> entry : ordersByRegion.entrySet()) {
            Map<String, Object> route = new HashMap<>();
            route.put("region", entry.getKey());
            route.put("orderCount", entry.getValue().size());
            route.put("orders", entry.getValue().stream().map(Order::getOrderNumber).collect(java.util.stream.Collectors.toList()));
            route.put("estimatedDeliveryTime", calculateRegionalDeliveryTime(entry.getKey()));
            routes.add(route);
        }
        
        return routes;
    }

    private String calculateRegionalDeliveryTime(String region) {
        // Estimate delivery time by region
        switch (region) {
            case "DELHI_NCR":
                return "1-2 days";
            case "MUMBAI":
                return "2-3 days";
            case "BANGALORE":
                return "2-3 days";
            case "CHENNAI":
                return "3-4 days";
            case "KOLKATA":
                return "3-4 days";
            case "HYDERABAD":
                return "2-3 days";
            case "PUNE":
                return "2-3 days";
            case "AHMEDABAD":
                return "3-4 days";
            default:
                return "4-5 days";
        }
    }

    private Double calculateEstimatedSavings(List<Map<String, Object>> optimizedRoutes) {
        // Calculate estimated savings from route optimization
        // This would be based on actual shipping costs and distances
        return optimizedRoutes.size() * 50.0; // Placeholder: $50 savings per optimized route
    }

    // Shipment Delay Management

    public Map<String, Object> handleShipmentDelay(Long orderId, String delayReason, int delayDays) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            Order order = orderRepo.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
            
            if (order.getStatus() != Order.OrderStatus.SHIPPED) {
                result.put("error", "Order must be shipped to handle delay");
                return result;
            }
            
            // Update estimated delivery
            LocalDateTime newEstimatedDelivery = order.getEstimatedDelivery().plusDays(delayDays);
            order.setEstimatedDelivery(newEstimatedDelivery);
            order.setTrackingDescription("Delayed: " + delayReason);
            
            orderRepo.save(order);
            
            // Send delay notification
            sendDelayNotification(order, delayReason, delayDays);
            
            result.put("success", true);
            result.put("message", "Shipment delay handled successfully");
            result.put("newEstimatedDelivery", newEstimatedDelivery);
            result.put("delayDays", delayDays);
            result.put("delayReason", delayReason);
            
        } catch (Exception e) {
            result.put("error", "Failed to handle shipment delay: " + e.getMessage());
        }
        
        return result;
    }

    private void sendDelayNotification(Order order, String delayReason, int delayDays) {
        // This would integrate with email/SMS notification service
        // For now, just log the notification
        System.out.println("Shipment Delay Notification:");
        System.out.println("Order: " + order.getOrderNumber());
        System.out.println("Customer: " + order.getUser().getEmail());
        System.out.println("Delay Reason: " + delayReason);
        System.out.println("Delay Days: " + delayDays);
        System.out.println("New Estimated Delivery: " + order.getEstimatedDelivery());
    }
}
