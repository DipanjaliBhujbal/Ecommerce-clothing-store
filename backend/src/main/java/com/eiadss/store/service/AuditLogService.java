package com.eiadss.store.service;

import com.eiadss.store.entity.AuditLog;
import com.eiadss.store.dao.AuditLogRepo;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

@Service
@Transactional
public class AuditLogService {

    private static final Logger logger = LoggerFactory.getLogger(AuditLogService.class);

    @Autowired
    private AuditLogRepo auditLogRepo;

    @Autowired
    private ObjectMapper objectMapper;

    // Log audit event
    @Async
    public CompletableFuture<Void> logAuditEvent(AuditLog auditLog) {
        try {
            auditLogRepo.save(auditLog);
            logger.debug("Audit log saved: {}", auditLog);
        } catch (Exception e) {
            logger.error("Failed to save audit log: {}", e.getMessage(), e);
        }
        return CompletableFuture.completedFuture(null);
    }

    // Log successful operation
    @Async
    public CompletableFuture<Void> logSuccess(Long userId, String username, String action, 
                                           String entityType, Long entityId, String entityName,
                                           Object oldValue, Object newValue, 
                                           HttpServletRequest request, String module) {
        
        try {
            String oldValuesJson = oldValue != null ? objectMapper.writeValueAsString(oldValue) : null;
            String newValuesJson = newValue != null ? objectMapper.writeValueAsString(newValue) : null;
            
            AuditLog auditLog = AuditLog.builder()
                    .userId(userId)
                    .username(username)
                    .action(action)
                    .entityType(entityType)
                    .entityId(entityId)
                    .entityName(entityName)
                    .oldValues(oldValuesJson)
                    .newValues(newValuesJson)
                    .ipAddress(getClientIpAddress(request))
                    .userAgent(request != null ? request.getHeader("User-Agent") : null)
                    .requestId(request != null ? request.getHeader("X-Request-ID") : null)
                    .sessionId(request != null ? request.getSession().getId() : null)
                    .status("SUCCESS")
                    .module(module)
                    .severity("INFO")
                    .build();
            
            return logAuditEvent(auditLog);
        } catch (Exception e) {
            logger.error("Failed to log success audit event: {}", e.getMessage(), e);
            return CompletableFuture.completedFuture(null);
        }
    }

    // Log failed operation
    @Async
    public CompletableFuture<Void> logFailure(Long userId, String username, String action, 
                                          String entityType, Long entityId, String entityName,
                                          String errorMessage, HttpServletRequest request, String module) {
        
        try {
            AuditLog auditLog = AuditLog.builder()
                    .userId(userId)
                    .username(username)
                    .action(action)
                    .entityType(entityType)
                    .entityId(entityId)
                    .entityName(entityName)
                    .ipAddress(getClientIpAddress(request))
                    .userAgent(request != null ? request.getHeader("User-Agent") : null)
                    .requestId(request != null ? request.getHeader("X-Request-ID") : null)
                    .sessionId(request != null ? request.getSession().getId() : null)
                    .status("FAILED")
                    .errorMessage(errorMessage)
                    .module(module)
                    .severity("ERROR")
                    .build();
            
            return logAuditEvent(auditLog);
        } catch (Exception e) {
            logger.error("Failed to log failure audit event: {}", e.getMessage(), e);
            return CompletableFuture.completedFuture(null);
        }
    }

    // Log security event
    @Async
    public CompletableFuture<Void> logSecurityEvent(String action, String username, String details, 
                                                  HttpServletRequest request, String severity) {
        
        try {
            AuditLog auditLog = AuditLog.builder()
                    .username(username)
                    .action(action)
                    .entityType("SECURITY")
                    .entityId(0L)
                    .entityName("Security Event")
                    .newValues(details)
                    .ipAddress(getClientIpAddress(request))
                    .userAgent(request != null ? request.getHeader("User-Agent") : null)
                    .requestId(request != null ? request.getHeader("X-Request-ID") : null)
                    .sessionId(request != null ? request.getSession().getId() : null)
                    .status("SUCCESS")
                    .module("SECURITY")
                    .severity(severity)
                    .build();
            
            return logAuditEvent(auditLog);
        } catch (Exception e) {
            logger.error("Failed to log security audit event: {}", e.getMessage(), e);
            return CompletableFuture.completedFuture(null);
        }
    }

    // Log data access
    @Async
    public CompletableFuture<Void> logDataAccess(Long userId, String username, String action, 
                                              String entityType, Long entityId, String entityName,
                                              HttpServletRequest request) {
        
        try {
            AuditLog auditLog = AuditLog.builder()
                    .userId(userId)
                    .username(username)
                    .action(action)
                    .entityType(entityType)
                    .entityId(entityId)
                    .entityName(entityName)
                    .ipAddress(getClientIpAddress(request))
                    .userAgent(request != null ? request.getHeader("User-Agent") : null)
                    .requestId(request != null ? request.getHeader("X-Request-ID") : null)
                    .sessionId(request != null ? request.getSession().getId() : null)
                    .status("SUCCESS")
                    .module("DATA_ACCESS")
                    .severity("INFO")
                    .build();
            
            return logAuditEvent(auditLog);
        } catch (Exception e) {
            logger.error("Failed to log data access audit event: {}", e.getMessage(), e);
            return CompletableFuture.completedFuture(null);
        }
    }

    // Get audit logs with filters
    public Page<AuditLog> getAuditLogs(Long userId, String username, String action, String entityType,
                                       Long entityId, String status, String severity, String module,
                                       LocalDateTime startDate, LocalDateTime endDate,
                                       int page, int size, String sortBy, String sortDir) {
        
        try {
            // Create pageable request
            Pageable pageable = PageRequest.of(page, size);
            
            return auditLogRepo.findAuditLogsWithFilters(
                    userId, username, action, entityType, entityId, status, severity, module, startDate, endDate, pageable);
        } catch (Exception e) {
            logger.error("Failed to fetch audit logs: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch audit logs", e);
        }
    }

    // Get entity history
    public List<AuditLog> getEntityHistory(String entityType, Long entityId) {
        try {
            return auditLogRepo.getEntityHistory(entityType, entityId);
        } catch (Exception e) {
            logger.error("Failed to fetch entity history: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch entity history", e);
        }
    }

    // Get user activity
    public Page<AuditLog> getUserActivity(String username, LocalDateTime startDate, LocalDateTime endDate,
                                         int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return auditLogRepo.findByUsernameAndCreatedAtBetween(username, startDate, endDate, pageable);
        } catch (Exception e) {
            logger.error("Failed to fetch user activity: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch user activity", e);
        }
    }

    // Get security events
    public List<AuditLog> getSecurityEvents() {
        try {
            return auditLogRepo.getSecurityEvents();
        } catch (Exception e) {
            logger.error("Failed to fetch security events: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch security events", e);
        }
    }

    // Get failed operations
    public Page<AuditLog> getFailedOperations(LocalDateTime startDate, LocalDateTime endDate,
                                             int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return auditLogRepo.findByStatusAndCreatedAtBetween("FAILED", startDate, endDate, pageable);
        } catch (Exception e) {
            logger.error("Failed to fetch failed operations: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch failed operations", e);
        }
    }

    // Get analytics data
    public Map<String, Object> getAuditAnalytics(LocalDateTime startDate, LocalDateTime endDate) {
        try {
            Map<String, Object> analytics = new HashMap<>();
            
            // Action statistics
            List<Object[]> actionStats = auditLogRepo.getActionStats(startDate, endDate);
            analytics.put("actionStats", actionStats);
            
            // Entity type statistics
            List<Object[]> entityTypeStats = auditLogRepo.getEntityTypeStats(startDate, endDate);
            analytics.put("entityTypeStats", entityTypeStats);
            
            // Status statistics
            List<Object[]> statusStats = auditLogRepo.getStatusStats(startDate, endDate);
            analytics.put("statusStats", statusStats);
            
            // Severity statistics
            List<Object[]> severityStats = auditLogRepo.getSeverityStats(startDate, endDate);
            analytics.put("severityStats", severityStats);
            
            // Module statistics
            List<Object[]> moduleStats = auditLogRepo.getModuleStats(startDate, endDate);
            analytics.put("moduleStats", moduleStats);
            
            // User activity statistics
            List<Object[]> userActivityStats = auditLogRepo.getUserActivityStats(startDate, endDate);
            analytics.put("userActivityStats", userActivityStats);
            
            // Daily activity
            List<Object[]> dailyActivity = auditLogRepo.getDailyActivityStats(startDate, endDate);
            analytics.put("dailyActivity", dailyActivity);
            
            // Failed operations by type
            List<Object[]> failedOpsByType = auditLogRepo.getFailedOperationsByType(startDate, endDate);
            analytics.put("failedOperationsByType", failedOpsByType);
            
            // Security events count
            Long securityEventsCount = auditLogRepo.countBySeverityAndCreatedAtBetween("HIGH", startDate, endDate) +
                                     auditLogRepo.countBySeverityAndCreatedAtBetween("CRITICAL", startDate, endDate);
            analytics.put("securityEventsCount", securityEventsCount);
            
            return analytics;
        } catch (Exception e) {
            logger.error("Failed to fetch audit analytics: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch audit analytics", e);
        }
    }

    // Search audit logs
    public Page<AuditLog> searchAuditLogs(String keyword, int page, int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            return auditLogRepo.searchAuditLogs(keyword, pageable);
        } catch (Exception e) {
            logger.error("Failed to search audit logs: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to search audit logs", e);
        }
    }

    // Get recent audit logs
    public List<AuditLog> getRecentAuditLogs(int limit) {
        try {
            return auditLogRepo.findTopByOrderByCreatedAtDesc(PageRequest.of(0, limit));
        } catch (Exception e) {
            logger.error("Failed to fetch recent audit logs: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch recent audit logs", e);
        }
    }

    // Get system health metrics
    public Map<String, Object> getSystemHealthMetrics() {
        try {
            LocalDateTime since = LocalDateTime.now().minusHours(24);
            Object[] metrics = auditLogRepo.getSystemHealthMetrics(since);
            
            Map<String, Object> healthMetrics = new HashMap<>();
            healthMetrics.put("totalOperations", metrics[0]);
            healthMetrics.put("failedOperations", metrics[1]);
            healthMetrics.put("criticalEvents", metrics[2]);
            healthMetrics.put("activeUsers", metrics[3]);
            
            return healthMetrics;
        } catch (Exception e) {
            logger.error("Failed to fetch system health metrics: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch system health metrics", e);
        }
    }

    // Cleanup old audit logs
    @Scheduled(cron = "0 0 2 * * ?") // Run daily at 2 AM
    public void cleanupOldAuditLogs() {
        try {
            // Delete logs older than 1 year
            LocalDateTime cutoffDate = LocalDateTime.now().minusYears(1);
            Long deletedCount = auditLogRepo.deleteAuditLogsOlderThan(cutoffDate);
            
            logger.info("Cleaned up {} old audit logs older than {}", deletedCount, cutoffDate);
        } catch (Exception e) {
            logger.error("Failed to cleanup old audit logs: {}", e.getMessage(), e);
        }
    }

    // Archive audit logs (if needed for compliance)
    @Scheduled(cron = "0 0 3 * * SUN") // Run weekly on Sunday at 3 AM
    public void archiveAuditLogs() {
        try {
            // Archive logs older than 6 months but younger than 1 year
            LocalDateTime startDate = LocalDateTime.now().minusYears(1);
            LocalDateTime endDate = LocalDateTime.now().minusMonths(6);
            
            List<AuditLog> logsToArchive = auditLogRepo.findByCreatedAtBetween(startDate, endDate);
            
            // This would move logs to an archive table or file system
            // For now, just log the count
            logger.info("Found {} audit logs to archive between {} and {}", 
                       logsToArchive.size(), startDate, endDate);
            
        } catch (Exception e) {
            logger.error("Failed to archive audit logs: {}", e.getMessage(), e);
        }
    }

    // Helper method to get client IP address
    private String getClientIpAddress(HttpServletRequest request) {
        if (request == null) {
            return null;
        }
        
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty() && !"unknown".equalsIgnoreCase(xForwardedFor)) {
            return xForwardedFor.split(",")[0].trim();
        }
        
        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty() && !"unknown".equalsIgnoreCase(xRealIp)) {
            return xRealIp;
        }
        
        return request.getRemoteAddr();
    }

    // Log custom event
    @Async
    public CompletableFuture<Void> logCustomEvent(AuditLog auditLog) {
        return logAuditEvent(auditLog);
    }

    // Get audit statistics for dashboard
    public Map<String, Object> getAuditStatistics() {
        try {
            LocalDateTime now = LocalDateTime.now();
            LocalDateTime dayStart = now.toLocalDate().atStartOfDay();
            LocalDateTime weekStart = now.minusDays(7).toLocalDate().atStartOfDay();
            LocalDateTime monthStart = now.minusDays(30).toLocalDate().atStartOfDay();
            
            Map<String, Object> stats = new HashMap<>();
            
            // Today's stats
            Long todayLogs = auditLogRepo.countAuditLogsBetween(dayStart, now);
            Long todayFailed = auditLogRepo.countFailedOperationsBetween(dayStart, now);
            Long todayCritical = auditLogRepo.countHighSeverityEventsBetween(dayStart, now);
            
            stats.put("today", Map.of(
                "total", todayLogs,
                "failed", todayFailed,
                "critical", todayCritical
            ));
            
            // This week's stats
            Long weekLogs = auditLogRepo.countAuditLogsBetween(weekStart, now);
            Long weekFailed = auditLogRepo.countFailedOperationsBetween(weekStart, now);
            Long weekCritical = auditLogRepo.countHighSeverityEventsBetween(weekStart, now);
            
            stats.put("week", Map.of(
                "total", weekLogs,
                "failed", weekFailed,
                "critical", weekCritical
            ));
            
            // This month's stats
            Long monthLogs = auditLogRepo.countAuditLogsBetween(monthStart, now);
            Long monthFailed = auditLogRepo.countFailedOperationsBetween(monthStart, now);
            Long monthCritical = auditLogRepo.countHighSeverityEventsBetween(monthStart, now);
            
            stats.put("month", Map.of(
                "total", monthLogs,
                "failed", monthFailed,
                "critical", monthCritical
            ));
            
            // Recent security events
            List<AuditLog> recentSecurity = auditLogRepo.getSecurityEvents();
            stats.put("recentSecurityEvents", recentSecurity.subList(0, Math.min(10, recentSecurity.size())));
            
            return stats;
        } catch (Exception e) {
            logger.error("Failed to fetch audit statistics: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to fetch audit statistics", e);
        }
    }

    // Export audit logs
    public byte[] exportAuditLogs(LocalDateTime startDate, LocalDateTime endDate, String format) {
        try {
            List<AuditLog> logs = auditLogRepo.findByCreatedAtBetween(startDate, endDate);
            
            StringBuilder csv = new StringBuilder();
            csv.append("ID,Username,Action,Entity Type,Entity ID,Status,Severity,Module,Created At,IP Address\n");
            
            for (AuditLog log : logs) {
                csv.append(String.format("%d,%s,%s,%s,%d,%s,%s,%s,%s,%s\n",
                    log.getId(),
                    log.getUsername() != null ? log.getUsername() : "",
                    log.getAction(),
                    log.getEntityType(),
                    log.getEntityId(),
                    log.getStatus(),
                    log.getSeverity(),
                    log.getModule(),
                    log.getCreatedAt(),
                    log.getIpAddress()
                ));
            }
            
            return csv.toString().getBytes();
        } catch (Exception e) {
            logger.error("Failed to export audit logs: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to export audit logs", e);
        }
    }
}
