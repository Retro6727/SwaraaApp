import React, { useState } from 'react';
import { FaPlay, FaEdit, FaTrash, FaShare, FaLock, FaUnlock, FaMusic, FaClock } from 'react-icons/fa';

const PlaylistCard = ({ 
  playlist, 
  onPlaylistClick, 
  onEditPlaylist, 
  onDeletePlaylist, 
  onSharePlaylist,
  showActions = true,
  isOwner = false 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  if (!playlist) return null;

  const {
    title = 'Untitled Playlist',
    description = '',
    coverUrl,
    tracks = [],
    isPublic = true,
    createdAt,
    updatedAt
  } = playlist;

  // Calculate total duration
  const totalDuration = tracks.reduce((sum, track) => sum + (track.duration || 0), 0);
  
  // Format duration
  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Default cover image
  const defaultCover = 'https://via.placeholder.com/300x300/e2e8f0/64748b?text=Playlist';
  const playlistCover = coverUrl || defaultCover;

  const handleCardClick = (e) => {
    // Don't trigger card click if clicking on action buttons
    if (e.target.closest('.action-btn')) {
      return;
    }
    if (onPlaylistClick) {
      onPlaylistClick(playlist);
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    if (onEditPlaylist) {
      onEditPlaylist(playlist);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDeletePlaylist) {
      const confirmed = window.confirm(`Are you sure you want to delete "${title}"?`);
      if (confirmed) {
        onDeletePlaylist(playlist.id);
      }
    }
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (onSharePlaylist) {
      onSharePlaylist(playlist);
    }
  };

  return (
    <div 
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
      aria-label={`Playlist: ${title}`}
    >
      {/* Playlist Cover */}
      <div className="relative overflow-hidden bg-gray-200 aspect-square">
        <img 
          src={playlistCover}
          alt={`${title} playlist cover`}
          className={`w-full h-full object-cover transition-all duration-300 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          loading="lazy"
          onError={(e) => {
            e.target.src = defaultCover;
          }}
        />
        
        {/* Privacy indicator */}
        <div className="absolute top-2 left-2">
          <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
            isPublic 
              ? 'bg-green-100 text-green-700' 
              : 'bg-gray-100 text-gray-700'
          }`}>
            {isPublic ? <FaUnlock /> : <FaLock />}
            {isPublic ? 'Public' : 'Private'}
          </span>
        </div>

        {/* Hover overlay with play button */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-300">
            <button
              className="action-btn bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 p-4 rounded-full transition-all duration-200 hover:scale-110"
              onClick={handleCardClick}
              title="Play Playlist"
              aria-label="Play playlist"
            >
              <FaPlay className="text-xl ml-1" />
            </button>
          </div>
        )}
      </div>

      {/* Playlist Information */}
      <div className="p-4">
        {/* Title and Description */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 truncate" title={title}>
            {title}
          </h3>
          {description && (
            <p className="text-sm text-gray-600 line-clamp-2 mt-1" title={description}>
              {description}
            </p>
          )}
        </div>

        {/* Playlist Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <FaMusic className="text-xs" />
              {tracks.length} track{tracks.length !== 1 ? 's' : ''}
            </span>
            {totalDuration > 0 && (
              <span className="flex items-center gap-1">
                <FaClock className="text-xs" />
                {formatDuration(totalDuration)}
              </span>
            )}
          </div>
        </div>

        {/* Dates */}
        <div className="text-xs text-gray-400 mb-3">
          {updatedAt && updatedAt !== createdAt ? (
            <span>Updated {formatDate(updatedAt)}</span>
          ) : (
            <span>Created {formatDate(createdAt)}</span>
          )}
        </div>

        {/* Action Buttons */}
        {showActions && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOwner && (
                <>
                  <button
                    className="action-btn p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    onClick={handleEdit}
                    title="Edit playlist"
                    aria-label="Edit playlist"
                  >
                    <FaEdit className="text-sm" />
                  </button>
                  <button
                    className="action-btn p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    onClick={handleDelete}
                    title="Delete playlist"
                    aria-label="Delete playlist"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                </>
              )}
              {isPublic && (
                <button
                  className="action-btn p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                  onClick={handleShare}
                  title="Share playlist"
                  aria-label="Share playlist"
                >
                  <FaShare className="text-sm" />
                </button>
              )}
            </div>
            
            {/* Track count badge */}
            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
              {tracks.length} songs
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaylistCard;