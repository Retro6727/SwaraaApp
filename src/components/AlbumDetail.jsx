import React, { useState, useEffect } from 'react';
import { FaPlay, FaHeart, FaPlus, FaStar, FaShare, FaClock, FaUser, FaCalendar, FaMusic } from 'react-icons/fa';
import { MusicService } from '../services/MusicService.js';

const AlbumDetail = ({ albumId, onClose, onAddToPlaylist }) => {
  const [album, setAlbum] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);

  // Mock current user (in real app, this would come from auth context)
  const currentUser = { id: 'user_1', name: 'Current User' };

  // Load album data and reviews
  useEffect(() => {
    const loadAlbumData = async () => {
      if (!albumId) return;
      
      setLoading(true);
      try {
        // Load album details
        const albumData = MusicService.getAlbumById(albumId);
        if (albumData) {
          setAlbum(albumData);
          
          // Load reviews
          const albumReviews = MusicService.getAlbumReviews(albumId);
          setReviews(albumReviews);
          
          // Check if user has already rated this album
          const existingReview = albumReviews.find(review => review.userId === currentUser.id);
          if (existingReview) {
            setUserRating(existingReview.rating);
          }
        }
      } catch (error) {
        console.error('Error loading album data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAlbumData();
  }, [albumId]);

  // Handle user rating
  const handleRating = async (rating) => {
    try {
      const result = await MusicService.rateAlbum(albumId, currentUser.id, rating);
      if (result.success) {
        setUserRating(rating);
        
        // Update album data with new rating
        setAlbum(prev => ({
          ...prev,
          averageRating: result.averageRating,
          totalRatings: result.totalRatings
        }));
        
        // Refresh reviews to show updated rating
        const updatedReviews = MusicService.getAlbumReviews(albumId);
        setReviews(updatedReviews);
      }
    } catch (error) {
      console.error('Error rating album:', error);
      alert('Failed to submit rating. Please try again.');
    }
  };

  // Handle review submission
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!userRating) {
      alert('Please provide a rating before submitting a review.');
      return;
    }

    setSubmittingReview(true);
    try {
      await MusicService.addAlbumReview(
        albumId,
        currentUser.id,
        currentUser.name,
        userRating,
        reviewText
      );

      // Refresh reviews and album data
      const updatedReviews = MusicService.getAlbumReviews(albumId);
      setReviews(updatedReviews);
      
      const updatedAlbum = MusicService.getAlbumById(albumId);
      setAlbum(updatedAlbum);

      // Reset form
      setReviewText('');
      setShowReviewForm(false);
      
      alert('Review submitted successfully!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setSubmittingReview(false);
    }
  };

  // Format track duration
  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Calculate total album duration
  const getTotalDuration = () => {
    if (!album?.tracks) return 0;
    return album.tracks.reduce((total, track) => total + (track.duration || 0), 0);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="animate-pulse">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-80 h-80 bg-gray-300 rounded-lg"></div>
              <div className="flex-1 space-y-4">
                <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                <div className="space-y-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-4 bg-gray-300 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!album) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Album Not Found</h2>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Album Details</h1>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Album Info Section */}
          <div className="flex flex-col lg:flex-row gap-8 mb-8">
            {/* Album Cover */}
            <div className="lg:w-80 flex-shrink-0">
              <img
                src={album.coverUrl || 'https://via.placeholder.com/320x320/e2e8f0/64748b?text=No+Cover'}
                alt={`${album.title} cover`}
                className="w-full aspect-square object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Album Details */}
            <div className="flex-1">
              <div className="mb-6">
                <h2 className="text-4xl font-bold text-gray-900 mb-2">{album.title}</h2>
                <p className="text-2xl text-gray-600 mb-4">{album.artist}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FaCalendar />
                    <span>{album.releaseYear}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaMusic />
                    <span>{album.tracks?.length || 0} tracks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock />
                    <span>{formatDuration(getTotalDuration())}</span>
                  </div>
                </div>

                {/* Genre Tags */}
                {album.genre && album.genre.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {album.genre.map((g, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                )}

                {/* Rating Display */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={`text-lg ${
                            star <= (album.averageRating || 0)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-semibold">
                      {album.averageRating?.toFixed(1) || 'N/A'}
                    </span>
                    <span className="text-gray-500">
                      ({album.totalRatings || 0} ratings)
                    </span>
                  </div>
                </div>

                {/* User Rating */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Rate this album:</h3>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => handleRating(star)}
                        className="text-2xl transition-colors hover:scale-110"
                      >
                        <FaStar
                          className={
                            star <= (hoverRating || userRating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }
                        />
                      </button>
                    ))}
                    {userRating > 0 && (
                      <span className="ml-2 text-sm text-gray-600">
                        You rated: {userRating} stars
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <FaPlay />
                    Play Album
                  </button>
                  <button
                    onClick={() => onAddToPlaylist && onAddToPlaylist(album)}
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <FaPlus />
                    Add to Playlist
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <FaHeart />
                    Favorite
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <FaShare />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Track Listing */}
          {album.tracks && album.tracks.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Track Listing</h3>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 bg-gray-100 text-sm font-medium text-gray-600">
                  <div className="col-span-1">#</div>
                  <div className="col-span-8">Title</div>
                  <div className="col-span-3 text-right">Duration</div>
                </div>
                {album.tracks.map((track, index) => (
                  <div
                    key={track.id || index}
                    className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200 hover:bg-gray-100 transition-colors group"
                  >
                    <div className="col-span-1 text-gray-500">
                      {track.trackNumber || index + 1}
                    </div>
                    <div className="col-span-8">
                      <div className="flex items-center gap-3">
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <FaPlay className="text-blue-600" />
                        </button>
                        <span className="font-medium">{track.title}</span>
                      </div>
                    </div>
                    <div className="col-span-3 text-right text-gray-500">
                      {formatDuration(track.duration || 0)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Reviews ({reviews.length})</h3>
              {!showReviewForm && (
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Write a Review
                </button>
              )}
            </div>

            {/* Review Form */}
            {showReviewForm && (
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h4 className="text-lg font-semibold mb-4">Write Your Review</h4>
                <form onSubmit={handleReviewSubmit}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Rating: {userRating > 0 ? `${userRating} stars` : 'Please rate first'}
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setUserRating(star)}
                          className="text-xl"
                        >
                          <FaStar
                            className={
                              star <= userRating ? 'text-yellow-400' : 'text-gray-300'
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Review Text (Optional)
                    </label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Share your thoughts about this album..."
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={submittingReview || !userRating}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {submittingReview ? 'Submitting...' : 'Submit Review'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowReviewForm(false);
                        setReviewText('');
                      }}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FaUser className="text-4xl mx-auto mb-2 opacity-50" />
                  <p>No reviews yet. Be the first to review this album!</p>
                </div>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="bg-white border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-semibold text-gray-900">{review.userName}</h5>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <FaStar
                                key={star}
                                className={`text-sm ${
                                  star <= review.rating
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">
                            {review.rating} stars
                          </span>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(review.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    {review.reviewText && (
                      <p className="text-gray-700 leading-relaxed">{review.reviewText}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlbumDetail;