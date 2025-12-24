import React, { useState, useEffect, useMemo } from 'react';
import { FaSearch, FaFilter, FaSort, FaTh, FaList, FaTimes } from 'react-icons/fa';
import AlbumGrid from './AlbumGrid.jsx';
import AlbumCard from './AlbumCard.jsx';
import { MusicService } from '../services/MusicService.js';

const AlbumBrowser = ({ 
  onAlbumClick, 
  onAddToPlaylist, 
  onQuickRate,
  initialView = 'grid' // 'grid' or 'list'
}) => {
  // State management
  const [albums, setAlbums] = useState([]);
  const [filteredAlbums, setFilteredAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [viewMode, setViewMode] = useState(initialView);
  const [showFilters, setShowFilters] = useState(false);

  // Available genres (extracted from albums)
  const availableGenres = useMemo(() => {
    const genres = new Set();
    albums.forEach(album => {
      if (album.genre && Array.isArray(album.genre)) {
        album.genre.forEach(g => genres.add(g));
      }
    });
    return Array.from(genres).sort();
  }, [albums]);

  // Load albums on component mount
  useEffect(() => {
    const loadAlbums = async () => {
      setLoading(true);
      try {
        // Simulate loading delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        const allAlbums = MusicService.getAllAlbums();
        setAlbums(allAlbums);
      } catch (error) {
        console.error('Error loading albums:', error);
        setAlbums([]);
      } finally {
        setLoading(false);
      }
    };

    loadAlbums();
  }, []);

  // Filter and sort albums when criteria change
  useEffect(() => {
    let result = [...albums];

    // Apply search filter
    if (searchQuery.trim()) {
      result = MusicService.searchAlbums(searchQuery.trim());
    }

    // Apply genre filter
    if (selectedGenre) {
      result = result.filter(album => 
        album.genre && album.genre.some(g => 
          g.toLowerCase() === selectedGenre.toLowerCase()
        )
      );
    }

    // Apply sorting
    result = sortAlbums(result, sortBy);

    setFilteredAlbums(result);
  }, [albums, searchQuery, selectedGenre, sortBy]);

  // Sort albums by criteria
  const sortAlbums = (albumList, criteria) => {
    const sorted = [...albumList];
    
    switch (criteria) {
      case 'rating':
        return sorted.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
      case 'year':
        return sorted.sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0));
      case 'year-asc':
        return sorted.sort((a, b) => (a.releaseYear || 0) - (b.releaseYear || 0));
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'artist':
        return sorted.sort((a, b) => a.artist.localeCompare(b.artist));
      case 'popularity':
        return sorted.sort((a, b) => (b.totalRatings || 0) - (a.totalRatings || 0));
      default:
        return sorted;
    }
  };

  // Handle search input
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
  };

  // Handle genre filter
  const handleGenreChange = (genre) => {
    setSelectedGenre(genre === selectedGenre ? '' : genre);
  };

  // Handle sort change
  const handleSortChange = (criteria) => {
    setSortBy(criteria);
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedGenre('');
    setSortBy('rating');
  };

  // Get active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (selectedGenre) count++;
    if (sortBy !== 'rating') count++;
    return count;
  }, [searchQuery, selectedGenre, sortBy]);

  return (
    <div className="w-full">
      {/* Search and Controls Bar */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        {/* Top Row: Search and View Toggle */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search albums, artists, or genres..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              aria-label="Grid view"
            >
              <FaTh />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              aria-label="List view"
            >
              <FaList />
            </button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
              showFilters || activeFilterCount > 0
                ? 'bg-blue-50 border-blue-200 text-blue-700'
                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaFilter />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Quick Sort Options */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'rating', label: 'Top Rated' },
              { key: 'year', label: 'Newest' },
              { key: 'popularity', label: 'Most Popular' },
              { key: 'title', label: 'A-Z' }
            ].map(option => (
              <button
                key={option.key}
                onClick={() => handleSortChange(option.key)}
                className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                  sortBy === option.key
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Clear Filters */}
          {activeFilterCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Genre Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Genre
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableGenres.map(genre => (
                    <button
                      key={genre}
                      onClick={() => handleGenreChange(genre)}
                      className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                        selectedGenre === genre
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="popularity">Most Popular</option>
                  <option value="year">Newest First</option>
                  <option value="year-asc">Oldest First</option>
                  <option value="title">Title (A-Z)</option>
                  <option value="artist">Artist (A-Z)</option>
                </select>
              </div>

              {/* Results Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Results
                </label>
                <div className="text-sm text-gray-600">
                  {loading ? 'Loading...' : `${filteredAlbums.length} albums found`}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Browse Albums'}
          </h2>
          <div className="text-sm text-gray-500">
            {!loading && `${filteredAlbums.length} albums`}
          </div>
        </div>
      </div>

      {/* Albums Display */}
      {viewMode === 'grid' ? (
        <AlbumGrid
          albums={filteredAlbums}
          onAlbumClick={onAlbumClick}
          onAddToPlaylist={onAddToPlaylist}
          onQuickRate={onQuickRate}
          loading={loading}
          emptyMessage={
            searchQuery || selectedGenre
              ? "No albums match your search criteria. Try adjusting your filters."
              : "No albums available."
          }
        />
      ) : (
        <div className="space-y-4">
          {loading ? (
            // Loading state for list view
            Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="bg-white rounded-lg p-4 shadow-sm border animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-300 rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/4"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/6"></div>
                  </div>
                </div>
              </div>
            ))
          ) : filteredAlbums.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🎵</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Albums Found</h3>
              <p className="text-gray-500">
                {searchQuery || selectedGenre
                  ? "No albums match your search criteria. Try adjusting your filters."
                  : "No albums available."}
              </p>
            </div>
          ) : (
            // List view
            filteredAlbums.map(album => (
              <div key={album.id} className="bg-white rounded-lg p-4 shadow-sm border hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <img
                    src={album.coverUrl || 'https://via.placeholder.com/64x64/e2e8f0/64748b?text=No+Cover'}
                    alt={`${album.title} cover`}
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {album.title}
                    </h3>
                    <p className="text-gray-600 truncate">{album.artist}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-sm text-gray-500">{album.releaseYear}</span>
                      <span className="text-sm text-gray-500">
                        ⭐ {album.averageRating?.toFixed(1) || 'N/A'} ({album.totalRatings || 0})
                      </span>
                      {album.genre && album.genre.length > 0 && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {album.genre[0]}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onAlbumClick && onAlbumClick(album)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AlbumBrowser;