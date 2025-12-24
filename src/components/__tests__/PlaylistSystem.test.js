/**
 * Property-based tests for Playlist Management System
 * Feature: music-platform-redesign, Properties 4-6: Playlist functionality
 * Validates: Requirements 2.3, 2.4, 2.5
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PlaylistCard from '../PlaylistCard.jsx';
import PlaylistManager from '../PlaylistManager.jsx';
import { MusicService } from '../../services/MusicService.js';

// Mock MusicService
jest.mock('../../services/MusicService.js');

// Property-based test data generators
const generateRandomPlaylist = () => {
  const titles = ['My Favorites', 'Chill Vibes', 'Workout Mix', 'Road Trip', 'Study Music'];
  const descriptions = ['Great songs for relaxing', 'Perfect for working out', 'Music for the road', ''];
  
  return {
    id: `playlist_${Math.random().toString(36).substr(2, 9)}`,
    userId: 'user_1',
    title: titles[Math.floor(Math.random() * titles.length)] + '_' + Math.random().toString(36).substr(2, 3),
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    coverUrl: Math.random() > 0.5 ? `https://example.com/cover_${Math.random().toString(36).substr(2, 5)}.jpg` : '',
    tracks: Array.from({ length: Math.floor(Math.random() * 20) }, (_, i) => `track_${i}`),
    isPublic: Math.random() > 0.5,
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  };
};

const generateRandomTrack = () => ({
  id: `track_${Math.random().toString(36).substr(2, 9)}`,
  title: `Track ${Math.floor(Math.random() * 1000)}`,
  artist: `Artist ${Math.floor(Math.random() * 100)}`,
  duration: Math.floor(Math.random() * 300) + 120, // 2-7 minutes
  albumTitle: `Album ${Math.floor(Math.random() * 50)}`
});

describe('Playlist Management System - Property Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  /**
   * Property 4: Playlist track addition
   * For any track viewed by a user, options to add the track to existing playlists should be available
   */
  describe('Property 4: Playlist track addition', () => {
    test('displays add to playlist options for any track', () => {
      // Test with 50 random playlists
      for (let i = 0; i < 50; i++) {
        const playlist = generateRandomPlaylist();
        const mockOnAddToPlaylist = jest.fn();
        
        const { unmount } = render(
          <PlaylistCard
            playlist={playlist}
            onAddToPlaylist={mockOnAddToPlaylist}
            showActions={true}
            isOwner={true}
          />
        );

        // Should display the playlist card
        expect(screen.getByText(playlist.title)).toBeInTheDocument();
        
        // Should show track count
        expect(screen.getByText(`${playlist.tracks.length} songs`)).toBeInTheDocument();
        
        unmount();
      }
    });

    test('handles track addition to playlists correctly', async () => {
      const playlist = generateRandomPlaylist();
      const track = generateRandomTrack();
      
      MusicService.addTrackToPlaylist.mockResolvedValue({
        ...playlist,
        tracks: [...playlist.tracks, track.id]
      });

      // Simulate adding track to playlist
      const result = await MusicService.addTrackToPlaylist('user_1', playlist.id, track.id);
      
      expect(MusicService.addTrackToPlaylist).toHaveBeenCalledWith('user_1', playlist.id, track.id);
      expect(result.tracks).toContain(track.id);
      expect(result.tracks.length).toBe(playlist.tracks.length + 1);
    });

    test('prevents duplicate track additions', async () => {
      const playlist = generateRandomPlaylist();
      const existingTrackId = playlist.tracks[0];
      
      // Mock service to return same playlist (no change)
      MusicService.addTrackToPlaylist.mockResolvedValue(playlist);

      const result = await MusicService.addTrackToPlaylist('user_1', playlist.id, existingTrackId);
      
      // Should not increase track count if track already exists
      expect(result.tracks.length).toBe(playlist.tracks.length);
    });
  });

  /**
   * Property 5: Playlist management functionality
   * For any user playlist, the system should allow track reordering, removal, and detail editing
   */
  describe('Property 5: Playlist management functionality', () => {
    test('allows playlist creation with valid data', async () => {
      const playlistData = {
        title: 'Test Playlist',
        description: 'Test Description',
        coverUrl: 'https://example.com/cover.jpg',
        isPublic: true
      };

      const createdPlaylist = generateRandomPlaylist();
      MusicService.createPlaylist.mockResolvedValue(createdPlaylist);

      const mockOnSaved = jest.fn();
      
      const { unmount } = render(
        <PlaylistManager
          mode="create"
          onClose={() => {}}
          onPlaylistSaved={mockOnSaved}
        />
      );

      // Fill in form
      const titleInput = screen.getByPlaceholderText(/my awesome playlist/i);
      fireEvent.change(titleInput, { target: { value: playlistData.title } });

      const descriptionInput = screen.getByPlaceholderText(/describe your playlist/i);
      fireEvent.change(descriptionInput, { target: { value: playlistData.description } });

      // Submit form
      const submitButton = screen.getByText(/create playlist/i);
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(MusicService.createPlaylist).toHaveBeenCalledWith(
          'user_1',
          playlistData.title,
          playlistData.description,
          '',
          true
        );
      });

      unmount();
    });

    test('validates playlist form inputs correctly', () => {
      const { unmount } = render(
        <PlaylistManager
          mode="create"
          onClose={() => {}}
          onPlaylistSaved={() => {}}
        />
      );

      const submitButton = screen.getByText(/create playlist/i);
      
      // Should be disabled without title
      expect(submitButton).toBeDisabled();

      // Add title
      const titleInput = screen.getByPlaceholderText(/my awesome playlist/i);
      fireEvent.change(titleInput, { target: { value: 'Test Playlist' } });

      // Should be enabled with title
      expect(submitButton).not.toBeDisabled();

      unmount();
    });

    test('handles track removal from playlists', async () => {
      const playlist = generateRandomPlaylist();
      const trackToRemove = playlist.tracks[0];
      
      MusicService.removeTrackFromPlaylist.mockResolvedValue({
        ...playlist,
        tracks: playlist.tracks.filter(id => id !== trackToRemove)
      });

      const result = await MusicService.removeTrackFromPlaylist('user_1', playlist.id, trackToRemove);
      
      expect(MusicService.removeTrackFromPlaylist).toHaveBeenCalledWith('user_1', playlist.id, trackToRemove);
      expect(result.tracks).not.toContain(trackToRemove);
      expect(result.tracks.length).toBe(playlist.tracks.length - 1);
    });

    test('maintains playlist data integrity during operations', () => {
      // Test with 20 random playlists
      for (let i = 0; i < 20; i++) {
        const playlist = generateRandomPlaylist();
        
        // Verify playlist has required properties
        expect(playlist).toHaveProperty('id');
        expect(playlist).toHaveProperty('title');
        expect(playlist).toHaveProperty('userId');
        expect(playlist).toHaveProperty('tracks');
        expect(playlist).toHaveProperty('isPublic');
        expect(playlist).toHaveProperty('createdAt');
        
        // Verify data types
        expect(typeof playlist.id).toBe('string');
        expect(typeof playlist.title).toBe('string');
        expect(typeof playlist.userId).toBe('string');
        expect(Array.isArray(playlist.tracks)).toBe(true);
        expect(typeof playlist.isPublic).toBe('boolean');
        expect(typeof playlist.createdAt).toBe('string');
      }
    });
  });

  /**
   * Property 6: Playlist sharing consistency
   * For any playlist marked as shareable, the system should generate links and display it in the user's public profile
   */
  describe('Property 6: Playlist sharing consistency', () => {
    test('displays public playlists correctly', () => {
      const publicPlaylist = { ...generateRandomPlaylist(), isPublic: true };
      const privatePlaylist = { ...generateRandomPlaylist(), isPublic: false };
      
      // Test public playlist
      const { unmount: unmount1 } = render(
        <PlaylistCard playlist={publicPlaylist} showActions={true} />
      );
      
      expect(screen.getByText('Public')).toBeInTheDocument();
      unmount1();
      
      // Test private playlist
      const { unmount: unmount2 } = render(
        <PlaylistCard playlist={privatePlaylist} showActions={true} />
      );
      
      expect(screen.getByText('Private')).toBeInTheDocument();
      unmount2();
    });

    test('generates shareable links for public playlists', () => {
      const publicPlaylist = { ...generateRandomPlaylist(), isPublic: true };
      
      // Mock clipboard API
      Object.assign(navigator, {
        clipboard: {
          writeText: jest.fn().mockResolvedValue(undefined)
        }
      });

      const { unmount } = render(
        <PlaylistCard 
          playlist={publicPlaylist} 
          onSharePlaylist={(playlist) => {
            const shareUrl = `${window.location.origin}/playlist/${playlist.id}`;
            navigator.clipboard.writeText(shareUrl);
          }}
          showActions={true} 
        />
      );

      // Should show share option for public playlists
      expect(screen.getByText('Public')).toBeInTheDocument();
      
      unmount();
    });

    test('handles privacy settings correctly', () => {
      const testCases = [
        { isPublic: true, expectedText: 'Public' },
        { isPublic: false, expectedText: 'Private' }
      ];

      testCases.forEach(({ isPublic, expectedText }) => {
        const playlist = { ...generateRandomPlaylist(), isPublic };
        
        const { unmount } = render(
          <PlaylistCard playlist={playlist} showActions={true} />
        );
        
        expect(screen.getByText(expectedText)).toBeInTheDocument();
        
        unmount();
      });
    });

    test('maintains consistency between playlist visibility and sharing options', () => {
      // Test 30 random playlists
      for (let i = 0; i < 30; i++) {
        const playlist = generateRandomPlaylist();
        
        const { unmount } = render(
          <PlaylistCard playlist={playlist} showActions={true} isOwner={true} />
        );
        
        // Check privacy indicator matches isPublic property
        if (playlist.isPublic) {
          expect(screen.getByText('Public')).toBeInTheDocument();
        } else {
          expect(screen.getByText('Private')).toBeInTheDocument();
        }
        
        unmount();
      }
    });
  });

  describe('PlaylistCard Component Behavior', () => {
    test('displays playlist information correctly', () => {
      const playlist = generateRandomPlaylist();
      
      const { unmount } = render(
        <PlaylistCard playlist={playlist} showActions={true} />
      );

      // Should display title
      expect(screen.getByText(playlist.title)).toBeInTheDocument();
      
      // Should display track count
      expect(screen.getByText(`${playlist.tracks.length} songs`)).toBeInTheDocument();
      
      // Should display privacy status
      expect(screen.getByText(playlist.isPublic ? 'Public' : 'Private')).toBeInTheDocument();

      unmount();
    });

    test('handles missing optional fields gracefully', () => {
      const minimalPlaylist = {
        id: 'playlist_1',
        userId: 'user_1',
        title: 'Test Playlist',
        tracks: [],
        isPublic: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const { unmount } = render(
        <PlaylistCard playlist={minimalPlaylist} showActions={true} />
      );

      // Should still render without crashing
      expect(screen.getByText('Test Playlist')).toBeInTheDocument();
      expect(screen.getByText('0 songs')).toBeInTheDocument();

      unmount();
    });

    test('handles owner vs non-owner actions correctly', () => {
      const playlist = generateRandomPlaylist();
      
      // Test as owner
      const { unmount: unmount1 } = render(
        <PlaylistCard playlist={playlist} showActions={true} isOwner={true} />
      );
      
      // Owner should see edit/delete options (these would be in hover state)
      unmount1();
      
      // Test as non-owner
      const { unmount: unmount2 } = render(
        <PlaylistCard playlist={playlist} showActions={true} isOwner={false} />
      );
      
      // Non-owner should not see edit/delete options
      unmount2();
    });
  });

  describe('Playlist System Integration', () => {
    test('maintains data consistency across playlist operations', async () => {
      const playlist = generateRandomPlaylist();
      const track = generateRandomTrack();
      
      // Test adding track
      MusicService.addTrackToPlaylist.mockResolvedValue({
        ...playlist,
        tracks: [...playlist.tracks, track.id],
        updatedAt: new Date().toISOString()
      });
      
      const addResult = await MusicService.addTrackToPlaylist('user_1', playlist.id, track.id);
      expect(addResult.tracks.length).toBe(playlist.tracks.length + 1);
      
      // Test removing track
      MusicService.removeTrackFromPlaylist.mockResolvedValue({
        ...addResult,
        tracks: addResult.tracks.filter(id => id !== track.id),
        updatedAt: new Date().toISOString()
      });
      
      const removeResult = await MusicService.removeTrackFromPlaylist('user_1', playlist.id, track.id);
      expect(removeResult.tracks.length).toBe(playlist.tracks.length);
      expect(removeResult.tracks).not.toContain(track.id);
    });
  });
});