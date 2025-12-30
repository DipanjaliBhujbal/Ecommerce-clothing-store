package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "delivery_partners")
public class DeliveryPartner {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "partner_name", nullable = false)
    private String partnerName;
    
    @Column(name = "partner_code", unique = true, nullable = false)
    private String partnerCode;
    
    @Column(name = "contact_person", nullable = false)
    private String contactPerson;
    
    @Column(name = "phone_number", nullable = false)
    private String phoneNumber;
    
    @Column(name = "email", nullable = false)
    private String email;
    
    @Column(name = "address", nullable = false)
    private String address;
    
    @Column(name = "city", nullable = false)
    private String city;
    
    @Column(name = "state", nullable = false)
    private String state;
    
    @Column(name = "postal_code", nullable = false)
    private String postalCode;
    
    @Column(name = "country", nullable = false)
    private String country;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private PartnerStatus status;
    
    @Column(name = "rating", nullable = false)
    private Double rating;
    
    @Column(name = "total_deliveries", nullable = false)
    private Integer totalDeliveries;
    
    @Column(name = "successful_deliveries", nullable = false)
    private Integer successfulDeliveries;
    
    @Column(name = "average_delivery_time")
    private Integer averageDeliveryTime; // in minutes
    
    @Column(name = "service_areas", columnDefinition = "TEXT")
    private String serviceAreas; // JSON string of service areas
    
    @Column(name = "vehicle_types", columnDefinition = "TEXT")
    private String vehicleTypes; // JSON string of vehicle types
    
    @Column(name = "max_capacity")
    private Integer maxCapacity; // Maximum orders per day
    
    @Column(name = "current_load")
    private Integer currentLoad; // Current orders assigned
    
    @Column(name = "cost_per_delivery")
    private Double costPerDelivery;
    
    @Column(name = "cost_per_km")
    private Double costPerKm;
    
    @Column(name = "insurance_coverage")
    private Boolean insuranceCoverage;
    
    @Column(name = "insurance_amount")
    private Double insuranceAmount;
    
    @Column(name = "contract_start_date")
    private LocalDateTime contractStartDate;
    
    @Column(name = "contract_end_date")
    private LocalDateTime contractEndDate;
    
    @Column(name = "payment_terms")
    private String paymentTerms;
    
    @Column(name = "special_instructions", columnDefinition = "TEXT")
    private String specialInstructions;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive;
    
    @Column(name = "is_available", nullable = false)
    private Boolean isAvailable;
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
    
    @Column(name = "last_assigned_at")
    private LocalDateTime lastAssignedAt;
    
    // Partner Status Enum
    public enum PartnerStatus {
        ACTIVE,
        INACTIVE,
        SUSPENDED,
        PENDING_APPROVAL,
        TERMINATED
    }
    
    // Constructors
    public DeliveryPartner() {
        this.status = PartnerStatus.PENDING_APPROVAL;
        this.rating = 0.0;
        this.totalDeliveries = 0;
        this.successfulDeliveries = 0;
        this.currentLoad = 0;
        this.isActive = false;
        this.isAvailable = false;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    public DeliveryPartner(String partnerName, String partnerCode, String contactPerson, 
                          String phoneNumber, String email, String address, String city, 
                          String state, String postalCode, String country) {
        this();
        this.partnerName = partnerName;
        this.partnerCode = partnerCode;
        this.contactPerson = contactPerson;
        this.phoneNumber = phoneNumber;
        this.email = email;
        this.address = address;
        this.city = city;
        this.state = state;
        this.postalCode = postalCode;
        this.country = country;
    }
    
    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    // Business Methods
    public boolean canAcceptOrder() {
        return isActive && isAvailable && 
               (maxCapacity == null || currentLoad < maxCapacity);
    }
    
    public void assignOrder() {
        if (!canAcceptOrder()) {
            throw new IllegalStateException("Partner cannot accept orders");
        }
        currentLoad++;
        lastAssignedAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    public void completeOrder(boolean successful) {
        if (currentLoad > 0) {
            currentLoad--;
        }
        totalDeliveries++;
        if (successful) {
            successfulDeliveries++;
        }
        updateRating();
        updatedAt = LocalDateTime.now();
    }
    
    public void updateRating() {
        if (totalDeliveries > 0) {
            this.rating = (double) successfulDeliveries / totalDeliveries * 5.0;
        }
    }
    
    public Double getSuccessRate() {
        if (totalDeliveries == 0) return 0.0;
        return (double) successfulDeliveries / totalDeliveries * 100.0;
    }
    
    public boolean isOverloaded() {
        return maxCapacity != null && currentLoad >= maxCapacity;
    }
    
    public void activate() {
        this.status = PartnerStatus.ACTIVE;
        this.isActive = true;
        this.isAvailable = true;
        updatedAt = LocalDateTime.now();
    }
    
    public void deactivate() {
        this.status = PartnerStatus.INACTIVE;
        this.isActive = false;
        this.isAvailable = false;
        updatedAt = LocalDateTime.now();
    }
    
    public void suspend() {
        this.status = PartnerStatus.SUSPENDED;
        this.isAvailable = false;
        updatedAt = LocalDateTime.now();
    }
    
    public void terminate() {
        this.status = PartnerStatus.TERMINATED;
        this.isActive = false;
        this.isAvailable = false;
        updatedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getPartnerName() { return partnerName; }
    public void setPartnerName(String partnerName) { this.partnerName = partnerName; }
    
    public String getPartnerCode() { return partnerCode; }
    public void setPartnerCode(String partnerCode) { this.partnerCode = partnerCode; }
    
    public String getContactPerson() { return contactPerson; }
    public void setContactPerson(String contactPerson) { this.contactPerson = contactPerson; }
    
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    
    public String getPostalCode() { return postalCode; }
    public void setPostalCode(String postalCode) { this.postalCode = postalCode; }
    
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    
    public PartnerStatus getStatus() { return status; }
    public void setStatus(PartnerStatus status) { this.status = status; }
    
    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
    
    public Integer getTotalDeliveries() { return totalDeliveries; }
    public void setTotalDeliveries(Integer totalDeliveries) { this.totalDeliveries = totalDeliveries; }
    
    public Integer getSuccessfulDeliveries() { return successfulDeliveries; }
    public void setSuccessfulDeliveries(Integer successfulDeliveries) { this.successfulDeliveries = successfulDeliveries; }
    
    public Integer getAverageDeliveryTime() { return averageDeliveryTime; }
    public void setAverageDeliveryTime(Integer averageDeliveryTime) { this.averageDeliveryTime = averageDeliveryTime; }
    
    public String getServiceAreas() { return serviceAreas; }
    public void setServiceAreas(String serviceAreas) { this.serviceAreas = serviceAreas; }
    
    public String getVehicleTypes() { return vehicleTypes; }
    public void setVehicleTypes(String vehicleTypes) { this.vehicleTypes = vehicleTypes; }
    
    public Integer getMaxCapacity() { return maxCapacity; }
    public void setMaxCapacity(Integer maxCapacity) { this.maxCapacity = maxCapacity; }
    
    public Integer getCurrentLoad() { return currentLoad; }
    public void setCurrentLoad(Integer currentLoad) { this.currentLoad = currentLoad; }
    
    public Double getCostPerDelivery() { return costPerDelivery; }
    public void setCostPerDelivery(Double costPerDelivery) { this.costPerDelivery = costPerDelivery; }
    
    public Double getCostPerKm() { return costPerKm; }
    public void setCostPerKm(Double costPerKm) { this.costPerKm = costPerKm; }
    
    public Boolean getInsuranceCoverage() { return insuranceCoverage; }
    public void setInsuranceCoverage(Boolean insuranceCoverage) { this.insuranceCoverage = insuranceCoverage; }
    
    public Double getInsuranceAmount() { return insuranceAmount; }
    public void setInsuranceAmount(Double insuranceAmount) { this.insuranceAmount = insuranceAmount; }
    
    public LocalDateTime getContractStartDate() { return contractStartDate; }
    public void setContractStartDate(LocalDateTime contractStartDate) { this.contractStartDate = contractStartDate; }
    
    public LocalDateTime getContractEndDate() { return contractEndDate; }
    public void setContractEndDate(LocalDateTime contractEndDate) { this.contractEndDate = contractEndDate; }
    
    public String getPaymentTerms() { return paymentTerms; }
    public void setPaymentTerms(String paymentTerms) { this.paymentTerms = paymentTerms; }
    
    public String getSpecialInstructions() { return specialInstructions; }
    public void setSpecialInstructions(String specialInstructions) { this.specialInstructions = specialInstructions; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public Boolean getIsAvailable() { return isAvailable; }
    public void setIsAvailable(Boolean isAvailable) { this.isAvailable = isAvailable; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public LocalDateTime getLastAssignedAt() { return lastAssignedAt; }
    public void setLastAssignedAt(LocalDateTime lastAssignedAt) { this.lastAssignedAt = lastAssignedAt; }
}
