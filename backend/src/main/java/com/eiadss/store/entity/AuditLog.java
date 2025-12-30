package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = true)
    private Long userId;

    @Column(name = "username", nullable = true)
    private String username;

    @Column(name = "action", nullable = false)
    private String action;

    @Column(name = "entity_type", nullable = false)
    private String entityType;

    @Column(name = "entity_id", nullable = false)
    private Long entityId;

    @Column(name = "entity_name", nullable = true)
    private String entityName;

    @Column(name = "old_values", columnDefinition = "TEXT", nullable = true)
    private String oldValues;

    @Column(name = "new_values", columnDefinition = "TEXT", nullable = true)
    private String newValues;

    @Column(name = "ip_address", nullable = true)
    private String ipAddress;

    @Column(name = "user_agent", columnDefinition = "TEXT", nullable = true)
    private String userAgent;

    @Column(name = "request_id", nullable = true)
    private String requestId;

    @Column(name = "session_id", nullable = true)
    private String sessionId;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "status", nullable = true)
    private String status;

    @Column(name = "error_message", columnDefinition = "TEXT", nullable = true)
    private String errorMessage;

    @Column(name = "module", nullable = true)
    private String module;

    @Column(name = "severity", nullable = false)
    private String severity;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }

    // Constructors
    public AuditLog() {
        this.severity = "INFO";
        this.status = "SUCCESS";
    }

    public AuditLog(Long userId, String username, String action, String entityType, Long entityId) {
        this();
        this.userId = userId;
        this.username = username;
        this.action = action;
        this.entityType = entityType;
        this.entityId = entityId;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getEntityType() {
        return entityType;
    }

    public void setEntityType(String entityType) {
        this.entityType = entityType;
    }

    public Long getEntityId() {
        return entityId;
    }

    public void setEntityId(Long entityId) {
        this.entityId = entityId;
    }

    public String getEntityName() {
        return entityName;
    }

    public void setEntityName(String entityName) {
        this.entityName = entityName;
    }

    public String getOldValues() {
        return oldValues;
    }

    public void setOldValues(String oldValues) {
        this.oldValues = oldValues;
    }

    public String getNewValues() {
        return newValues;
    }

    public void setNewValues(String newValues) {
        this.newValues = newValues;
    }

    public String getIpAddress() {
        return ipAddress;
    }

    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }

    public String getUserAgent() {
        return userAgent;
    }

    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }

    public String getRequestId() {
        return requestId;
    }

    public void setRequestId(String requestId) {
        this.requestId = requestId;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    // Builder pattern for easier creation
    public static class Builder {
        private AuditLog auditLog;

        public Builder() {
            auditLog = new AuditLog();
        }

        public Builder userId(Long userId) {
            auditLog.setUserId(userId);
            return this;
        }

        public Builder username(String username) {
            auditLog.setUsername(username);
            return this;
        }

        public Builder action(String action) {
            auditLog.setAction(action);
            return this;
        }

        public Builder entityType(String entityType) {
            auditLog.setEntityType(entityType);
            return this;
        }

        public Builder entityId(Long entityId) {
            auditLog.setEntityId(entityId);
            return this;
        }

        public Builder entityName(String entityName) {
            auditLog.setEntityName(entityName);
            return this;
        }

        public Builder oldValues(String oldValues) {
            auditLog.setOldValues(oldValues);
            return this;
        }

        public Builder newValues(String newValues) {
            auditLog.setNewValues(newValues);
            return this;
        }

        public Builder ipAddress(String ipAddress) {
            auditLog.setIpAddress(ipAddress);
            return this;
        }

        public Builder userAgent(String userAgent) {
            auditLog.setUserAgent(userAgent);
            return this;
        }

        public Builder requestId(String requestId) {
            auditLog.setRequestId(requestId);
            return this;
        }

        public Builder sessionId(String sessionId) {
            auditLog.setSessionId(sessionId);
            return this;
        }

        public Builder status(String status) {
            auditLog.setStatus(status);
            return this;
        }

        public Builder errorMessage(String errorMessage) {
            auditLog.setErrorMessage(errorMessage);
            return this;
        }

        public Builder module(String module) {
            auditLog.setModule(module);
            return this;
        }

        public Builder severity(String severity) {
            auditLog.setSeverity(severity);
            return this;
        }

        public AuditLog build() {
            return auditLog;
        }
    }

    public static Builder builder() {
        return new Builder();
    }

    @Override
    public String toString() {
        return "AuditLog{" +
                "id=" + id +
                ", userId=" + userId +
                ", username='" + username + '\'' +
                ", action='" + action + '\'' +
                ", entityType='" + entityType + '\'' +
                ", entityId=" + entityId +
                ", entityName='" + entityName + '\'' +
                ", createdAt=" + createdAt +
                ", status='" + status + '\'' +
                ", severity='" + severity + '\'' +
                '}';
    }
}
