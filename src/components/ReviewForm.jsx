import React, { useState } from 'react';
import StarRating from './StarRating.jsx';
import { MusicService } from '../services/MusicService.js';

const ReviewForm = ({ 
  albumId, 
  onReviewSubmitted, 
  onCancel,
  existingReview = null 
}) => {
  const [rating, setRating] = useState(existingReview?.rating || 0);
  const [reviewText, setReviewText] = useState(existingReview?.reviewText || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Mock current user (in real app, this would come from auth context)
  const currentUser = { id: 'user_1', name: 'Current User' };

  const validateForm = () => {
    const newErrors = {};
    
    if (!rating || rating < 1 || rating > 5) {
      newErrors.rating = 'Please provide a rating between 1 and 5 stars';
    }
    
    if (reviewText.length > 1000) {
      newErrors.reviewText = 'Review text cannot exceed 1000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await MusicService.addAlbumReview(
        albumId,
        currentUser.id,
        currentUser.name,
        rating,
        reviewText.trim()
      );

      // Notify parent component
      if (onReviewSubmitted) {
        onReviewSubmitted();
      }

      // Reset form if this is a new review
      if (!existingReview) {
        setRating(0);
        setReviewText('');
      }

    } catch (error) {
      console.error('Error submitting review:', error);
      setErrors({ submit: 'Failed to submit review. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    
    // Reset form to original state
    setRating(existingReview?.rating || 0);
    setReviewText(existingReview?.reviewText || '');
    setErrors({});
  };

  const remainingChars = 1000 - reviewText.length;

  return (
    <div className="bg-gray-50 rounded-lg p-6 border">
      <h3 className="text-lg font-semibold mb-4">
        {existingReview ? 'Edit Your Review' : 'Write a Review'}
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Rating Section */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Rating *
          </label>
          <div className="flex items-center gap-4">
            <StarRating
              rating={rating}
              onRatingChange={setRating}
              size="large"
              showValue={false}
            />
            <span className="text-sm text-gray-600">
              {rating > 0 ? `${rating} star${rating !== 1 ? 's' : ''}` : 'Click to rate'}
            </span>
          </div>
          {errors.rating && (
            <p className="mt-1 text-sm text-red-600">{errors.rating}</p>
          )}
        </div>

        {/* Review Text Section */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Review Text (Optional)
          </label>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            placeholder="Share your thoughts about this album... What did you like or dislike? How does it compare to other albums?"
            maxLength={1000}
          />
          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs ${remainingChars < 50 ? 'text-red-500' : 'text-gray-500'}`}>
              {remainingChars} characters remaining
            </span>
            {errors.reviewText && (
              <p className="text-sm text-red-600">{errors.reviewText}</p>
            )}
          </div>
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-600">{errors.submit}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting || !rating}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {existingReview ? 'Updating...' : 'Submitting...'}
              </span>
            ) : (
              existingReview ? 'Update Review' : 'Submit Review'
            )}
          </button>
          
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;