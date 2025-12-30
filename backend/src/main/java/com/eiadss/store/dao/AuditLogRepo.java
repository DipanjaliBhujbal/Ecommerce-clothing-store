package com.eiadss.store.dao;

import com.eiadss.store.entity.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AuditLogRepo extends JpaRepository<AuditLog, Long> {

    // Find by user
    List<AuditLog> findByUserId(Long userId);
    Page<AuditLog> findByUserId(Long userId, Pageable pageable);

    // Find by username
    List<AuditLog> findByUsername(String username);
    Page<AuditLog> findByUsername(String username, Pageable pageable);

    // Find by action
    List<AuditLog> findByAction(String action);
    Page<AuditLog> findByAction(String action, Pageable pageable);

    // Find by entity type
    List<AuditLog> findByEntityType(String entityType);
    Page<AuditLog> findByEntityType(String entityType, Pageable pageable);

    // Find by entity
    List<AuditLog> findByEntityTypeAndEntityId(String entityType, Long entityId);
    Page<AuditLog> findByEntityTypeAndEntityId(String entityType, Long entityId, Pageable pageable);

    // Find by date range
    List<AuditLog> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<AuditLog> findByCreatedAtBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);

    // Find by status
    List<AuditLog> findByStatus(String status);
    Page<AuditLog> findByStatus(String status, Pageable pageable);

    // Find by severity
    List<AuditLog> findBySeverity(String severity);
    Page<AuditLog> findBySeverity(String severity, Pageable pageable);

    // Find by module
    List<AuditLog> findByModule(String module);
    Page<AuditLog> findByModule(String module, Pageable pageable);

    // Complex filtering
    @Query("SELECT a FROM AuditLog a WHERE " +
           "(:userId IS NULL OR a.userId = :userId) AND " +
           "(:username IS NULL OR a.username = :username) AND " +
           "(:action IS NULL OR a.action = :action) AND " +
           "(:entityType IS NULL OR a.entityType = :entityType) AND " +
           "(:entityId IS NULL OR a.entityId = :entityId) AND " +
           "(:status IS NULL OR a.status = :status) AND " +
           "(:severity IS NULL OR a.severity = :severity) AND " +
           "(:module IS NULL OR a.module = :module) AND " +
           "(:startDate IS NULL OR a.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR a.createdAt <= :endDate)")
    Page<AuditLog> findAuditLogsWithFilters(
            @Param("userId") Long userId,
            @Param("username") String username,
            @Param("action") String action,
            @Param("entityType") String entityType,
            @Param("entityId") Long entityId,
            @Param("status") String status,
            @Param("severity") String severity,
            @Param("module") String module,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            Pageable pageable
    );

    // Recent audit logs
    List<AuditLog> findTop50ByOrderByCreatedAtDesc();

    // Failed operations
    List<AuditLog> findByStatusOrderByCreatedAtDesc(String status);

    // Error logs
    List<AuditLog> findBySeverityOrderByCreatedAtDesc(String severity);

    // Search functionality
    @Query("SELECT a FROM AuditLog a WHERE " +
           "a.action LIKE %:keyword% OR " +
           "a.entityType LIKE %:keyword% OR " +
           "a.entityName LIKE %:keyword% OR " +
           "a.username LIKE %:keyword% OR " +
           "a.module LIKE %:keyword%")
    Page<AuditLog> searchAuditLogs(@Param("keyword") String keyword, Pageable pageable);

    // Analytics queries
    @Query("SELECT a.action, COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.action ORDER BY COUNT(a) DESC")
    List<Object[]> getActionStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT a.entityType, COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.entityType ORDER BY COUNT(a) DESC")
    List<Object[]> getEntityTypeStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT a.status, COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.status")
    List<Object[]> getStatusStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT a.severity, COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.severity")
    List<Object[]> getSeverityStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT a.module, COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.module ORDER BY COUNT(a) DESC")
    List<Object[]> getModuleStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT a.username, COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.username ORDER BY COUNT(a) DESC")
    List<Object[]> getUserActivityStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Daily activity
    @Query("SELECT DATE(a.createdAt), COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY DATE(a.createdAt) ORDER BY DATE(a.createdAt)")
    List<Object[]> getDailyActivityStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Hourly activity
    @Query("SELECT HOUR(a.createdAt), COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY HOUR(a.createdAt) ORDER BY HOUR(a.createdAt)")
    List<Object[]> getHourlyActivityStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Failed operations by type
    @Query("SELECT a.action, COUNT(a) FROM AuditLog a WHERE a.status = 'FAILED' AND a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.action ORDER BY COUNT(a) DESC")
    List<Object[]> getFailedOperationsByType(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Error operations by severity
    @Query("SELECT a.severity, COUNT(a) FROM AuditLog a WHERE a.status = 'FAILED' AND a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.severity ORDER BY COUNT(a) DESC")
    List<Object[]> getErrorsBySeverity(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // User activity summary
    @Query("SELECT a.username, COUNT(a), COUNT(CASE WHEN a.status = 'FAILED' THEN 1 END) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.username ORDER BY COUNT(a) DESC")
    List<Object[]> getUserActivitySummary(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Entity modification history
    @Query("SELECT a FROM AuditLog a WHERE a.entityType = :entityType AND a.entityId = :entityId ORDER BY a.createdAt DESC")
    List<AuditLog> getEntityHistory(@Param("entityType") String entityType, @Param("entityId") Long entityId);

    // IP address tracking
    @Query("SELECT a.ipAddress, COUNT(a), COUNT(DISTINCT a.username) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.ipAddress ORDER BY COUNT(a) DESC")
    List<Object[]> getIpAddressStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Session tracking
    @Query("SELECT a.sessionId, COUNT(a), COUNT(DISTINCT a.username) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate AND a.sessionId IS NOT NULL GROUP BY a.sessionId ORDER BY COUNT(a) DESC")
    List<Object[]> getSessionStats(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Recent failed operations
    List<AuditLog> findTop20ByStatusOrderByCreatedAtDesc(String status);

    // High severity events
    List<AuditLog> findTop20BySeverityOrderByCreatedAtDesc(String severity);

    // Module-specific activity
    @Query("SELECT a FROM AuditLog a WHERE a.module = :module AND a.createdAt BETWEEN :startDate AND :endDate ORDER BY a.createdAt DESC")
    List<AuditLog> getModuleActivity(@Param("module") String module, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Action-specific activity
    @Query("SELECT a FROM AuditLog a WHERE a.action = :action AND a.createdAt BETWEEN :startDate AND :endDate ORDER BY a.createdAt DESC")
    List<AuditLog> getActionActivity(@Param("action") String action, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Count operations by time period
    @Query("SELECT COUNT(a) FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate")
    Long countAuditLogsBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Count failed operations
    @Query("SELECT COUNT(a) FROM AuditLog a WHERE a.status = 'FAILED' AND a.createdAt BETWEEN :startDate AND :endDate")
    Long countFailedOperationsBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Count high severity events
    @Query("SELECT COUNT(a) FROM AuditLog a WHERE a.severity IN ('HIGH', 'CRITICAL') AND a.createdAt BETWEEN :startDate AND :endDate")
    Long countHighSeverityEventsBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Average operations per user
    @Query("SELECT AVG(operation_count) FROM (SELECT COUNT(a) as operation_count FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate AND a.username IS NOT NULL GROUP BY a.username)")
    Double getAverageOperationsPerUser(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Most active users
    @Query("SELECT a.username, COUNT(a) as operation_count FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate AND a.username IS NOT NULL GROUP BY a.username ORDER BY operation_count DESC LIMIT 10")
    List<Object[]> getMostActiveUsers(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Most accessed entities
    @Query("SELECT a.entityType, COUNT(a) as access_count FROM AuditLog a WHERE a.createdAt BETWEEN :startDate AND :endDate GROUP BY a.entityType ORDER BY access_count DESC LIMIT 10")
    List<Object[]> getMostAccessedEntities(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // Security events
    @Query("SELECT a FROM AuditLog a WHERE a.severity IN ('HIGH', 'CRITICAL') OR a.action LIKE '%LOGIN%' OR a.action LIKE '%AUTH%' ORDER BY a.createdAt DESC")
    List<AuditLog> getSecurityEvents();

    // Data modification events
    @Query("SELECT a FROM AuditLog a WHERE a.action IN ('CREATE', 'UPDATE', 'DELETE') AND a.createdAt BETWEEN :startDate AND :endDate ORDER BY a.createdAt DESC")
    List<AuditLog> getDataModificationEvents(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    // System health metrics
    @Query("SELECT " +
           "COUNT(a) as total_operations, " +
           "COUNT(CASE WHEN a.status = 'FAILED' THEN 1 END) as failed_operations, " +
           "COUNT(CASE WHEN a.severity = 'CRITICAL' THEN 1 END) as critical_events, " +
           "COUNT(DISTINCT a.username) as active_users " +
           "FROM AuditLog a WHERE a.createdAt >= :since")
    Object[] getSystemHealthMetrics(@Param("since") LocalDateTime since);

    // Cleanup old logs
    @Query("DELETE FROM AuditLog a WHERE a.createdAt < :cutoffDate")
    Long deleteAuditLogsOlderThan(@Param("cutoffDate") LocalDateTime cutoffDate);

    // Find logs by request ID
    List<AuditLog> findByRequestId(String requestId);

    // Find logs by session ID
    List<AuditLog> findBySessionId(String sessionId);

    // Find logs by IP address
    List<AuditLog> findByIpAddress(String ipAddress);
    Page<AuditLog> findByIpAddress(String ipAddress, Pageable pageable);

    // Find logs with error messages
    List<AuditLog> findByErrorMessageIsNotNull();
    Page<AuditLog> findByErrorMessageIsNotNull(Pageable pageable);
}
