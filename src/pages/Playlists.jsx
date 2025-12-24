import React, { useState, useEffect } from 'react';
import { FaPlus, FaSearch, FaFilter } from 'react-icons/fa';
import PlaylistCard from '../components/PlaylistCard.jsx';
import PlaylistManager from '../components/PlaylistManager.jsx';
import PlaylistDetail from '../components/PlaylistDetail.jsx';
import { MusicService } from '../services/MusicService.js';

const Playlists = () => {
  const [userPlaylists, setUserPlaylists] = useState([]);
  const [publicPlaylists, setPublicPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPlaylist, setEditingPlaylist] = useState(null);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [activeTab, setActiveTab] = useState('my-playlists'); // 'my-playlists' or 'discover'

  // Mock current user
  const currentUser = { id: 'user_1', name: 'Current User' };

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    setLoading(true);
    try {
      // Load user's playlists
      const userPlaylistsData = MusicService.getUserPlaylists(currentUser.id);
      setUserPlaylists(userPlaylistsData);

      // Load public playlists
      const publicPlaylistsData = MusicService.getPublicPlaylists(20);
      setPublicPlaylists(publicPlaylistsData.filter(p => p.userId !== currentUser.id));
    } catch (error) {
      console.error('Error loading playlists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylist = () => {
    setShowCreateModal(true);
  };

  const handleEditPlaylist = (playlist) => {
    setEditingPlaylist(playlist);
  };

  const handleDeletePlaylist = async (playlistId) => {
    try {
      // In a real app, we'd have a deletePlaylist method
      // For now, we'll filter it out locally
      setUserPlaylists(prev => prev.filter(p => p.id !== playlistId));
      alert('Playlist deleted successfully!');
    } catch (error) {
      console.error('Error deleting playlist:', error);
      alert('Failed to delete playlist. Please try again.');
    }
  };

  const handleSharePlaylist = (playlist) => {
    const shareUrl = `${window.location.origin}/playlist/${playlist.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Playlist link copied to clipboard!');
    }).catch(() => {
      alert(`Share this playlist: ${shareUrl}`);
    });
  };

  const handlePlaylistSaved = (playlist) => {
    if (editingPlaylist) {
      // Update existing playlist
      setUserPlaylists(prev => 
        prev.map(p => p.id === playlist.id ? playlist : p)
      );
    } else {
      // Add new playlist
      setUserPlaylists(prev => [playlist, ...prev]);
    }
    loadPlaylists(); // Refresh to get updated data
  };

  const handlePlaylistClick = (playlist) => {
    setSelectedPlaylistId(playlist.id);
  };

  const filterPlaylists = (playlists) => {
    if (!searchQuery.trim()) return playlists;
    
    const query = searchQuery.toLowerCase();
    return playlists.filter(playlist =>
      playlist.title.toLowerCase().includes(query) ||
      playlist.description?.toLowerCase().includes(query)
    );
  };

  const filteredUserPlaylists = filterPlaylists(userPlaylists);
  const filteredPublicPlaylists = filterPlaylists(publicPlaylists);

  return (
    <main className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Playlists</h1>
            <p className="text-gray-600">Create, manage, and discover music playlists</p>
          </div>
          <button
            onClick={handleCreatePlaylist}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <FaPlus />
            Create Playlist
          </button>
        </div>
      </header>

      {/* Search and Tabs */}
      <div className="mb-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('my-playlists')}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'my-playlists'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Playlists ({userPlaylists.length})
          </button>
          <button
            onClick={() => setActiveTab('discover')}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'discover'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Discover ({publicPlaylists.length})
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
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
      ) : (
        <>
          {/* My Playlists Tab */}
          {activeTab === 'my-playlists' && (
            <section>
              {filteredUserPlaylists.length === 0 ? (
                <div className="text-center py-12">
                  {searchQuery ? (
                    <>
                      <h3 className="text-xl font-semibold text-gray-600 mb-2">
                        No playlists found
                      </h3>
                      <p className="text-gray-500 mb-4">
                        No playlists match your search "{searchQuery}"
                      </p>
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        Clear search
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="text-gray-400 text-6xl mb-4">🎵</div>
                      <h3 className="text-xl font-semibold text-gray-600 mb-2">
                        No playlists yet
                      </h3>
                      <p className="text-gray-500 mb-4">
                        Create your first playlist to get started!
                      </p>
                      <button
                        onClick={handleCreatePlaylist}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Create Playlist
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredUserPlaylists.map((playlist) => (
                    <PlaylistCard
                      key={playlist.id}
                      playlist={playlist}
                      onPlaylistClick={handlePlaylistClick}
                      onEditPlaylist={handleEditPlaylist}
                      onDeletePlaylist={handleDeletePlaylist}
                      onSharePlaylist={handleSharePlaylist}
                      showActions={true}
                      isOwner={true}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Discover Tab */}
          {activeTab === 'discover' && (
            <section>
              {filteredPublicPlaylists.length === 0 ? (
                <div className="text-center py-12">
                  {searchQuery ? (
                    <>
                      <h3 className="text-xl font-semibold text-gray-600 mb-2">
                        No public playlists found
                      </h3>
                      <p className="text-gray-500 mb-4">
                        No public playlists match your search "{searchQuery}"
                      </p>
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        Clear search
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="text-gray-400 text-6xl mb-4">🌍</div>
                      <h3 className="text-xl font-semibold text-gray-600 mb-2">
                        No public playlists available
                      </h3>
                      <p className="text-gray-500">
                        Be the first to create a public playlist for others to discover!
                      </p>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredPublicPlaylists.map((playlist) => (
                    <PlaylistCard
                      key={playlist.id}
                      playlist={playlist}
                      onPlaylistClick={handlePlaylistClick}
                      onSharePlaylist={handleSharePlaylist}
                      showActions={true}
                      isOwner={false}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}

      {/* Modals */}
      {showCreateModal && (
        <PlaylistManager
          mode="create"
          onClose={() => setShowCreateModal(false)}
          onPlaylistSaved={handlePlaylistSaved}
        />
      )}

      {editingPlaylist && (
        <PlaylistManager
          playlist={editingPlaylist}
          mode="edit"
          onClose={() => setEditingPlaylist(null)}
          onPlaylistSaved={handlePlaylistSaved}
        />
      )}

      {selectedPlaylistId && (
        <PlaylistDetail
          playlistId={selectedPlaylistId}
          onClose={() => setSelectedPlaylistId(null)}
          onEditPlaylist={handleEditPlaylist}
        />
      )}
    </main>
  );
};

export default Playlists;