/**
 * Property-based tests for AlbumCard component
 * Feature: music-platform-redesign, Property 1: Album information completeness
 * Validates: Requirements 1.2
 */

import { render, screen } from '@testing-library/react';
import AlbumCard from '../AlbumCard.jsx';
import { Album } from '../../models/Music.js';

// Mock data generator for property-based testing
const generateRandomAlbum = () => {
  const titles = ['Abbey Road', 'Dark Side of the Moon', 'Thriller', 'Nevermind', 'Back to Black'];
  const artists = ['The Beatles', 'Pink Floyd', 'Michael Jackson', 'Nirvana', 'Amy Winehouse'];
  const genres = [['Rock'], ['Pop'], ['Jazz'], ['Electronic'], ['Hip Hop'], ['R&B']];
  const years = [1960, 1970, 1980, 1990, 2000, 2010, 2020];
  
  return {
    id: `album_${Math.random().toString(36).substr(2, 9)}`,
    title: titles[Math.floor(Math.random() * titles.length)],
    artist: artists[Math.floor(Math.random() * artists.length)],
    coverUrl: `https://example.com/cover_${Math.random().toString(36).substr(2, 5)}.jpg`,
    releaseYear: years[Math.floor(Math.random() * years.length)],
    genre: genres[Math.floor(Math.random() * genres.length)],
    averageRating: Math.round((Math.random() * 4 + 1) * 10) / 10, // 1.0 to 5.0
    totalRatings: Math.floor(Math.random() * 5000),
    tracks: []
  };
};

describe('AlbumCard Component - Property Tests', () => {
  /**
   * Property 1: Album information completeness
   * For any album displayed in the system, it should show album cover, 
   * artist name, album title, release year, and genre information
   */
  test('Property 1: Album information completeness - displays all required album information', () => {
    // Generate 100 random albums to test the property
    for (let i = 0; i < 100; i++) {
      const albumData = generateRandomAlbum();
      
      // Render the component
      const { unmount } = render(<AlbumCard album={albumData} />);
      
      // Verify all required information is displayed
      
      // 1. Album title should be displayed
      expect(screen.getByText(albumData.title)).toBeInTheDocument();
      
      // 2. Artist name should be displayed
      expect(screen.getByText(albumData.artist)).toBeInTheDocument();
      
      // 3. Release year should be displayed
      expect(screen.getByText(albumData.releaseYear.toString())).toBeInTheDocument();
      
      // 4. Genre information should be displayed
      const genreText = Array.isArray(albumData.genre) && albumData.genre.length > 0 
        ? albumData.genre.slice(0, 2).join(', ') 
        : 'Unknown Genre';
      expect(screen.getByText(genreText)).toBeInTheDocument();
      
      // 5. Album cover image should be present with correct alt text
      const albumImage = screen.getByAltText(`${albumData.title} album cover`);
      expect(albumImage).toBeInTheDocument();
      expect(albumImage).toHaveAttribute('src', albumData.coverUrl);
      
      // 6. Rating information should be displayed
      const ratingText = albumData.totalRatings > 0 
        ? `${albumData.averageRating.toFixed(1)} (${albumData.totalRatings})` 
        : 'No ratings';
      expect(screen.getByText(ratingText)).toBeInTheDocument();
      
      // Clean up for next iteration
      unmount();
    }
  });

  test('Property 1: Album information completeness - handles missing or invalid data gracefully', () => {
    // Test with various edge cases
    const edgeCases = [
      // Missing title
      { ...generateRandomAlbum(), title: '' },
      // Missing artist
      { ...generateRandomAlbum(), artist: '' },
      // Missing cover URL
      { ...generateRandomAlbum(), coverUrl: '' },
      // Missing genre
      { ...generateRandomAlbum(), genre: [] },
      // Invalid year
      { ...generateRandomAlbum(), releaseYear: null },
      // Zero ratings
      { ...generateRandomAlbum(), totalRatings: 0, averageRating: 0 },
    ];

    edgeCases.forEach((albumData) => {
      const { unmount } = render(<AlbumCard album={albumData} />);
      
      // Should still render without crashing
      expect(screen.getByRole('button')).toBeInTheDocument();
      
      // Should show fallback values for missing data
      if (!albumData.title) {
        expect(screen.getByText('Unknown Album')).toBeInTheDocument();
      }
      if (!albumData.artist) {
        expect(screen.getByText('Unknown Artist')).toBeInTheDocument();
      }
      if (!albumData.genre || albumData.genre.length === 0) {
        expect(screen.getByText('Unknown Genre')).toBeInTheDocument();
      }
      if (!albumData.releaseYear) {
        expect(screen.getByText('Unknown Year')).toBeInTheDocument();
      }
      if (albumData.totalRatings === 0) {
        expect(screen.getByText('No ratings')).toBeInTheDocument();
      }
      
      unmount();
    });
  });

  test('Property 1: Album information completeness - maintains accessibility standards', () => {
    // Test accessibility for multiple random albums
    for (let i = 0; i < 20; i++) {
      const albumData = generateRandomAlbum();
      const { unmount } = render(<AlbumCard album={albumData} />);
      
      // Should have proper ARIA labels
      const albumCard = screen.getByRole('button');
      expect(albumCard).toHaveAttribute('aria-label', `Album: ${albumData.title} by ${albumData.artist}`);
      
      // Image should have proper alt text
      const albumImage = screen.getByAltText(`${albumData.title} album cover`);
      expect(albumImage).toBeInTheDocument();
      
      // Should be keyboard accessible
      expect(albumCard).toHaveAttribute('tabIndex', '0');
      
      unmount();
    }
  });

  test('Property 1: Album information completeness - handles null album gracefully', () => {
    // Should not crash with null album
    const { container } = render(<AlbumCard album={null} />);
    expect(container.firstChild).toBeNull();
  });

  test('Property 1: Album information completeness - displays genre tags correctly', () => {
    // Test various genre configurations
    const genreTestCases = [
      { genre: ['Rock'] },
      { genre: ['Rock', 'Pop'] },
      { genre: ['Rock', 'Pop', 'Alternative'] }, // Should show only first 2
      { genre: [] },
      { genre: null },
      { genre: undefined }
    ];

    genreTestCases.forEach((testCase) => {
      const albumData = { ...generateRandomAlbum(), ...testCase };
      const { unmount } = render(<AlbumCard album={albumData} />);
      
      if (Array.isArray(albumData.genre) && albumData.genre.length > 0) {
        const expectedGenreText = albumData.genre.slice(0, 2).join(', ');
        expect(screen.getByText(expectedGenreText)).toBeInTheDocument();
      } else {
        expect(screen.getByText('Unknown Genre')).toBeInTheDocument();
      }
      
      unmount();
    });
  });
});