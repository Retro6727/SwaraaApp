import React, { useState } from 'react';
import { FaTimes, FaImage, FaLock, FaUnlock, FaTrash, FaGripVertical } from 'react-icons/fa';
import { MusicService } from '../services/MusicService.js';

const PlaylistManager = ({ 
  playlist = null, 
  onClose, 
  onPlaylistSaved,
  mode = 'create' // 'create' or 'edit'
}) => {
  const [title, setTitle] = useState(playlist?.title || '');
  const [description, setDescription] = useState(playlist?.description || '');
  const [coverUrl, setCoverUrl] = useState(playlist?.coverUrl || '');
  const [isPublic, setIsPublic] = useState(playlist?.isPublic ?? true);
  const [tracks, setTracks] = useState(playlist?.tracks || []);
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  // Mock current user
  const currentUser = { id: 'user_1', name: 'Current User' };

  const validateForm = () => {
    const newErrors = {};
    
    if (!title.trim()) {
      newErrors.title = 'Playlist title is required';
    } else if (title.length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }
    
    if (description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    setErrors({});

    try {
      if (mode === 'create') {
        // Create new playlist
        const newPlaylist = await MusicService.createPlaylist(
          currentUser.id,
          title.trim(),
          description.trim(),
          coverUrl.trim(),
          isPublic
        );

        // Add tracks if any
        if (tracks.length > 0) {
          for (const track of tracks) {
            await MusicService.addTrackToPlaylist(currentUser.id, newPlaylist.id, track.id);
          }
        }

        if (onPlaylistSaved) {
          onPlaylistSaved(newPlaylist);
        }
      } else {
        // Update existing playlist
        // In a real app, we'd have an updatePlaylist method
        // For now, we'll simulate it
        const updatedPlaylist = {
          ...playlist,
          title: title.trim(),
          description: description.trim(),
          coverUrl: coverUrl.trim(),
          isPublic,
          tracks,
          updatedAt: new Date().toISOString()
        };

        if (onPlaylistSaved) {
          onPlaylistSaved(updatedPlaylist);
        }
      }

      onClose();
    } catch (error) {
      console.error('Error saving playlist:', error);
      setErrors({ submit: 'Failed to save playlist. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveTrack = (trackId) => {
    setTracks(tracks.filter(track => track.id !== trackId));
  };

  const _handleReorderTrack = (fromIndex, toIndex) => {
    const newTracks = [...tracks];
    const [movedTrack] = newTracks.splice(fromIndex, 1);
    newTracks.splice(toIndex, 0, movedTrack);
    setTracks(newTracks);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {mode === 'create' ? 'Create New Playlist' : 'Edit Playlist'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Playlist Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="My Awesome Playlist"
              maxLength={100}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {title.length}/100 characters
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
              placeholder="Describe your playlist..."
              maxLength={500}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {description.length}/500 characters
            </p>
          </div>

          {/* Cover URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cover Image URL (Optional)
            </label>
            <div className="flex gap-3">
              <input
                type="url"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com/cover.jpg"
              />
              {coverUrl && (
                <img
                  src={coverUrl}
                  alt="Cover preview"
                  className="w-12 h-12 object-cover rounded"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
            </div>
          </div>

          {/* Privacy Setting */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Privacy
            </label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsPublic(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                  isPublic
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
                }`}
              >
                <FaUnlock />
                Public
              </button>
              <button
                type="button"
                onClick={() => setIsPublic(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                  !isPublic
                    ? 'border-gray-500 bg-gray-50 text-gray-700'
                    : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
                }`}
              >
                <FaLock />
                Private
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              {isPublic 
                ? 'Anyone can see and share this playlist' 
                : 'Only you can see this playlist'}
            </p>
          </div>

          {/* Track List */}
          {tracks.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tracks ({tracks.length})
              </label>
              <div className="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {tracks.map((track, index) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-3 p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
                  >
                    <button
                      type="button"
                      className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
                      title="Drag to reorder"
                    >
                      <FaGripVertical />
                    </button>
                    <span className="text-sm text-gray-500 w-6">{index + 1}</span>
                    <span className="flex-1 text-sm truncate">{track.title}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTrack(track.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      title="Remove track"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submit Error */}
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-600">{errors.submit}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {isSaving ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {mode === 'create' ? 'Creating...' : 'Saving...'}
                </span>
              ) : (
                mode === 'create' ? 'Create Playlist' : 'Save Changes'
              )}
            </button>
            
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlaylistManager;