import React, { useState } from 'react';
import { FaStar, FaThumbsUp, FaFlag, FaUser, FaSort } from 'react-icons/fa';

const ReviewList = ({ 
  reviews = [], 
  onLikeReview, 
  onReportReview, 
  showSortOptions = true,
  maxReviews = null 
}) => {
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'oldest', 'highest', 'lowest', 'helpful'
  const [showAllReviews, setShowAllReviews] = useState(false);

  // Sort reviews based on criteria
  const sortReviews = (reviewList, criteria) => {
    const sorted = [...reviewList];
    
    switch (criteria) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      case 'highest':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'lowest':
        return sorted.sort((a, b) => a.rating - b.rating);
      case 'helpful':
        return sorted.sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0));
      default:
        return sorted;
    }
  };

  // Get reviews to display
  const getDisplayedReviews = () => {
    const sorted = sortReviews(reviews, sortBy);
    
    if (maxReviews && !showAllReviews) {
      return sorted.slice(0, maxReviews);
    }
    
    return sorted;
  };

  const displayedReviews = getDisplayedReviews();
  const hasMoreReviews = maxReviews && reviews.length > maxReviews && !showAllReviews;

  // Format date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    
    return date.toLocaleDateString();
  };

  // Handle like review
  const handleLikeReview = (reviewId) => {
    if (onLikeReview) {
      onLikeReview(reviewId);
    }
  };

  // Handle report review
  const handleReportReview = (reviewId) => {
    if (onReportReview) {
      onReportReview(reviewId);
    } else {
      alert('Review reported. Thank you for helping keep our community safe.');
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <FaUser className="text-4xl text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">No Reviews Yet</h3>
        <p className="text-gray-500">Be the first to share your thoughts about this album!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sort Options */}
      {showSortOptions && reviews.length > 1 && (
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
          <div className="text-sm text-gray-500">
            {reviews.length} review{reviews.length !== 1 ? 's' : ''}
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {displayedReviews.map((review) => (
          <ReviewItem
            key={review.id}
            review={review}
            onLike={() => handleLikeReview(review.id)}
            onReport={() => handleReportReview(review.id)}
            formatDate={formatDate}
          />
        ))}
      </div>

      {/* Show More Button */}
      {hasMoreReviews && (
        <div className="text-center pt-4">
          <button
            onClick={() => setShowAllReviews(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Show All {reviews.length} Reviews
          </button>
        </div>
      )}

      {/* Review Statistics */}
      {reviews.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4 mt-6">
          <h4 className="font-semibold text-gray-900 mb-3">Review Summary</h4>
          <ReviewStatistics reviews={reviews} />
        </div>
      )}
    </div>
  );
};

// Individual Review Item Component
const ReviewItem = ({ review, onLike, onReport, formatDate }) => {
  const [showFullText, setShowFullText] = useState(false);
  const maxTextLength = 300;
  
  const shouldTruncate = review.reviewText && review.reviewText.length > maxTextLength;
  const displayText = shouldTruncate && !showFullText 
    ? review.reviewText.substring(0, maxTextLength) + '...'
    : review.reviewText;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      {/* Review Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <FaUser className="text-blue-600" />
          </div>
          <div>
            <h5 className="font-semibold text-gray-900">{review.userName}</h5>
            <div className="flex items-center space-x-2 mt-1">
              {/* Star Rating */}
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`text-sm ${
                      star <= review.rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">{review.rating} stars</span>
              <span className="text-sm text-gray-400">•</span>
              <span className="text-sm text-gray-500">{formatDate(review.timestamp)}</span>
            </div>
          </div>
        </div>
        
        {/* Report Button */}
        <button
          onClick={onReport}
          className="text-gray-400 hover:text-red-500 transition-colors"
          title="Report review"
        >
          <FaFlag className="text-sm" />
        </button>
      </div>

      {/* Review Text */}
      {review.reviewText && (
        <div className="mb-4">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {displayText}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setShowFullText(!showFullText)}
              className="text-blue-600 hover:text-blue-800 text-sm mt-2 font-medium"
            >
              {showFullText ? 'Show Less' : 'Read More'}
            </button>
          )}
        </div>
      )}

      {/* Review Actions */}
      <div className="flex items-center space-x-4 pt-3 border-t border-gray-100">
        <button
          onClick={onLike}
          className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors"
        >
          <FaThumbsUp className="text-sm" />
          <span className="text-sm">
            Helpful {review.likes?.length > 0 && `(${review.likes.length})`}
          </span>
        </button>
      </div>
    </div>
  );
};

// Review Statistics Component
const ReviewStatistics = ({ reviews }) => {
  // Calculate rating distribution
  const ratingCounts = [0, 0, 0, 0, 0]; // Index 0 = 1 star, Index 4 = 5 stars
  reviews.forEach(review => {
    if (review.rating >= 1 && review.rating <= 5) {
      ratingCounts[review.rating - 1]++;
    }
  });

  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews 
    : 0;

  return (
    <div className="space-y-3">
      {/* Average Rating */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Average Rating:</span>
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={`text-sm ${
                  star <= Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold">{averageRating.toFixed(1)}</span>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = ratingCounts[rating - 1];
          const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
          
          return (
            <div key={rating} className="flex items-center space-x-3">
              <span className="text-sm text-gray-600 w-8">{rating}★</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-500 w-8 text-right">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewList;