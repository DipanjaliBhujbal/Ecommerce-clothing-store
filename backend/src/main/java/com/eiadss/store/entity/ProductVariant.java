package com.eiadss.store.entity;

import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "product_variant")
public class ProductVariant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "productId")
    private Product product;

    @Column(name = "size")
    private String size;

    @Column(name = "color")
    private String color;

    @Column(name = "sku")
    private String sku;

    @Column(name = "stock")
    private Integer stock;

    @Column(name = "price")
    private Float price;

    @Column(name = "discountPrice")
    private Float discountPrice;

    @Column(name = "image")
    private String image;

    @Column(name = "isActive")
    private Boolean isActive = true;

    public ProductVariant() {
    }

    public ProductVariant(Product product, String size, String color, String sku, Integer stock, Float price, Float discountPrice, String image) {
        this.product = product;
        this.size = size;
        this.color = color;
        this.sku = sku;
        this.stock = stock;
        this.price = price;
        this.discountPrice = discountPrice;
        this.image = image;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getSku() {
        return sku;
    }

    public void setSku(String sku) {
        this.sku = sku;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Float getPrice() {
        return price;
    }

    public void setPrice(Float price) {
        this.price = price;
    }

    public Float getDiscountPrice() {
        return discountPrice;
    }

    public void setDiscountPrice(Float discountPrice) {
        this.discountPrice = discountPrice;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public Float getCurrentPrice() {
        return discountPrice != null && discountPrice > 0 ? discountPrice : price;
    }

    public Boolean hasDiscount() {
        return discountPrice != null && discountPrice > 0 && discountPrice < price;
    }

    public Float getDiscountPercentage() {
        if (!hasDiscount()) return 0f;
        return ((price - discountPrice) / price) * 100;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ProductVariant)) return false;
        ProductVariant that = (ProductVariant) o;
        return Objects.equals(getId(), that.getId()) &&
               Objects.equals(getProduct(), that.getProduct()) &&
               Objects.equals(getSize(), that.getSize()) &&
               Objects.equals(getColor(), that.getColor()) &&
               Objects.equals(getSku(), that.getSku());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), getProduct(), getSize(), getColor(), getSku());
    }

    @Override
    public String toString() {
        return "ProductVariant{" +
                "id=" + id +
                ", size='" + size + '\'' +
                ", color='" + color + '\'' +
                ", sku='" + sku + '\'' +
                ", stock=" + stock +
                ", price=" + price +
                ", discountPrice=" + discountPrice +
                ", isActive=" + isActive +
                '}';
    }
}
