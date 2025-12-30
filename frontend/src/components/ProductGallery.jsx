import React, { useState } from 'react';
import './ProductGallery.css';

const ProductGallery = ({ images, productName }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  const handleImageClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
    setIsZoomed(!isZoomed);
  };

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  const selectImage = (index) => {
    setSelectedImage(index);
    setIsZoomed(false);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
    setIsZoomed(false);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
    setIsZoomed(false);
  };

  if (!images || images.length === 0) {
    return (
      <div className="product-gallery">
        <div className="no-images">
          <div className="placeholder-image">
            <span>No images available</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-gallery">
      <div className="main-image-container">
        <div className="image-navigation">
          <button 
            className="nav-button prev" 
            onClick={prevImage}
            disabled={images.length <= 1}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button 
            className="nav-button next" 
            onClick={nextImage}
            disabled={images.length <= 1}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
        
        <div 
          className={`main-image-wrapper ${isZoomed ? 'zoomed' : ''}`}
          onClick={handleImageClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={images[selectedImage]}
            alt={`${productName} - Image ${selectedImage + 1}`}
            className="main-image"
            style={{
              transformOrigin: isZoomed ? `${zoomPosition.x}% ${zoomPosition.y}%` : 'center'
            }}
          />
          
          {isZoomed && (
            <div 
              className="zoom-lens"
              style={{
                left: `${zoomPosition.x}%`,
                top: `${zoomPosition.y}%`
              }}
            />
          )}
        </div>
        
        <div className="zoom-hint">
          Click to {isZoomed ? 'exit' : 'enter'} zoom
        </div>
      </div>

      {images.length > 1 && (
        <div className="thumbnail-container">
          <div className="thumbnail-scroll">
            {images.map((image, index) => (
              <button
                key={index}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => selectImage(index)}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${productName} - Thumbnail ${index + 1}`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="image-counter">
        {selectedImage + 1} / {images.length}
      </div>
    </div>
  );
};

export default ProductGallery;
