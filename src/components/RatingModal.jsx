import { useState } from 'react';
import StarDisplay from './StarDisplay';
import { Upload, X, Sparkles } from 'lucide-react';

export default function RatingModal({ product, closeModal, submitRating, existingRatings, currentUser, onPlayGame }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageError, setImageError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 🆕 Review submitted state
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match('image/jpeg') && !file.type.match('image/jpg')) {
      setImageError('Only JPG images are allowed');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError('Image must be less than 5MB');
      return;
    }

    setImageError('');

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    setImageError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating > 0 && !isSubmitting) {
      setIsSubmitting(true);
      
      try {
        // Submit review and get response
        const response = await submitRating(rating, comment, image);
        
        // Get points earned from response (default to 20)
        const earned = response?.pointsEarned || 20;
        setPointsEarned(earned);
        
        // Show success screen
        setReviewSubmitted(true);
      } catch (error) {
        console.error('Error submitting review:', error);
        setPointsEarned(20); // Default fallback
        setReviewSubmitted(true);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handlePlayGameClick = () => {
    closeModal();
    if (onPlayGame) {
      onPlayGame();
    }
  };

  const handleSkipGame = () => {
    // Just close and reload
    window.location.reload();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && !reviewSubmitted) {
      closeModal();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content" style={{
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        {/* REVIEW FORM */}
        {!reviewSubmitted && (
          <>
            <div className="modal-header">
              <h2>Rate {product.name}</h2>
              <button className="close-btn" onClick={closeModal}>&times;</button>
            </div>
            
            <div className="rating-form">
              <div className="current-user-info">
                <p>Reviewing as: <strong>{currentUser.name}</strong></p>
              </div>

              <div className="form-group">
                <label>Your Rating *</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      className={`star-input ${star <= (hoveredRating || rating) ? 'filled' : 'empty'}`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <div className="rating-text">
                  {rating === 0 && 'Select a rating'}
                  {rating === 1 && '⭐ Poor'}
                  {rating === 2 && '⭐⭐ Fair'}
                  {rating === 3 && '⭐⭐⭐ Good'}
                  {rating === 4 && '⭐⭐⭐⭐ Very Good'}
                  {rating === 5 && '⭐⭐⭐⭐⭐ Excellent'}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="comment">Your Review (Optional)</label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  placeholder="Share your thoughts about this drink..."
                />
              </div>

              <div className="form-group">
                <label>Add a Photo (Optional)</label>
                <div className="image-upload-section">
                  {imagePreview ? (
                    <div className="image-preview-container">
                      <img src={imagePreview} alt="Preview" className="image-preview" />
                      <button
                        type="button"
                        className="remove-image-btn"
                        onClick={removeImage}
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="image-upload" className="image-upload-label">
                      <div className="upload-placeholder">
                        <Upload size={32} />
                        <p>Upload an image</p>
                        <span className="upload-hint">JPG only, max 5MB</span>
                      </div>
                    </label>
                  )}
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/jpeg,image/jpg"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                  {imageError && <div className="image-error">{imageError}</div>}
                </div>
              </div>

              <button 
                onClick={handleSubmit}
                className="submit-btn"
                disabled={rating === 0 || isSubmitting}
                style={{
                  opacity: rating === 0 || isSubmitting ? 0.6 : 1,
                  cursor: rating === 0 || isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>

            {existingRatings.length > 0 && (
              <div className="existing-reviews">
                <h3>Customer Reviews ({existingRatings.length})</h3>
                <div className="reviews-list">
                  {existingRatings.slice(-5).reverse().map((review, index) => (
                    <div key={index} className="review-item">
                      <div className="review-header">
                        <strong>{review.customerName || review.username}</strong>
                        <span className="review-date">{review.date}</span>
                      </div>
                      <StarDisplay rating={review.rating} />
                      {review.comment && <p className="review-comment">{review.comment}</p>}
                      {review.image && (
                        <div className="review-image-wrapper">
                          <img 
                            src={review.image} 
                            alt="Review" 
                            className="review-thumbnail"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* 🆕 SUCCESS SCREEN WITH POINTS EARNED */}
        {reviewSubmitted && (
          <div style={{
            padding: '3rem 2rem',
            textAlign: 'center'
          }}>
            {/* Success Icon */}
            <div style={{ 
              fontSize: '4rem', 
              marginBottom: '1rem',
              animation: 'bounceIn 0.6s ease-out'
            }}>
              ✅
            </div>

            {/* Success Message */}
            <h2 style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: '#10B981',
              marginBottom: '0.5rem'
            }}>
              Review Submitted!
            </h2>

            {/* 🆕 POINTS EARNED BADGE */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#DCFCE7',
              border: '2px solid #10B981',
              borderRadius: '2rem',
              padding: '0.75rem 1.5rem',
              margin: '1rem 0',
              animation: 'slideUp 0.5s ease-out'
            }}>
              <Sparkles size={24} color="#10B981" />
              <span style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#047857'
              }}>
                +{pointsEarned} Points Earned! 🎉
              </span>
            </div>

            <p style={{
              fontSize: '1rem',
              color: '#6B7280',
              marginBottom: '0.5rem'
            }}>
              Thank you for sharing your feedback!
            </p>

            {/* Optional Game Invitation */}
            <div style={{
              backgroundColor: '#FEF3C7',
              borderRadius: '1rem',
              padding: '2rem',
              marginTop: '2rem',
              marginBottom: '2rem',
              border: '2px solid #F59E0B'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                🎮
              </div>
              <div style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                color: '#92400E',
                marginBottom: '0.5rem'
              }}>
                Want to Earn More Points?
              </div>
              <p style={{
                fontSize: '1rem',
                color: '#78350F',
                marginBottom: '0.5rem'
              }}>
                Play fun coffee games and earn even more points!
              </p>
              <p style={{
                fontSize: '0.9rem',
                color: '#92400E',
                marginBottom: '1.5rem',
                fontWeight: '600'
              }}>
                🎯 Win games → Earn up to 50 bonus points<br/>
                💰 Redeem points → Get up to 30% OFF vouchers!
              </p>
              
              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                <button
                  onClick={handleSkipGame}
                  style={{
                    padding: '0.9rem 2rem',
                    backgroundColor: '#F3F4F6',
                    color: '#374151',
                    border: '2px solid #D1D5DB',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#E5E7EB';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#F3F4F6';
                  }}
                >
                  Maybe Later
                </button>
                <button
                  onClick={handlePlayGameClick}
                  style={{
                    padding: '0.9rem 2rem',
                    backgroundColor: '#10B981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(16, 185, 129, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                  }}
                >
                  🎮 Yes, Let's Play!
                </button>
              </div>
            </div>

            <div style={{
              fontSize: '0.875rem',
              color: '#9CA3AF',
              fontStyle: 'italic'
            }}>
              You can also play games anytime from your Passport!
            </div>
          </div>
        )}
      </div>

      {/* 🆕 CSS Animations */}
      <style>{`
        @keyframes bounceIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes slideUp {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}