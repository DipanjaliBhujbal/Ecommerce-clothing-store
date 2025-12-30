package com.eiadss.store.service;

import com.eiadss.store.entity.ProductApproval;
import com.eiadss.store.dao.ProductApprovalRepo;
import com.eiadss.store.dao.ProductRepo;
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
public class ProductApprovalService {

    private static final Logger logger = LoggerFactory.getLogger(ProductApprovalService.class);

    @Autowired
    private ProductApprovalRepo productApprovalRepo;

    @Autowired
    private ProductRepo productRepo;

    // Create new approval request
    public ProductApproval createApprovalRequest(Long productId, Long userId, String reason) {
        try {
            // Check if product exists
            if (!productRepo.existsById(productId)) {
                throw new RuntimeException("Product not found with ID: " + productId);
            }

            // Check if there's already a pending approval for this product
            Optional<ProductApproval> existingPending = productApprovalRepo.findByProductIdAndStatus(productId, ProductApproval.Status.PENDING);
            if (existingPending.isPresent()) {
                throw new RuntimeException("Product already has a pending approval request");
            }

            ProductApproval approval = new ProductApproval(productId, userId, reason);
            approval.setRequestedAt(LocalDateTime.now());
            
            ProductApproval savedApproval = productApprovalRepo.save(approval);
            logger.info("Created approval request for product {} by user {}", productId, userId);
            
            return savedApproval;
        } catch (Exception e) {
            logger.error("Failed to create approval request: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to create approval request", e);
        }
    }

    // Get approval by ID
    public ProductApproval getApprovalById(Long id) {
        try {
            return productApprovalRepo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Approval not found with ID: " + id));
        } catch (Exception e) {
            logger.error("Failed to get approval by ID {}: {}", id, e.getMessage(), e);
            throw new RuntimeException("Failed to get approval", e);
        }
    }

    // Get approvals by status
    public Page<ProductApproval> getApprovalsByStatus(String status, int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return productApprovalRepo.findByStatusOrderByRequestedAtDesc(status, pageable);
        } catch (Exception e) {
            logger.error("Failed to get approvals by status {}: {}", status, e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals by status", e);
        }
    }

    // Get pending approvals
    public Page<ProductApproval> getPendingApprovals(int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return productApprovalRepo.findByStatusOrderByRequestedAtDesc(ProductApproval.Status.PENDING, pageable);
        } catch (Exception e) {
            logger.error("Failed to get pending approvals: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get pending approvals", e);
        }
    }

    // Get approvals by user
    public Page<ProductApproval> getApprovalsByUser(Long userId, int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return productApprovalRepo.findByUserId(userId, pageable);
        } catch (Exception e) {
            logger.error("Failed to get approvals by user {}: {}", userId, e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals by user", e);
        }
    }

    // Get approvals by admin
    public Page<ProductApproval> getApprovalsByAdmin(Long adminId, int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return productApprovalRepo.findByAdminId(adminId, pageable);
        } catch (Exception e) {
            logger.error("Failed to get approvals by admin {}: {}", adminId, e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals by admin", e);
        }
    }

    // Approve product
    public ProductApproval approveProduct(Long approvalId, Long adminId, String adminNotes) {
        try {
            ProductApproval approval = getApprovalById(approvalId);
            
            if (!approval.canBeApproved()) {
                throw new RuntimeException("Approval cannot be approved in current status: " + approval.getStatus());
            }

            approval.approve(adminId, adminNotes);
            
            // Update product status to active
            // This would require integration with your Product entity
            // productRepo.updateStatus(approval.getProductId(), "ACTIVE");
            
            ProductApproval savedApproval = productApprovalRepo.save(approval);
            logger.info("Approved product {} by admin {} with notes: {}", approval.getProductId(), adminId, adminNotes);
            
            return savedApproval;
        } catch (Exception e) {
            logger.error("Failed to approve product {}: {}", approvalId, e.getMessage(), e);
            throw new RuntimeException("Failed to approve product", e);
        }
    }

    // Reject product
    public ProductApproval rejectProduct(Long approvalId, Long adminId, String reason) {
        try {
            ProductApproval approval = getApprovalById(approvalId);
            
            if (!approval.canBeRejected()) {
                throw new RuntimeException("Approval cannot be rejected in current status: " + approval.getStatus());
            }

            approval.reject(adminId, reason);
            
            // Update product status to rejected
            // This would require integration with your Product entity
            // productRepo.updateStatus(approval.getProductId(), "REJECTED");
            
            ProductApproval savedApproval = productApprovalRepo.save(approval);
            logger.info("Rejected product {} by admin {} with reason: {}", approval.getProductId(), adminId, reason);
            
            return savedApproval;
        } catch (Exception e) {
            logger.error("Failed to reject product {}: {}", approvalId, e.getMessage(), e);
            throw new RuntimeException("Failed to reject product", e);
        }
    }

    // Get approval statistics
    public Map<String, Object> getApprovalStatistics(LocalDateTime startDate, LocalDateTime endDate) {
        try {
            Map<String, Object> stats = new java.util.HashMap<>();
            
            // Status breakdown
            List<Object[]> statusStats = productApprovalRepo.getApprovalStats(startDate, endDate);
            Map<String, Long> statusBreakdown = statusStats.stream()
                    .collect(Collectors.toMap(
                            arr -> (String) arr[0],
                            arr -> (Long) arr[1]
                    ));
            stats.put("statusBreakdown", statusBreakdown);
            
            // Reason statistics
            List<Object[]> reasonStats = productApprovalRepo.getReasonStats(startDate, endDate);
            Map<String, Long> reasonBreakdown = reasonStats.stream()
                    .collect(Collectors.toMap(
                            arr -> (String) arr[0],
                            arr -> (Long) arr[1]
                    ));
            stats.put("reasonBreakdown", reasonBreakdown);
            
            // Daily statistics
            List<Object[]> dailyStats = productApprovalRepo.getDailyApprovalStats(startDate, endDate);
            stats.put("dailyStats", dailyStats);
            
            // Admin activity
            List<Object[]> adminStats = productApprovalRepo.getAdminActivityStats(startDate, endDate);
            stats.put("adminActivity", adminStats);
            
            // User activity
            List<Object[]> userStats = productApprovalRepo.getUserApprovalStats(startDate, endDate);
            stats.put("userActivity", userStats);
            
            // Performance metrics
            Double avgApprovalTime = productApprovalRepo.getAverageApprovalTime();
            Double avgRejectionTime = productApprovalRepo.getAverageRejectionTime();
            stats.put("averageApprovalTime", avgApprovalTime);
            stats.put("averageRejectionTime", avgRejectionTime);
            
            // Count metrics
            Long pendingCount = productApprovalRepo.countByStatus(ProductApproval.Status.PENDING);
            Long approvedCount = productApprovalRepo.countByStatus(ProductApproval.Status.APPROVED);
            Long rejectedCount = productApprovalRepo.countByStatus(ProductApproval.Status.REJECTED);
            
            stats.put("pendingCount", pendingCount);
            stats.put("approvedCount", approvedCount);
            stats.put("rejectedCount", rejectedCount);
            stats.put("totalCount", pendingCount + approvedCount + rejectedCount);
            
            return stats;
        } catch (Exception e) {
            logger.error("Failed to get approval statistics: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approval statistics", e);
        }
    }

    // Get overdue approvals
    public List<ProductApproval> getOverdueApprovals(int daysThreshold) {
        try {
            LocalDateTime cutoffDate = LocalDateTime.now().minusDays(daysThreshold);
            return productApprovalRepo.findOverdueApprovals(cutoffDate);
        } catch (Exception e) {
            logger.error("Failed to get overdue approvals: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get overdue approvals", e);
        }
    }

    // Get approvals needing attention
    public List<ProductApproval> getApprovalsNeedingAttention(int hoursThreshold) {
        try {
            LocalDateTime threshold = LocalDateTime.now().minusHours(hoursThreshold);
            return productApprovalRepo.findApprovalsNeedingAttention(threshold);
        } catch (Exception e) {
            logger.error("Failed to get approvals needing attention: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals needing attention", e);
        }
    }

    // Search approvals
    public Page<ProductApproval> searchApprovals(String keyword, int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return productApprovalRepo.searchProductApprovals(keyword, pageable);
        } catch (Exception e) {
            logger.error("Failed to search approvals with keyword '{}': {}", keyword, e.getMessage(), e);
            throw new RuntimeException("Failed to search approvals", e);
        }
    }

    // Get approvals with filters
    public Page<ProductApproval> getApprovalsWithFilters(Long productId, Long userId, Long adminId, 
                                                        String status, String reason, 
                                                        LocalDateTime startDate, LocalDateTime endDate,
                                                        int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return productApprovalRepo.findProductApprovalsWithFilters(
                    productId, userId, adminId, status, reason, startDate, endDate, pageable);
        } catch (Exception e) {
            logger.error("Failed to get approvals with filters: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals with filters", e);
        }
    }

    // Get recent approvals
    public List<ProductApproval> getRecentApprovals(int limit) {
        try {
            return productApprovalRepo.findTop10ByOrderByCreatedAtDesc().stream()
                    .limit(limit)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            logger.error("Failed to get recent approvals: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get recent approvals", e);
        }
    }

    // Get admin performance stats
    public List<Object[]> getAdminPerformanceStats() {
        try {
            return productApprovalRepo.getAdminPerformanceStats();
        } catch (Exception e) {
            logger.error("Failed to get admin performance stats: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get admin performance stats", e);
        }
    }

    // Get approval trends
    public List<Object[]> getApprovalTrends(LocalDateTime since) {
        try {
            return productApprovalRepo.getApprovalTrends(since);
        } catch (Exception e) {
            logger.error("Failed to get approval trends: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approval trends", e);
        }
    }

    // Get quick approvals (processed within X hours)
    public List<ProductApproval> getQuickApprovals(int hours) {
        try {
            return productApprovalRepo.findQuickApprovals(hours);
        } catch (Exception e) {
            logger.error("Failed to get quick approvals: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get quick approvals", e);
        }
    }

    // Get slow approvals (took more than X hours to process)
    public List<ProductApproval> getSlowApprovals(int hours) {
        try {
            return productApprovalRepo.findSlowApprovals(hours);
        } catch (Exception e) {
            logger.error("Failed to get slow approvals: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get slow approvals", e);
        }
    }

    // Get approvals by processing time range
    public List<ProductApproval> getApprovalsByProcessingTime(int minHours, int maxHours) {
        try {
            return productApprovalRepo.findApprovalsByProcessingTime(minHours, maxHours);
        } catch (Exception e) {
            logger.error("Failed to get approvals by processing time: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals by processing time", e);
        }
    }

    // Get approvals without admin notes
    public List<ProductApproval> getApprovalsWithoutAdminNotes() {
        try {
            return productApprovalRepo.findApprovalsWithoutAdminNotes();
        } catch (Exception e) {
            logger.error("Failed to get approvals without admin notes: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals without admin notes", e);
        }
    }

    // Get approvals by multiple criteria
    public List<ProductApproval> getApprovalsByMultipleCriteria(String status, String reason, Long adminId,
                                                              LocalDateTime startDate, LocalDateTime endDate,
                                                              Boolean hasAdminNotes) {
        try {
            return productApprovalRepo.findApprovalsByMultipleCriteria(
                    status, reason, adminId, startDate, endDate, hasAdminNotes);
        } catch (Exception e) {
            logger.error("Failed to get approvals by multiple criteria: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approvals by multiple criteria", e);
        }
    }

    // Bulk approve products
    public List<ProductApproval> bulkApproveProducts(List<Long> approvalIds, Long adminId, String adminNotes) {
        try {
            List<ProductApproval> approvedProducts = new java.util.ArrayList<>();
            
            for (Long approvalId : approvalIds) {
                try {
                    ProductApproval approval = approveProduct(approvalId, adminId, adminNotes);
                    approvedProducts.add(approval);
                } catch (Exception e) {
                    logger.warn("Failed to approve product {}: {}", approvalId, e.getMessage());
                }
            }
            
            logger.info("Bulk approved {} products by admin {}", approvedProducts.size(), adminId);
            return approvedProducts;
        } catch (Exception e) {
            logger.error("Failed to bulk approve products: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to bulk approve products", e);
        }
    }

    // Bulk reject products
    public List<ProductApproval> bulkRejectProducts(List<Long> approvalIds, Long adminId, String reason) {
        try {
            List<ProductApproval> rejectedProducts = new java.util.ArrayList<>();
            
            for (Long approvalId : approvalIds) {
                try {
                    ProductApproval approval = rejectProduct(approvalId, adminId, reason);
                    rejectedProducts.add(approval);
                } catch (Exception e) {
                    logger.warn("Failed to reject product {}: {}", approvalId, e.getMessage());
                }
            }
            
            logger.info("Bulk rejected {} products by admin {}", rejectedProducts.size(), adminId);
            return rejectedProducts;
        } catch (Exception e) {
            logger.error("Failed to bulk reject products: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to bulk reject products", e);
        }
    }

    // Get approval summary for dashboard
    public Map<String, Object> getApprovalSummary() {
        try {
            Map<String, Object> summary = new java.util.HashMap<>();
            
            LocalDateTime now = LocalDateTime.now();
            LocalDateTime dayStart = now.toLocalDate().atStartOfDay();
            LocalDateTime weekStart = now.minusDays(7).toLocalDate().atStartOfDay();
            LocalDateTime monthStart = now.minusDays(30).toLocalDate().atStartOfDay();
            
            // Today's stats
            Long todayPending = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.PENDING, dayStart, now);
            Long todayApproved = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.APPROVED, dayStart, now);
            Long todayRejected = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.REJECTED, dayStart, now);
            
            summary.put("today", Map.of(
                "pending", todayPending,
                "approved", todayApproved,
                "rejected", todayRejected
            ));
            
            // This week's stats
            Long weekPending = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.PENDING, weekStart, now);
            Long weekApproved = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.APPROVED, weekStart, now);
            Long weekRejected = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.REJECTED, weekStart, now);
            
            summary.put("week", Map.of(
                "pending", weekPending,
                "approved", weekApproved,
                "rejected", weekRejected
            ));
            
            // This month's stats
            Long monthPending = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.PENDING, monthStart, now);
            Long monthApproved = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.APPROVED, monthStart, now);
            Long monthRejected = productApprovalRepo.countByStatusAndCreatedAtBetween(ProductApproval.Status.REJECTED, monthStart, now);
            
            summary.put("month", Map.of(
                "pending", monthPending,
                "approved", monthApproved,
                "rejected", monthRejected
            ));
            
            // Total stats
            Long totalPending = productApprovalRepo.countByStatus(ProductApproval.Status.PENDING);
            Long totalApproved = productApprovalRepo.countByStatus(ProductApproval.Status.APPROVED);
            Long totalRejected = productApprovalRepo.countByStatus(ProductApproval.Status.REJECTED);
            
            summary.put("total", Map.of(
                "pending", totalPending,
                "approved", totalApproved,
                "rejected", totalRejected,
                "total", totalPending + totalApproved + totalRejected
            ));
            
            // Recent approvals
            List<ProductApproval> recentApprovals = getRecentApprovals(5);
            summary.put("recentApprovals", recentApprovals);
            
            return summary;
        } catch (Exception e) {
            logger.error("Failed to get approval summary: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to get approval summary", e);
        }
    }
}
