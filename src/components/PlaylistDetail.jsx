import React, { useState, useEffect } from 'react';
import { FaPlay, FaEdit, FaShare, FaTrash, FaClock, FaMusic, FaPlus, FaGripVertical } from 'react-icons/fa';
import { MusicService } from '../services/MusicService.js';

const PlaylistDetail = ({ 
  playlistId, 
  onClose, 
  onEditPlaylist, 
  onAddTracks 
}) => {
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tracks, setTracks] = useState([]);

  // Mock current user
  const currentUser = { id: 'user_1', name: 'Current User' };

  useEffect(() => {
    const loadPlaylistData = async () => {
      if (!playlistId) return;
      
      setLoading(true);
      try {
        // In a real app, we'd have a getPlaylistById method
        // For now, we'll get from user playlists
        const userPlaylists = MusicService.getUserPlaylists(currentUser.id);
        const foundPlaylist = userPlaylists.find(p => p.id === playlistId);
        
        if (foundPlaylist) {
          setPlaylist(foundPlaylist);
          
          // Load track details
          if (foundPlaylist.tracks && foundPlaylist.tracks.length > 0) {
            // In a real app, we'd fetch track details by IDs
            // For now, we'll use sample track data
            const trackDetails = foundPlaylist.tracks.map((trackId, index) => ({
              id: trackId,
              title: `Track ${index + 1}`,
              artist: 'Sample Artist',
              duration: Math.floor(Math.random() * 300) + 120, // 2-7 minutes
              albumTitle: 'Sample Album'
            }));
            setTracks(trackDetails);
          }
        }
      } catch (error) {
        console.error('Error loading playlist:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPlaylistData();
  }, [playlistId]);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getTotalDuration = () => {
    return tracks.reduce((sum, track) => sum + track.duration, 0);
  };

  const formatTotalDuration = () => {
    const total = getTotalDuration();
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const handleRemoveTrack = async (trackId) => {
    try {
      await MusicService.removeTrackFromPlaylist(currentUser.id, playlistId, trackId);
      setTracks(tracks.filter(track => track.id !== trackId));
      
      // Update playlist track count
      setPlaylist(prev => ({
        ...prev,
        tracks: prev.tracks.filter(id => id !== trackId)
      }));
    } catch (error) {
      console.error('Error removing track:', error);
      alert('Failed to remove track. Please try again.');
    }
  };

  const handlePlayPlaylist = () => {
    console.log('Playing playlist:', playlist.title);
    alert(`Playing "${playlist.title}" - ${tracks.length} tracks`);
  };

  const handleSharePlaylist = () => {
    const shareUrl = `${window.location.origin}/playlist/${playlistId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Playlist link copied to clipboard!');
    }).catch(() => {
      alert(`Share this playlist: ${shareUrl}`);
    });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="animate-pulse">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-64 h-64 bg-gray-300 rounded-lg"></div>
              <div className="flex-1 space-y-4">
                <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!playlist) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Playlist Not Found</h2>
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

  const isOwner = playlist.userId === currentUser.id;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Playlist Details</h1>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Playlist Info Section */}
          <div className="flex flex-col lg:flex-row gap-8 mb-8">
            {/* Playlist Cover */}
            <div className="lg:w-64 flex-shrink-0">
              <img
                src={playlist.coverUrl || 'https://via.placeholder.com/256x256/e2e8f0/64748b?text=Playlist'}
                alt={`${playlist.title} cover`}
                className="w-full aspect-square object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Playlist Details */}
            <div className="flex-1">
              <div className="mb-6">
                <h2 className="text-4xl font-bold text-gray-900 mb-2">{playlist.title}</h2>
                {playlist.description && (
                  <p className="text-lg text-gray-600 mb-4">{playlist.description}</p>
                )}
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FaMusic />
                    <span>{tracks.length} tracks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock />
                    <span>{formatTotalDuration()}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    playlist.isPublic 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {playlist.isPublic ? 'Public' : 'Private'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={handlePlayPlaylist}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <FaPlay />
                    Play Playlist
                  </button>
                  
                  {isOwner && (
                    <button
                      onClick={() => onEditPlaylist && onEditPlaylist(playlist)}
                      className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <FaEdit />
                      Edit
                    </button>
                  )}
                  
                  {playlist.isPublic && (
                    <button
                      onClick={handleSharePlaylist}
                      className="flex items-center gap-2 px-6 py-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                    >
                      <FaShare />
                      Share
                    </button>
                  )}
                  
                  {isOwner && (
                    <button
                      onClick={() => onAddTracks && onAddTracks(playlist)}
                      className="flex items-center gap-2 px-6 py-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                    >
                      <FaPlus />
                      Add Tracks
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Track Listing */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Tracks</h3>
              {isOwner && tracks.length > 0 && (
                <span className="text-sm text-gray-500">
                  Drag to reorder tracks
                </span>
              )}
            </div>

            {tracks.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <FaMusic className="text-4xl text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-600 mb-2">No tracks yet</h4>
                <p className="text-gray-500 mb-4">Start building your playlist by adding some tracks!</p>
                {isOwner && (
                  <button
                    onClick={() => onAddTracks && onAddTracks(playlist)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Tracks
                  </button>
                )}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 bg-gray-100 text-sm font-medium text-gray-600">
                  {isOwner && <div className="col-span-1"></div>}
                  <div className="col-span-1">#</div>
                  <div className="col-span-5">Title</div>
                  <div className="col-span-3">Artist</div>
                  <div className="col-span-2 text-right">Duration</div>
                  {isOwner && <div className="col-span-1"></div>}
                </div>
                
                {tracks.map((track, index) => (
                  <div
                    key={track.id}
                    className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200 hover:bg-gray-100 transition-colors group"
                  >
                    {isOwner && (
                      <div className="col-span-1 flex items-center">
                        <button className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600">
                          <FaGripVertical />
                        </button>
                      </div>
                    )}
                    <div className="col-span-1 text-gray-500">
                      {index + 1}
                    </div>
                    <div className="col-span-5">
                      <div className="flex items-center gap-3">
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <FaPlay className="text-blue-600 text-sm" />
                        </button>
                        <div>
                          <div className="font-medium">{track.title}</div>
                          {track.albumTitle && (
                            <div className="text-sm text-gray-500">{track.albumTitle}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-3 text-gray-600">
                      {track.artist}
                    </div>
                    <div className="col-span-2 text-right text-gray-500">
                      {formatDuration(track.duration)}
                    </div>
                    {isOwner && (
                      <div className="col-span-1 flex items-center justify-end">
                        <button
                          onClick={() => handleRemoveTrack(track.id)}
                          className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-all"
                          title="Remove track"
                        >
                          <FaTrash className="text-sm" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistDetail;