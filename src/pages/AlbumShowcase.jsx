import React, { useState, useEffect } from 'react';
import AlbumGrid from '../components/AlbumGrid.jsx';
import AlbumDetail from '../components/AlbumDetail.jsx';
import { getSampleAlbums, getFeaturedAlbums, getNewReleases } from '../data/sampleMusic.js';

const AlbumShowcase = () => {
  const [albums, setAlbums] = useState([]);
  const [featuredAlbums, setFeaturedAlbums] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlbumId, setSelectedAlbumId] = useState(null);

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      setAlbums(getSampleAlbums());
      setFeaturedAlbums(getFeaturedAlbums(4));
      setNewReleases(getNewReleases(4));
      setLoading(false);
    }, 1000);
  }, []);

  const handleAlbumClick = (album) => {
    console.log('Album clicked:', album);
    setSelectedAlbumId(album.id);
  };

  const handleAddToPlaylist = (album) => {
    console.log('Add to playlist:', album);
    alert(`Added "${album.title}" to playlist!`);
  };

  const handleQuickRate = (albumId, rating) => {
    console.log('Quick rate:', albumId, rating);
    alert(`Rated album ${rating} stars!`);
  };

  return (
    <main className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Albums
        </h1>
        <p className="text-gray-600">Discover, rate, and share your favorite albums</p>
      </header>

      {/* Featured Albums Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Albums</h2>
          <button className="text-blue-600 hover:text-blue-800 font-medium">
            View All →
          </button>
        </div>
        <AlbumGrid
          albums={featuredAlbums}
          onAlbumClick={handleAlbumClick}
          onAddToPlaylist={handleAddToPlaylist}
          onQuickRate={handleQuickRate}
          loading={loading}
          emptyMessage="No featured albums available"
          className="mb-8"
        />
      </section>

      {/* New Releases Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">New Releases</h2>
          <button className="text-blue-600 hover:text-blue-800 font-medium">
            View All →
          </button>
        </div>
        <AlbumGrid
          albums={newReleases}
          onAlbumClick={handleAlbumClick}
          onAddToPlaylist={handleAddToPlaylist}
          onQuickRate={handleQuickRate}
          loading={loading}
          emptyMessage="No new releases available"
          className="mb-8"
        />
      </section>

      {/* All Albums Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Albums</h2>
          <div className="flex items-center space-x-4">
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option value="">All Genres</option>
              <option value="rock">Rock</option>
              <option value="pop">Pop</option>
              <option value="jazz">Jazz</option>
              <option value="electronic">Electronic</option>
              <option value="hip-hop">Hip Hop</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option value="rating">Sort by Rating</option>
              <option value="year">Sort by Year</option>
              <option value="title">Sort by Title</option>
              <option value="artist">Sort by Artist</option>
            </select>
          </div>
        </div>
        <AlbumGrid
          albums={albums}
          onAlbumClick={handleAlbumClick}
          onAddToPlaylist={handleAddToPlaylist}
          onQuickRate={handleQuickRate}
          loading={loading}
          emptyMessage="No albums found. Try adjusting your filters."
        />
      </section>

      {/* Stats Section */}
      <section className="mt-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Music Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{albums.length}</div>
            <div className="text-gray-600">Albums</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {albums.reduce((sum, album) => sum + (album.tracks?.length || 0), 0)}
            </div>
            <div className="text-gray-600">Tracks</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">
              {albums.reduce((sum, album) => sum + album.totalRatings, 0)}
            </div>
            <div className="text-gray-600">Total Ratings</div>
          </div>
        </div>
      </section>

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

export default AlbumShowcase;