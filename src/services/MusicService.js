// Music service for managing albums, playlists, reviews, and user interactions
import { Album, Track, Playlist, Review } from '../models/Music.js';
import { sampleAlbums } from '../data/sampleMusic.js';

const STORAGE_KEYS = {
  ALBUMS: 'twixtalks_albums',
  PLAYLISTS: 'twixtalks_playlists',
  REVIEWS: 'twixtalks_reviews',
  USER_ACTIVITY: 'twixtalks_user_activity',
  FOLLOWS: 'twixtalks_follows'
};

export class MusicService {
  // ============ ALBUM MANAGEMENT ============
  
  // Initialize albums with sample data if none exist
  static initializeAlbums() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ALBUMS);
      if (!stored) {
        localStorage.setItem(STORAGE_KEYS.ALBUMS, JSON.stringify(sampleAlbums));
        return sampleAlbums;
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error initializing albums:', error);
      return sampleAlbums;
    }
  }

  // Get all albums
  static getAllAlbums() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ALBUMS);
      if (!stored) {
        return this.initializeAlbums();
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error retrieving albums:', error);
      return [];
    }
  }

  // Get album by ID
  static getAlbumById(albumId) {
    const albums = this.getAllAlbums();
    return albums.find(album => album.id === albumId);
  }

  // Search albums by title, artist, or genre
  static searchAlbums(query) {
    if (!query || query.trim().length === 0) {
      return this.getAllAlbums();
    }

    const albums = this.getAllAlbums();
    const searchTerm = query.toLowerCase().trim();
    
    return albums.filter(album => 
      album.title.toLowerCase().includes(searchTerm) ||
      album.artist.toLowerCase().includes(searchTerm) ||
      (album.genre && album.genre.some(g => g.toLowerCase().includes(searchTerm)))
    );
  }

  // Filter albums by genre
  static getAlbumsByGenre(genre) {
    const albums = this.getAllAlbums();
    if (!genre) return albums;
    
    return albums.filter(album => 
      album.genre && album.genre.some(g => 
        g.toLowerCase().includes(genre.toLowerCase())
      )
    );
  }

  // Get albums sorted by criteria
  static getSortedAlbums(sortBy = 'rating') {
    const albums = this.getAllAlbums();
    
    switch (sortBy) {
      case 'rating':
        return albums.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
      case 'year':
        return albums.sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0));
      case 'title':
        return albums.sort((a, b) => a.title.localeCompare(b.title));
      case 'artist':
        return albums.sort((a, b) => a.artist.localeCompare(b.artist));
      default:
        return albums;
    }
  }

  // Get featured albums (highest rated)
  static getFeaturedAlbums(limit = 6) {
    return this.getSortedAlbums('rating').slice(0, limit);
  }

  // Get new releases (most recent)
  static getNewReleases(limit = 6) {
    return this.getSortedAlbums('year').slice(0, limit);
  }

  // ============ RATING AND REVIEW SYSTEM ============

  // Add or update album rating
  static rateAlbum(albumId, userId, rating) {
    try {
      if (!Review.isValidRating(rating)) {
        throw new Error('Invalid rating. Must be between 1 and 5.');
      }

      const albums = this.getAllAlbums();
      const albumIndex = albums.findIndex(album => album.id === albumId);
      
      if (albumIndex === -1) {
        throw new Error('Album not found');
      }

      // Get existing reviews
      const reviews = this.getAlbumReviews(albumId);
      const existingReviewIndex = reviews.findIndex(review => review.userId === userId);

      if (existingReviewIndex > -1) {
        // Update existing rating
        reviews[existingReviewIndex].rating = rating;
        reviews[existingReviewIndex].timestamp = new Date().toISOString();
      } else {
        // Add new rating (review without text)
        const newReview = new Review(albumId, userId, `User_${userId}`, rating, '');
        reviews.push(newReview.toJSON());
      }

      // Recalculate album average rating
      const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = totalRating / reviews.length;

      albums[albumIndex].averageRating = Math.round(averageRating * 10) / 10;
      albums[albumIndex].totalRatings = reviews.length;

      // Save updates
      localStorage.setItem(STORAGE_KEYS.ALBUMS, JSON.stringify(albums));
      this.saveAlbumReviews(albumId, reviews);

      return {
        success: true,
        newRating: rating,
        averageRating: albums[albumIndex].averageRating,
        totalRatings: albums[albumIndex].totalRatings
      };
    } catch (error) {
      console.error('Error rating album:', error);
      throw error;
    }
  }

  // Add album review
  static addAlbumReview(albumId, userId, userName, rating, reviewText) {
    try {
      const sanitizedText = Review.sanitizeReviewText(reviewText);
      const reviewData = { albumId, userId, userName, rating, reviewText: sanitizedText };
      
      if (!Review.isValidReview(reviewData)) {
        throw new Error('Invalid review data');
      }

      const review = new Review(albumId, userId, userName, rating, sanitizedText);
      const reviews = this.getAlbumReviews(albumId);
      
      // Remove existing review by same user if any
      const filteredReviews = reviews.filter(r => r.userId !== userId);
      filteredReviews.push(review.toJSON());

      // Update album rating
      this.updateAlbumRating(albumId, filteredReviews);
      this.saveAlbumReviews(albumId, filteredReviews);

      return review;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  }

  // Get reviews for an album
  static getAlbumReviews(albumId) {
    try {
      const key = `${STORAGE_KEYS.REVIEWS}_${albumId}`;
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error retrieving reviews:', error);
      return [];
    }
  }

  // Save reviews for an album
  static saveAlbumReviews(albumId, reviews) {
    try {
      const key = `${STORAGE_KEYS.REVIEWS}_${albumId}`;
      localStorage.setItem(key, JSON.stringify(reviews));
    } catch (error) {
      console.error('Error saving reviews:', error);
    }
  }

  // Update album average rating
  static updateAlbumRating(albumId, reviews) {
    try {
      const albums = this.getAllAlbums();
      const albumIndex = albums.findIndex(album => album.id === albumId);
      
      if (albumIndex > -1) {
        const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;
        
        albums[albumIndex].averageRating = Math.round(averageRating * 10) / 10;
        albums[albumIndex].totalRatings = reviews.length;
        
        localStorage.setItem(STORAGE_KEYS.ALBUMS, JSON.stringify(albums));
      }
    } catch (error) {
      console.error('Error updating album rating:', error);
    }
  }

  // ============ PLAYLIST MANAGEMENT ============

  // Create new playlist
  static createPlaylist(userId, title, description = '', coverUrl = '', isPublic = true) {
    try {
      if (!Playlist.isValidPlaylist({ userId, title })) {
        throw new Error('Invalid playlist data');
      }

      const playlist = new Playlist(userId, title, description, coverUrl, isPublic);
      const playlists = this.getUserPlaylists(userId);
      playlists.push(playlist.toJSON());
      
      this.saveUserPlaylists(userId, playlists);
      return playlist;
    } catch (error) {
      console.error('Error creating playlist:', error);
      throw error;
    }
  }

  // Get user playlists
  static getUserPlaylists(userId) {
    try {
      const key = `${STORAGE_KEYS.PLAYLISTS}_${userId}`;
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error retrieving playlists:', error);
      return [];
    }
  }

  // Save user playlists
  static saveUserPlaylists(userId, playlists) {
    try {
      const key = `${STORAGE_KEYS.PLAYLISTS}_${userId}`;
      localStorage.setItem(key, JSON.stringify(playlists));
    } catch (error) {
      console.error('Error saving playlists:', error);
    }
  }

  // Add track to playlist
  static addTrackToPlaylist(userId, playlistId, trackId) {
    try {
      const playlists = this.getUserPlaylists(userId);
      const playlistIndex = playlists.findIndex(p => p.id === playlistId);
      
      if (playlistIndex === -1) {
        throw new Error('Playlist not found');
      }

      const playlist = Playlist.fromJSON(playlists[playlistIndex]);
      playlist.addTrack(trackId);
      playlists[playlistIndex] = playlist.toJSON();
      
      this.saveUserPlaylists(userId, playlists);
      return playlist;
    } catch (error) {
      console.error('Error adding track to playlist:', error);
      throw error;
    }
  }

  // Remove track from playlist
  static removeTrackFromPlaylist(userId, playlistId, trackId) {
    try {
      const playlists = this.getUserPlaylists(userId);
      const playlistIndex = playlists.findIndex(p => p.id === playlistId);
      
      if (playlistIndex === -1) {
        throw new Error('Playlist not found');
      }

      const playlist = Playlist.fromJSON(playlists[playlistIndex]);
      playlist.removeTrack(trackId);
      playlists[playlistIndex] = playlist.toJSON();
      
      this.saveUserPlaylists(userId, playlists);
      return playlist;
    } catch (error) {
      console.error('Error removing track from playlist:', error);
      throw error;
    }
  }

  // Get public playlists
  static getPublicPlaylists(limit = 20) {
    try {
      const allPlaylists = [];
      
      // Get all user playlist keys
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(STORAGE_KEYS.PLAYLISTS)) {
          const playlists = JSON.parse(localStorage.getItem(key) || '[]');
          const publicPlaylists = playlists.filter(p => p.isPublic);
          allPlaylists.push(...publicPlaylists);
        }
      }
      
      return allPlaylists
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .slice(0, limit);
    } catch (error) {
      console.error('Error retrieving public playlists:', error);
      return [];
    }
  }

  // ============ SOCIAL FEATURES ============

  // Follow user
  static followUser(followerId, followeeId) {
    try {
      const follows = this.getUserFollows(followerId);
      if (!follows.includes(followeeId)) {
        follows.push(followeeId);
        this.saveUserFollows(followerId, follows);
      }
      return true;
    } catch (error) {
      console.error('Error following user:', error);
      return false;
    }
  }

  // Unfollow user
  static unfollowUser(followerId, followeeId) {
    try {
      const follows = this.getUserFollows(followerId);
      const index = follows.indexOf(followeeId);
      if (index > -1) {
        follows.splice(index, 1);
        this.saveUserFollows(followerId, follows);
      }
      return true;
    } catch (error) {
      console.error('Error unfollowing user:', error);
      return false;
    }
  }

  // Get user follows
  static getUserFollows(userId) {
    try {
      const key = `${STORAGE_KEYS.FOLLOWS}_${userId}`;
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error retrieving follows:', error);
      return [];
    }
  }

  // Save user follows
  static saveUserFollows(userId, follows) {
    try {
      const key = `${STORAGE_KEYS.FOLLOWS}_${userId}`;
      localStorage.setItem(key, JSON.stringify(follows));
    } catch (error) {
      console.error('Error saving follows:', error);
    }
  }

  // Get activity feed for user
  static getUserActivityFeed(userId, limit = 20) {
    try {
      const follows = this.getUserFollows(userId);
      const activities = [];

      // Get activities from followed users
      follows.forEach(followeeId => {
        const userActivities = this.getUserActivity(followeeId);
        activities.push(...userActivities);
      });

      // Sort by timestamp and limit
      return activities
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, limit);
    } catch (error) {
      console.error('Error retrieving activity feed:', error);
      return [];
    }
  }

  // Get user activity
  static getUserActivity(userId) {
    try {
      const key = `${STORAGE_KEYS.USER_ACTIVITY}_${userId}`;
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error retrieving user activity:', error);
      return [];
    }
  }

  // Add user activity
  static addUserActivity(userId, activityType, data) {
    try {
      const activities = this.getUserActivity(userId);
      const activity = {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2),
        userId,
        type: activityType, // 'rating', 'review', 'playlist_created', 'playlist_updated'
        data,
        timestamp: new Date().toISOString()
      };
      
      activities.unshift(activity);
      
      // Keep only last 50 activities
      if (activities.length > 50) {
        activities.splice(50);
      }
      
      const key = `${STORAGE_KEYS.USER_ACTIVITY}_${userId}`;
      localStorage.setItem(key, JSON.stringify(activities));
      
      return activity;
    } catch (error) {
      console.error('Error adding user activity:', error);
    }
  }

  // ============ UTILITY METHODS ============

  // Clear all music data (for testing)
  static clearAllData() {
    Object.values(STORAGE_KEYS).forEach(key => {
      // Clear main keys
      localStorage.removeItem(key);
      
      // Clear user-specific keys
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const storageKey = localStorage.key(i);
        if (storageKey && storageKey.startsWith(key)) {
          localStorage.removeItem(storageKey);
        }
      }
    });
  }

  // Get music statistics
  static getMusicStats() {
    try {
      const albums = this.getAllAlbums();
      const totalTracks = albums.reduce((sum, album) => sum + (album.tracks?.length || 0), 0);
      const totalRatings = albums.reduce((sum, album) => sum + (album.totalRatings || 0), 0);
      
      return {
        totalAlbums: albums.length,
        totalTracks,
        totalRatings,
        averageAlbumRating: albums.length > 0 
          ? albums.reduce((sum, album) => sum + (album.averageRating || 0), 0) / albums.length 
          : 0
      };
    } catch (error) {
      console.error('Error getting music stats:', error);
      return { totalAlbums: 0, totalTracks: 0, totalRatings: 0, averageAlbumRating: 0 };
    }
  }
}