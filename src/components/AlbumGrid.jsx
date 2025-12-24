import React from 'react';
import AlbumCard from './AlbumCard.jsx';

const AlbumGrid = ({ 
  albums = [], 
  onAlbumClick, 
  onAddToPlaylist, 
  onQuickRate,
  loading = false,
  emptyMessage = "No albums found",
  className = ""
}) => {
  // Loading state
  if (loading) {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 ${className}`}>
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="bg-gray-200 rounded-lg overflow-hidden animate-pulse">
            <div className="aspect-square bg-gray-300"></div>
            <div className="p-4 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
              <div className="h-3 bg-gray-300 rounded w-1/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state
  if (!albums || albums.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
        <div className="text-gray-400 text-6xl mb-4">🎵</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No Albums Found</h3>
        <p className="text-gray-500 text-center max-w-md">
          {emptyMessage}
        </p>
      </div>
    );
  }

  // Album grid
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 ${className}`}>
      {albums.map((album) => (
        <AlbumCard
          key={album.id}
          album={album}
          onAlbumClick={onAlbumClick}
          onAddToPlaylist={onAddToPlaylist}
          onQuickRate={onQuickRate}
          showQuickActions={true}
        />
      ))}
    </div>
  );
};

export default AlbumGrid;