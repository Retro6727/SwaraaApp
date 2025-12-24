/**
 * Property-based tests for AlbumDetail component
 * Feature: music-platform-redesign, Property 2: Album detail navigation
 * Validates: Requirements 1.3
 */

import { render, screen, waitFor } from '@testing-library/react';
import AlbumDetail from '../AlbumDetail.jsx';
import { MusicService } from '../../services/MusicService.js';

// Mock MusicService
jest.mock('../../services/MusicService.js');

const mockAlbum = {
  id: 'album_1',
  title: 'Abbey Road',
  artist: 'The Beatles',
  coverUrl: 'https://example.com/abbey-road.jpg',
  releaseYear: 1969,
  genre: ['Rock', 'Pop'],
  averageRating: 4.8,
  totalRatings: 1247,
  tracks: [
    { id: 'track_1', title: 'Come Together', duration: 259, trackNumber: 1 },
    { id: 'track_2', title: 'Something', duration: 183, trackNumber: 2 },
    { id: 'track_3', title: 'Here Comes the Sun', duration: 185, trackNumber: 3 }
  ]
};

describe('AlbumDetail Component - Property Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    MusicService.getAlbumById.mockReturnValue(mockAlbum);
    MusicService.getAlbumReviews.mockReturnValue([]);
  });

  /**
   * Property 2: Album detail navigation
   * For any album clicked by a user, the system should display full album details
   * with track listing and interaction options
   */
  test('Property 2: displays full album details with track listing', async () => {
    const { unmount } = render(
      <AlbumDetail albumId="album_1" onClose={() => {}} />
    );

    await waitFor(() => {
      expect(MusicService.getAlbumById).toHaveBeenCalledWith('album_1');
    });

    // Verify album title and artist are displayed
    expect(screen.getByText('Abbey Road')).toBeInTheDocument();
    expect(screen.getByText('The Beatles')).toBeInTheDocument();

    // Verify track listing is displayed
    expect(screen.getByText('Come Together')).toBeInTheDocument();
    expect(screen.getByText('Something')).toBeInTheDocument();
    expect(screen.getByText('Here Comes the Sun')).toBeInTheDocument();

    // Verify interaction options are available
    expect(screen.getByText(/play album/i)).toBeInTheDocument();
    expect(screen.getByText(/add to playlist/i)).toBeInTheDocument();

    unmount();
  });

  test('Property 2: displays rating and review options', async () => {
    const { unmount } = render(
      <AlbumDetail albumId="album_1" onClose={() => {}} />
    );

    await waitFor(() => {
      expect(screen.getByText(/rate this album/i)).toBeInTheDocument();
    });

    // Verify rating interface is present
    expect(screen.getByText(/rate this album/i)).toBeInTheDocument();
    expect(screen.getByText(/write a review/i)).toBeInTheDocument();

    unmount();
  });
});