import { useState } from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

const StarRating = ({ 
  rating = 0, 
  onRatingChange, 
  readonly = false, 
  size = 'medium',
  showValue = true,
  precision = 1 // 1 for whole stars, 0.5 for half stars
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  
  const sizes = {
    small: 'text-sm',
    medium: 'text-lg',
    large: 'text-2xl',
    xlarge: 'text-3xl'
  };

  const sizeClass = sizes[size] || sizes.medium;

  const handleStarClick = (starValue) => {
    if (readonly || !onRatingChange) return;
    onRatingChange(starValue);
  };

  const handleStarHover = (starValue) => {
    if (readonly) return;
    setHoverRating(starValue);
  };

  const handleMouseLeave = () => {
    if (readonly) return;
    setHoverRating(0);
  };

  const renderStar = (starIndex) => {
    const starValue = starIndex + 1;
    const currentRating = hoverRating || rating;
    const isFilled = currentRating >= starValue;
    const isHalfFilled = precision === 0.5 && currentRating >= starValue - 0.5 && currentRating < starValue;

    return (
      <button
        key={starIndex}
        type="button"
        className={`${sizeClass} transition-all duration-200 ${
          readonly 
            ? 'cursor-default' 
            : 'cursor-pointer hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded'
        }`}
        onClick={() => handleStarClick(starValue)}
        onMouseEnter={() => handleStarHover(starValue)}
        disabled={readonly}
        aria-label={`Rate ${starValue} star${starValue !== 1 ? 's' : ''}`}
      >
        {isHalfFilled ? (
          <FaStarHalfAlt className="text-yellow-400" />
        ) : (
          <FaStar className={isFilled ? 'text-yellow-400' : 'text-gray-300'} />
        )}
      </button>
    );
  };

  const maxStars = 5;

  return (
    <div 
      className="flex items-center gap-1"
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-center">
        {Array.from({ length: maxStars }, (_, index) => 
          renderStar(index)
        )}
      </div>
      
      {showValue && (
        <span className="ml-2 text-sm text-gray-600 font-medium">
          {rating > 0 ? rating.toFixed(1) : 'No rating'}
        </span>
      )}
    </div>
  );
};

export default StarRating;