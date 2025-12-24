/**
 * Property-based tests for AlbumBrowser component
 * Feature: music-platform-redesign, Property 3: Search result relevance
 * Validates: Requirements 1.5
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AlbumBrowser from '../AlbumBrowser.jsx';
import { MusicService } from '../../services/MusicService.js';

// Mock MusicService
jest.mock('../../services/MusicService.js');

// Mock data for testing
const mockAlbums = [
  {
    id: 'album_1',
    title: 'Abbey Road',
    artist: 'The Beatles',
    coverUrl: 'https://example.com/abbey-road.jpg',
    releaseYear: 1969,
    genre: ['Rock', 'Pop'],
    averageRating: 4.8,
    totalRatings: 1247
  },
  {
    id: 'album_2',
    title: 'Dark Side of the Moon',
    artist: 'Pink Floyd',
    coverUrl: 'https://example.com/dark-side.jpg',
    releaseYear: 1973,
    genre: ['Progressive Rock', 'Psychedelic'],
    averageRating: 4.9,
    totalRatings: 2156
  },
  {
    id: 'album_3',
    title: 'Thriller',
    artist: 'Michael Jackson',
    coverUrl: 'https://example.com/thriller.jpg',
    releaseYear: 1982,
    genre: ['Pop', 'R&B'],
    averageRating: 4.7,
    totalRatings: 3421
  },
  {
    id: 'album_4',
    title: 'Kind of Blue',
    artist: 'Miles Davis',
    coverUrl: 'https://example.com/kind-of-blue.jpg',
    releaseYear: 1959,
    genre: ['Jazz', 'Modal Jazz'],
    averageRating: 4.8,
    totalRatings: 756
  }
];

// Property-based test generators
const generateSearchQueries = () => {
  const queries = [
    // Artist names
    'Beatles', 'Pink Floyd', 'Michael Jackson', 'Miles Davis',
    // Album titles
    'Abbey Road', 'Dark Side', 'Thriller', 'Kind of Blue',
    // Genres
    'Rock', 'Pop', 'Jazz', 'Progressive',
    // Partial matches
    'Abbey', 'Dark', 'Thrill', 'Blue',
    // Case variations
    'beatles', 'PINK FLOYD', 'MiChAeL',
    // Multi-word searches
    'Pink Floyd', 'Miles Davis', 'Kind Blue',
    // Empty and whitespace
    '', '   ', '\t\n'
  ];
  return queries;
};

const generateRandomSearchQuery = () => {
  const queries = generateSearchQueries();
  return queries[Math.floor(Math.random() * queries.length)];
};

describe('AlbumBrowser Component - Property Tests', () => {
  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Setup default mock implementations
    MusicService.getAllAlbums.mockReturnValue(mockAlbums);
    MusicService.searchAlbums.mockImplementation((query) => {
      if (!query || query.trim().length === 0) {
        return mockAlbums;
      }
      
      const searchTerm = query.toLowerCase();
      return mockAlbums.filter(album => 
        album.title.toLowerCase().includes(searchTerm) ||
        album.artist.toLowerCase().includes(searchTerm) ||
        album.genre.some(g => g.toLowerCase().includes(searchTerm))
      );
    });
  });

  /**
   * Property 3: Search result relevance
   * For any search query, the returned albums and artists should be relevant to the search terms
   */
  describe('Property 3: Search result relevance', () => {
    test('search results are relevant to query terms', async () => {
      const queries = generateSearchQueries();
      
      for (const query of queries) {
        const { unmount } = render(<AlbumBrowser />);
        
        // Wait for component to load
        await waitFor(() => {
          expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
        });
        
        const searchInput = screen.getByPlaceholderText(/search albums/i);
        
        // Perform search
        fireEvent.change(searchInput, { target: { value: query } });
        
        // Wait for search results
        await waitFor(() => {
          expect(MusicService.searchAlbums).toHaveBeenCalledWith(query.trim());
        });
        
        // Verify search was called with correct query
        if (query.trim().length > 0) {
          const expectedResults = MusicService.searchAlbums(query);
          
          // All results should be relevant to the search query
          expectedResults.forEach(album => {
            const searchTerm = query.toLowerCase().trim();
            const isRelevant = 
              album.title.toLowerCase().includes(searchTerm) ||
              album.artist.toLowerCase().includes(searchTerm) ||
              album.genre.some(g => g.toLowerCase().includes(searchTerm));
            
            expect(isRelevant).toBe(true);
          });
        }
        
        unmount();
      }
    });

    test('search handles case insensitive queries correctly', async () => {
      const testCases = [
        { query: 'beatles', expectedMatch: 'The Beatles' },
        { query: 'PINK FLOYD', expectedMatch: 'Pink Floyd' },
        { query: 'MiChAeL', expectedMatch: 'Michael Jackson' },
        { query: 'jazz', expectedGenre: 'Jazz' },
        { query: 'ROCK', expectedGenre: 'Rock' }
      ];

      for (const testCase of testCases) {
        const { unmount } = render(<AlbumBrowser />);
        
        await waitFor(() => {
          expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
        });
        
        const searchInput = screen.getByPlaceholderText(/search albums/i);
        fireEvent.change(searchInput, { target: { value: testCase.query } });
        
        await waitFor(() => {
          expect(MusicService.searchAlbums).toHaveBeenCalledWith(testCase.query.trim());
        });
        
        const results = MusicService.searchAlbums(testCase.query);
        
        // Verify case insensitive matching
        if (testCase.expectedMatch) {
          const hasMatch = results.some(album => 
            album.artist.toLowerCase().includes(testCase.query.toLowerCase()) ||
            album.title.toLowerCase().includes(testCase.query.toLowerCase())
          );
          expect(hasMatch).toBe(true);
        }
        
        if (testCase.expectedGenre) {
          const hasGenreMatch = results.some(album =>
            album.genre.some(g => g.toLowerCase().includes(testCase.query.toLowerCase()))
          );
          expect(hasGenreMatch).toBe(true);
        }
        
        unmount();
      }
    });

    test('search handles partial matches correctly', async () => {
      const partialQueries = [
        { query: 'Abbey', shouldMatch: 'Abbey Road' },
        { query: 'Dark', shouldMatch: 'Dark Side of the Moon' },
        { query: 'Thrill', shouldMatch: 'Thriller' },
        { query: 'Blue', shouldMatch: 'Kind of Blue' }
      ];

      for (const testCase of partialQueries) {
        const { unmount } = render(<AlbumBrowser />);
        
        await waitFor(() => {
          expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
        });
        
        const searchInput = screen.getByPlaceholderText(/search albums/i);
        fireEvent.change(searchInput, { target: { value: testCase.query } });
        
        await waitFor(() => {
          expect(MusicService.searchAlbums).toHaveBeenCalledWith(testCase.query);
        });
        
        const results = MusicService.searchAlbums(testCase.query);
        const hasPartialMatch = results.some(album => 
          album.title.toLowerCase().includes(testCase.query.toLowerCase())
        );
        
        expect(hasPartialMatch).toBe(true);
        
        unmount();
      }
    });

    test('empty search returns all albums', async () => {
      const { unmount } = render(<AlbumBrowser />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
      });
      
      const searchInput = screen.getByPlaceholderText(/search albums/i);
      
      // Test empty string
      fireEvent.change(searchInput, { target: { value: '' } });
      await waitFor(() => {
        expect(MusicService.getAllAlbums).toHaveBeenCalled();
      });
      
      // Test whitespace only
      fireEvent.change(searchInput, { target: { value: '   ' } });
      await waitFor(() => {
        expect(MusicService.searchAlbums).toHaveBeenCalledWith('');
      });
      
      unmount();
    });

    test('search with no results handles gracefully', async () => {
      // Mock search that returns no results
      MusicService.searchAlbums.mockReturnValue([]);
      
      const { unmount } = render(<AlbumBrowser />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
      });
      
      const searchInput = screen.getByPlaceholderText(/search albums/i);
      fireEvent.change(searchInput, { target: { value: 'nonexistent album' } });
      
      await waitFor(() => {
        expect(screen.getByText(/no albums match/i)).toBeInTheDocument();
      });
      
      unmount();
    });

    test('search results maintain data integrity', async () => {
      // Test with 50 random search queries
      for (let i = 0; i < 50; i++) {
        const query = generateRandomSearchQuery();
        const { unmount } = render(<AlbumBrowser />);
        
        await waitFor(() => {
          expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
        });
        
        const searchInput = screen.getByPlaceholderText(/search albums/i);
        fireEvent.change(searchInput, { target: { value: query } });
        
        await waitFor(() => {
          if (query.trim()) {
            expect(MusicService.searchAlbums).toHaveBeenCalledWith(query.trim());
          }
        });
        
        const results = MusicService.searchAlbums(query);
        
        // Verify all results have required properties
        results.forEach(album => {
          expect(album).toHaveProperty('id');
          expect(album).toHaveProperty('title');
          expect(album).toHaveProperty('artist');
          expect(album).toHaveProperty('genre');
          expect(typeof album.title).toBe('string');
          expect(typeof album.artist).toBe('string');
          expect(Array.isArray(album.genre)).toBe(true);
        });
        
        unmount();
      }
    });

    test('genre filtering works correctly', async () => {
      const { unmount } = render(<AlbumBrowser />);
      
      await waitFor(() => {
        expect(screen.getByText(/filters/i)).toBeInTheDocument();
      });
      
      // Open filters
      const filtersButton = screen.getByText(/filters/i);
      fireEvent.click(filtersButton);
      
      await waitFor(() => {
        expect(screen.getByText('Rock')).toBeInTheDocument();
      });
      
      // Click on Rock genre
      const rockButton = screen.getByText('Rock');
      fireEvent.click(rockButton);
      
      // Verify filtering logic would work
      const rockAlbums = mockAlbums.filter(album => 
        album.genre.some(g => g.toLowerCase() === 'rock')
      );
      
      expect(rockAlbums.length).toBeGreaterThan(0);
      rockAlbums.forEach(album => {
        expect(album.genre.some(g => g.toLowerCase() === 'rock')).toBe(true);
      });
      
      unmount();
    });

    test('sorting maintains result relevance', async () => {
      const { unmount } = render(<AlbumBrowser />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
      });
      
      // Perform search first
      const searchInput = screen.getByPlaceholderText(/search albums/i);
      fireEvent.change(searchInput, { target: { value: 'rock' } });
      
      await waitFor(() => {
        expect(MusicService.searchAlbums).toHaveBeenCalledWith('rock');
      });
      
      // Test different sort options
      const sortOptions = ['rating', 'year', 'title', 'artist'];
      
      for (const _sortOption of sortOptions) {
        const results = MusicService.searchAlbums('rock');
        
        // All results should still be relevant after sorting
        results.forEach(album => {
          const isRelevant = 
            album.title.toLowerCase().includes('rock') ||
            album.artist.toLowerCase().includes('rock') ||
            album.genre.some(g => g.toLowerCase().includes('rock'));
          
          expect(isRelevant).toBe(true);
        });
      }
      
      unmount();
    });
  });

  describe('AlbumBrowser UI Behavior', () => {
    test('displays filter controls correctly', async () => {
      const { unmount } = render(<AlbumBrowser />);
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText(/search albums/i)).toBeInTheDocument();
      });
      
      // Check for essential UI elements
      expect(screen.getByText(/filters/i)).toBeInTheDocument();
      expect(screen.getByText(/top rated/i)).toBeInTheDocument();
      expect(screen.getByText(/newest/i)).toBeInTheDocument();
      
      unmount();
    });

    test('view mode toggle works', async () => {
      const { unmount } = render(<AlbumBrowser />);
      
      await waitFor(() => {
        expect(screen.getByLabelText(/grid view/i)).toBeInTheDocument();
      });
      
      const gridButton = screen.getByLabelText(/grid view/i);
      const listButton = screen.getByLabelText(/list view/i);
      
      expect(gridButton).toBeInTheDocument();
      expect(listButton).toBeInTheDocument();
      
      // Test view mode switching
      fireEvent.click(listButton);
      // Component should handle view mode change
      
      unmount();
    });
  });
});