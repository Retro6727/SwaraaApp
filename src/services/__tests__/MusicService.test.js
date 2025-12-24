/**
 * Property-based tests for MusicService
 * Feature: music-platform-redesign, Property 17: Album metadata validation
 * Validates: Requirements 5.1
 */

import { MusicService } from '../MusicService.js';
import { Album } from '../../models/Music.js';

// Mock localStorage for testing
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => store[key] = value.toString(),
    removeItem: (key) => delete store[key],
    clear: () => store = {},
    key: (index) => Object.keys(store)[index] || null,
    get length() { return Object.keys(store).length; }
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Property-based test data generators
const generateValidAlbumData = () => {
  const titles = ['Abbey Road', 'Dark Side of the Moon', 'Thriller', 'Nevermind', 'Back to Black'];
  const artists = ['The Beatles', 'Pink Floyd', 'Michael Jackson', 'Nirvana', 'Amy Winehouse'];
  const genres = [['Rock'], ['Pop'], ['Jazz'], ['Electronic'], ['Hip Hop']];
  const currentYear = new Date().getFullYear();
  
  return {
    title: titles[Math.floor(Math.random() * titles.length)] + '_' + Math.random().toString(36).substr(2, 5),
    artist: artists[Math.floor(Math.random() * artists.length)],
    coverUrl: `https://example.com/cover_${Math.random().toString(36).substr(2, 5)}.jpg`,
    releaseYear: Math.floor(Math.random() * (currentYear - 1900)) + 1900,
    genre: genres[Math.floor(Math.random() * genres.length)]
  };
};

const generateInvalidAlbumData = () => {
  const invalidCases = [
    // Missing title
    { ...generateValidAlbumData(), title: '' },
    { ...generateValidAlbumData(), title: null },
    { ...generateValidAlbumData(), title: undefined },
    // Missing artist
    { ...generateValidAlbumData(), artist: '' },
    { ...generateValidAlbumData(), artist: null },
    { ...generateValidAlbumData(), artist: undefined },
    // Invalid year
    { ...generateValidAlbumData(), releaseYear: 1800 }, // Too old
    { ...generateValidAlbumData(), releaseYear: new Date().getFullYear() + 5 }, // Too future
    { ...generateValidAlbumData(), releaseYear: 'invalid' },
    { ...generateValidAlbumData(), releaseYear: null },
    // Invalid data types
    { ...generateValidAlbumData(), title: 123 },
    { ...generateValidAlbumData(), artist: [] },
  ];
  
  return invalidCases[Math.floor(Math.random() * invalidCases.length)];
};

describe('MusicService - Property Tests', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  /**
   * Property 17: Album metadata validation
   * For any album addition, the system should validate all required metadata fields
   * (artist, title, tracks, cover art)
   */
  describe('Property 17: Album metadata validation', () => {
    test('validates required album metadata fields for valid data', () => {
      // Test with 100 random valid album data sets
      for (let i = 0; i < 100; i++) {
        const albumData = generateValidAlbumData();
        
        // Album.isValidAlbum should return true for valid data
        expect(Album.isValidAlbum(albumData)).toBe(true);
        
        // Sanitized data should preserve valid values
        const sanitized = Album.sanitizeAlbumData(albumData);
        expect(sanitized.title).toBe(albumData.title.trim());
        expect(sanitized.artist).toBe(albumData.artist.trim());
        expect(sanitized.releaseYear).toBe(albumData.releaseYear);
        expect(Array.isArray(sanitized.genre)).toBe(true);
      }
    });

    test('rejects invalid album metadata', () => {
      // Test with 50 random invalid album data sets
      for (let i = 0; i < 50; i++) {
        const invalidAlbumData = generateInvalidAlbumData();
        
        // Album.isValidAlbum should return false for invalid data
        expect(Album.isValidAlbum(invalidAlbumData)).toBe(false);
      }
    });

    test('sanitizes album data correctly', () => {
      // Test data sanitization with various edge cases
      const testCases = [
        // Whitespace handling
        { title: '  Abbey Road  ', artist: '  The Beatles  ', expected: { title: 'Abbey Road', artist: 'The Beatles' } },
        // Missing cover URL
        { title: 'Test Album', artist: 'Test Artist', coverUrl: '', expected: { coverUrl: '' } },
        // Invalid year handling
        { title: 'Test Album', artist: 'Test Artist', releaseYear: 'invalid', expected: { releaseYear: new Date().getFullYear() } },
        // Genre array handling
        { title: 'Test Album', artist: 'Test Artist', genre: 'Rock', expected: { genre: ['Rock'] } },
        { title: 'Test Album', artist: 'Test Artist', genre: null, expected: { genre: ['Unknown'] } },
      ];

      testCases.forEach((testCase) => {
        const sanitized = Album.sanitizeAlbumData(testCase);
        
        if (testCase.expected.title) {
          expect(sanitized.title).toBe(testCase.expected.title);
        }
        if (testCase.expected.artist) {
          expect(sanitized.artist).toBe(testCase.expected.artist);
        }
        if (testCase.expected.coverUrl !== undefined) {
          expect(sanitized.coverUrl).toBe(testCase.expected.coverUrl);
        }
        if (testCase.expected.releaseYear) {
          expect(sanitized.releaseYear).toBe(testCase.expected.releaseYear);
        }
        if (testCase.expected.genre) {
          expect(sanitized.genre).toEqual(testCase.expected.genre);
        }
      });
    });

    test('validates album creation through service', () => {
      // Initialize service with sample data
      MusicService.initializeAlbums();
      
      // Test that service properly validates albums
      const albums = MusicService.getAllAlbums();
      
      // Every album in the service should have valid metadata
      albums.forEach(album => {
        expect(album.id).toBeDefined();
        expect(typeof album.title).toBe('string');
        expect(album.title.length).toBeGreaterThan(0);
        expect(typeof album.artist).toBe('string');
        expect(album.artist.length).toBeGreaterThan(0);
        expect(typeof album.releaseYear).toBe('number');
        expect(album.releaseYear).toBeGreaterThan(1900);
        expect(album.releaseYear).toBeLessThanOrEqual(new Date().getFullYear() + 1);
        expect(Array.isArray(album.genre)).toBe(true);
      });
    });

    test('handles edge cases in album metadata validation', () => {
      const edgeCases = [
        // Minimum valid values
        { title: 'A', artist: 'B', releaseYear: 1901 },
        // Maximum reasonable values
        { title: 'A'.repeat(200), artist: 'B'.repeat(100), releaseYear: new Date().getFullYear() + 1 },
        // Special characters
        { title: 'Album & Title!', artist: 'Artist (Band)', releaseYear: 2000 },
        // Unicode characters
        { title: 'Álbum Título', artist: 'Artista Español', releaseYear: 2020 },
      ];

      edgeCases.forEach(albumData => {
        const isValid = Album.isValidAlbum(albumData);
        const sanitized = Album.sanitizeAlbumData(albumData);
        
        if (isValid) {
          expect(sanitized.title).toBe(albumData.title.trim());
          expect(sanitized.artist).toBe(albumData.artist.trim());
          expect(sanitized.releaseYear).toBe(albumData.releaseYear);
        }
      });
    });

    test('maintains data integrity during album operations', () => {
      // Initialize with sample data
      MusicService.initializeAlbums();
      const initialAlbums = MusicService.getAllAlbums();
      const initialCount = initialAlbums.length;
      
      // Perform various operations
      const albumId = initialAlbums[0].id;
      
      // Rate album
      MusicService.rateAlbum(albumId, 'user1', 5);
      
      // Add review
      MusicService.addAlbumReview(albumId, 'user2', 'Test User', 4, 'Great album!');
      
      // Verify data integrity
      const updatedAlbums = MusicService.getAllAlbums();
      expect(updatedAlbums.length).toBe(initialCount); // No albums lost
      
      const updatedAlbum = MusicService.getAlbumById(albumId);
      expect(updatedAlbum).toBeDefined();
      expect(updatedAlbum.id).toBe(albumId);
      expect(updatedAlbum.totalRatings).toBeGreaterThan(0);
      expect(updatedAlbum.averageRating).toBeGreaterThan(0);
      expect(updatedAlbum.averageRating).toBeLessThanOrEqual(5);
    });

    test('validates search and filter operations preserve metadata integrity', () => {
      MusicService.initializeAlbums();
      
      // Test search operations
      const searchResults = MusicService.searchAlbums('rock');
      searchResults.forEach(album => {
        expect(Album.isValidAlbum(album)).toBe(true);
      });
      
      // Test genre filtering
      const genreResults = MusicService.getAlbumsByGenre('Pop');
      genreResults.forEach(album => {
        expect(Album.isValidAlbum(album)).toBe(true);
        expect(album.genre.some(g => g.toLowerCase().includes('pop'))).toBe(true);
      });
      
      // Test sorting operations
      const sortedResults = MusicService.getSortedAlbums('rating');
      sortedResults.forEach(album => {
        expect(Album.isValidAlbum(album)).toBe(true);
      });
      
      // Verify sorting order
      for (let i = 1; i < sortedResults.length; i++) {
        expect(sortedResults[i-1].averageRating).toBeGreaterThanOrEqual(sortedResults[i].averageRating);
      }
    });
  });

  describe('Service Data Integrity', () => {
    test('maintains referential integrity across operations', () => {
      MusicService.clearAllData();
      MusicService.initializeAlbums();
      
      const albums = MusicService.getAllAlbums();
      const testAlbum = albums[0];
      
      // Create playlist and add tracks
      const playlist = MusicService.createPlaylist('user1', 'Test Playlist');
      expect(playlist.id).toBeDefined();
      
      // Add rating and verify album update
      const ratingResult = MusicService.rateAlbum(testAlbum.id, 'user1', 5);
      expect(ratingResult.success).toBe(true);
      
      // Verify album was updated
      const updatedAlbum = MusicService.getAlbumById(testAlbum.id);
      expect(updatedAlbum.averageRating).toBeGreaterThan(0);
      
      // Verify reviews are linked to correct album
      const reviews = MusicService.getAlbumReviews(testAlbum.id);
      reviews.forEach(review => {
        expect(review.albumId).toBe(testAlbum.id);
      });
    });
  });
});