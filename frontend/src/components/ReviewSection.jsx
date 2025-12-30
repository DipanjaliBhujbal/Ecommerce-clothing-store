import React, { useState } from 'react';
import './ReviewSection.css';

const StarRating = ({ rating, size = 'medium', interactive = false, onRatingChange, readonly = false }) => {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(rating);

  const handleStarClick = (starRating) => {
    if (interactive && !readonly) {
      setCurrentRating(starRating);
      onRatingChange(starRating);
    }
  };

  const handleStarHover = (starRating) => {
    if (interactive && !readonly) {
      setHoveredRating(starRating);
    }
  };

  const handleStarLeave = () => {
    if (interactive && !readonly) {
      setHoveredRating(0);
    }
  };

  const renderStar = (starNumber) => {
    const filled = starNumber <= (hoveredRating || currentRating);
    const halfFilled = !filled && starNumber - 0.5 <= (hoveredRating || currentRating);
    
    return (
      <span
        className={`star ${size} ${filled ? 'filled' : ''} ${halfFilled ? 'half-filled' : ''} ${interactive && !readonly ? 'interactive' : ''}`}
        onClick={() => handleStarClick(starNumber)}
        onMouseEnter={() => handleStarHover(starNumber)}
        onMouseLeave={handleStarLeave}
        role={interactive && !readonly ? 'button' : 'img'}
        aria-label={`${starNumber} star${filled ? ' filled' : ''}`}
        tabIndex={interactive && !readonly ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </span>
    );
  };

  return (
    <div className={`star-rating ${size}`}>
      {[1, 2, 3, 4, 5].map(starNumber => renderStar(starNumber))}
    </div>
  );
};

const ReviewCard = ({ review, onHelpfulClick, canInteract = false }) => {
  const [isHelpful, setIsHelpful] = useState(false);

  const handleHelpfulClick = () => {
    if (canInteract && !isHelpful) {
      setIsHelpful(true);
      onHelpfulClick(review.id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="reviewer-info">
          <div className="reviewer-avatar">
            {review.userName ? review.userName.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="reviewer-details">
            <div className="reviewer-name">{review.userName || 'Anonymous'}</div>
            <div className="review-date">{formatDate(review.createdAt)}</div>
          </div>
        </div>
        <div className="review-rating">
          <StarRating rating={review.rating} size="small" readonly />
        </div>
      </div>

      {review.title && (
        <h4 className="review-title">{review.title}</h4>
      )}

      <p className="review-comment">{review.comment}</p>

      <div className="review-footer">
        <div className="review-verification">
          {review.isVerified && (
            <span className="verified-badge">
              ✓ Verified Purchase
            </span>
          )}
        </div>
        <button 
          className={`helpful-button ${isHelpful ? 'marked' : ''}`}
          onClick={handleHelpfulClick}
          disabled={!canInteract || isHelpful}
        >
          {isHelpful ? '✓ Marked as helpful' : `👍 Helpful (${review.helpfulCount || 0})`}
        </button>
      </div>
    </div>
  );
};

const ReviewSummary = ({ averageRating, reviewCount, ratingDistribution }) => {
  const renderRatingBar = (rating, count) => {
    const percentage = reviewCount > 0 ? (count / reviewCount) * 100 : 0;
    
    return (
      <div className="rating-bar-row">
        <div className="rating-label">
          {rating} {rating === 1 ? 'star' : 'stars'}
        </div>
        <div className="rating-bar-container">
          <div className="rating-bar-background" />
          <div 
            className="rating-bar-fill" 
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="rating-count">{count}</div>
      </div>
    );
  };

  return (
    <div className="review-summary">
      <div className="rating-overview">
        <div className="average-rating">
          <div className="rating-number">
            {averageRating ? averageRating.toFixed(1) : '0.0'}
          </div>
          <StarRating rating={averageRating || 0} size="large" readonly />
          <div className="review-count">
            {reviewCount} {reviewCount === 1 ? 'Review' : 'Reviews'}
          </div>
        </div>
      </div>

      <div className="rating-distribution">
        {[5, 4, 3, 2, 1].map(rating => 
          renderRatingBar(rating, ratingDistribution[rating.toString()] || 0)
        )}
      </div>
    </div>
  );
};

const ReviewForm = ({ productId, onReviewSubmit, onCancel }) => {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    if (!comment.trim()) {
      alert('Please write a review');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const reviewData = {
        productId,
        rating,
        title: title.trim(),
        comment: comment.trim()
      };
      
      await onReviewSubmit(reviewData);
      
      // Reset form
      setRating(0);
      setTitle('');
      setComment('');
    } catch (error) {
      console.error('Failed to submit review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="review-form">
      <h3>Write a Review</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Rating *</label>
          <StarRating 
            rating={rating} 
            interactive 
            onRatingChange={setRating}
            size="large"
          />
        </div>

        <div className="form-group">
          <label htmlFor="review-title">Review Title</label>
          <input
            id="review-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Summarize your experience"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="review-comment">Your Review *</label>
          <textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us about your experience with this product..."
            rows={5}
            required
          />
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSubmitting || rating === 0 || !comment.trim()}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      </form>
    </div>
  );
};

const ReviewSection = ({ 
  productId, 
  reviews = [], 
  averageRating, 
  reviewCount, 
  ratingDistribution,
  onReviewSubmit,
  currentUser,
  showWriteReview = true 
}) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [sortBy, setSortBy] = useState('most-recent');
  const [filteredReviews, setFilteredReviews] = useState(reviews);

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    
    let sorted = [...reviews];
    
    switch (newSortBy) {
      case 'most-recent':
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'highest-rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest-rating':
        sorted.sort((a, b) => a.rating - b.rating);
        break;
      case 'most-helpful':
        sorted.sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
        break;
      default:
        break;
    }
    
    setFilteredReviews(sorted);
  };

  const handleReviewSubmit = async (reviewData) => {
    await onReviewSubmit(reviewData);
    setShowReviewForm(false);
  };

  const handleHelpfulClick = async (reviewId) => {
    // API call to mark review as helpful
    console.log('Marking review as helpful:', reviewId);
  };

  return (
    <div className="review-section">
      <div className="review-section-header">
        <h2>Customer Reviews</h2>
        {showWriteReview && currentUser && (
          <button 
            className="btn-primary"
            onClick={() => setShowReviewForm(!showReviewForm)}
          >
            {showReviewForm ? 'Cancel' : 'Write a Review'}
          </button>
        )}
      </div>

      <ReviewSummary 
        averageRating={averageRating}
        reviewCount={reviewCount}
        ratingDistribution={ratingDistribution}
      />

      {showReviewForm && (
        <ReviewForm
          productId={productId}
          onReviewSubmit={handleReviewSubmit}
          onCancel={() => setShowReviewForm(false)}
        />
      )}

      {reviewCount > 0 && (
        <div className="reviews-controls">
          <div className="sort-control">
            <label htmlFor="sort-reviews">Sort by:</label>
            <select 
              id="sort-reviews"
              value={sortBy} 
              onChange={(e) => handleSortChange(e.target.value)}
            >
              <option value="most-recent">Most Recent</option>
              <option value="oldest">Oldest</option>
              <option value="highest-rating">Highest Rating</option>
              <option value="lowest-rating">Lowest Rating</option>
              <option value="most-helpful">Most Helpful</option>
            </select>
          </div>
        </div>
      )}

      <div className="reviews-list">
        {filteredReviews.length > 0 ? (
          filteredReviews.map(review => (
            <ReviewCard 
              key={review.id} 
              review={review} 
              onHelpfulClick={handleHelpfulClick}
              canInteract={!!currentUser}
            />
          ))
        ) : (
          <div className="no-reviews">
            <p>No reviews yet. Be the first to review this product!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
