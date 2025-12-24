import React, { useState } from 'react';
import { FaPlay, FaHeart, FaPlus, FaStar } from 'react-icons/fa';
import { useMusic } from '../contexts/MusicContext.jsx';

const AlbumCard = ({ album, onAlbumClick, onAddToPlaylist, onQuickRate, showQuickActions = true }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const { playAlbum } = useMusic();

  // Handle missing or invalid album data
  if (!album) {
    return null;
  }

  const {
    title = 'Unknown Album',
    artist = 'Unknown Artist',
    coverUrl,
    releaseYear,
    genre = [],
    averageRating = 0,
    totalRatings = 0
  } = album;

  // Fallback image for missing covers
  const defaultCover = 'https://via.placeholder.com/300x300/e2e8f0/64748b?text=No+Cover';
  const albumCover = coverUrl || defaultCover;

  // Format genre display
  const genreDisplay = Array.isArray(genre) && genre.length > 0 
    ? genre.slice(0, 2).join(', ') 
    : 'Unknown Genre';

  // Format rating display
  const ratingDisplay = totalRatings > 0 
    ? `${averageRating.toFixed(1)} (${totalRatings})` 
    : 'No ratings';

  const handleCardClick = (e) => {
    // Don't trigger card click if clicking on action buttons
    if (e.target.closest('.quick-action-btn')) {
      return;
    }
    if (onAlbumClick) {
      onAlbumClick(album);
    }
  };

  const handlePlayAlbum = (e) => {
    e.stopPropagation();
    playAlbum(album);
  };

  const handleAddToPlaylist = (e) => {
    e.stopPropagation();
    if (onAddToPlaylist) {
      onAddToPlaylist(album);
    }
  };

  const handleQuickRate = (rating) => {
    if (onQuickRate) {
      onQuickRate(album.id, rating);
    }
  };

  return (
    <article 
      className={`bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group ${
        isHovered ? 'transform -translate-y-1' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick(e);
        }
      }}
      aria-label={`Album: ${title} by ${artist}`}
    >
      {/* Album Cover */}
      <div className="relative overflow-hidden bg-gray-200 aspect-square">
        <img 
          src={albumCover}
          alt={`${title} album cover`}
          className={`w-full h-full object-cover transition-all duration-300 ${
            isHovered ? 'scale-110' : 'scale-100'
          } ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          onLoad={() => setIsImageLoaded(true)}
          onError={(e) => {
            e.target.src = defaultCover;
            setIsImageLoaded(true);
          }}
        />
        
        {/* Loading placeholder */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="text-gray-400 text-sm">Loading...</div>
          </div>
        )}

        {/* Hover overlay with quick actions */}
        {showQuickActions && isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center space-x-3 transition-opacity duration-300">
            <button
              className="quick-action-btn bg-green-500 bg-opacity-90 hover:bg-opacity-100 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
              onClick={handlePlayAlbum}
              title="Play Album"
              aria-label="Play album"
            >
              <FaPlay className="text-lg" />
            </button>
            <button
              className="quick-action-btn bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 p-3 rounded-full transition-all duration-200 hover:scale-110"
              onClick={handleAddToPlaylist}
              title="Add to Playlist"
              aria-label="Add to playlist"
            >
              <FaPlus className="text-lg" />
            </button>
          </div>
        )}

        {/* Genre tags */}
        {genre.length > 0 && (
          <div className="absolute top-2 left-2">
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              {genreDisplay}
            </span>
          </div>
        )}
      </div>

      {/* Album Information */}
      <div className="p-4">
        {/* Title and Artist */}
        <div className="mb-2">
          <h3 className="text-lg font-bold text-gray-900 truncate" title={title}>
            {title}
          </h3>
          <p className="text-gray-600 truncate" title={artist}>
            {artist}
          </p>
        </div>

        {/* Release Year and Rating */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">
            {releaseYear || 'Unknown Year'}
          </span>
          <div className="flex items-center space-x-1">
            <FaStar className="text-yellow-400 text-sm" />
            <span className="text-sm text-gray-600" title={`Average rating: ${ratingDisplay}`}>
              {ratingDisplay}
            </span>
          </div>
        </div>

        {/* Quick Rating (if enabled) */}
        {showQuickActions && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Quick Rate:</span>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  className="quick-action-btn text-gray-300 hover:text-yellow-400 transition-colors duration-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQuickRate(rating);
                  }}
                  title={`Rate ${rating} stars`}
                  aria-label={`Rate ${rating} stars`}
                >
                  <FaStar className="text-sm" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default AlbumCard;