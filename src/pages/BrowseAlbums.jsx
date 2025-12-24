import React, { useState } from 'react';
import AlbumBrowser from '../components/AlbumBrowser.jsx';
import AlbumDetail from '../components/AlbumDetail.jsx';

const BrowseAlbums = () => {
  const [selectedAlbumId, setSelectedAlbumId] = useState(null);

  const handleAlbumClick = (album) => {
    console.log('Album clicked:', album);
    setSelectedAlbumId(album.id);
  };

  const handleAddToPlaylist = (album) => {
    console.log('Add to playlist:', album);
    // TODO: Open playlist selection modal
    alert(`Added "${album.title}" to playlist!`);
  };

  const handleQuickRate = (albumId, rating) => {
    console.log('Quick rate:', albumId, rating);
    // TODO: Submit rating to service
    alert(`Rated album ${rating} stars!`);
  };

  return (
    <main className="max-w-7xl mx-auto p-6">
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Browse Albums</h1>
        <p className="text-gray-600">
          Discover your next favorite album from our extensive music collection
        </p>
      </header>

      {/* Album Browser */}
      <AlbumBrowser
        onAlbumClick={handleAlbumClick}
        onAddToPlaylist={handleAddToPlaylist}
        onQuickRate={handleQuickRate}
        initialView="grid"
      />

      {/* Album Detail Modal */}
      {selectedAlbumId && (
        <AlbumDetail
          albumId={selectedAlbumId}
          onClose={() => setSelectedAlbumId(null)}
          onAddToPlaylist={handleAddToPlaylist}
        />
      )}
    </main>
  );
};

export default BrowseAlbums;