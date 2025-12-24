// Music data models for albums, tracks, playlists, and reviews

export class Album {
  constructor(title, artist, coverUrl, releaseYear, genre = [], tracks = []) {
    this.id = this.generateId();
    this.title = title;
    this.artist = artist;
    this.coverUrl = coverUrl;
    this.releaseYear = releaseYear;
    this.genre = Array.isArray(genre) ? genre : [genre];
    this.tracks = tracks;
    this.averageRating = 0;
    this.totalRatings = 0;
    this.createdAt = new Date().toISOString();
  }

  generateId() {
    return 'album_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Validation methods
  static isValidAlbum(albumData) {
    return (
      albumData &&
      typeof albumData.title === 'string' &&
      albumData.title.trim().length > 0 &&
      typeof albumData.artist === 'string' &&
      albumData.artist.trim().length > 0 &&
      typeof albumData.releaseYear === 'number' &&
      albumData.releaseYear > 1900 &&
      albumData.releaseYear <= new Date().getFullYear() + 1
    );
  }

  static sanitizeAlbumData(albumData) {
    return {
      title: albumData.title?.trim() || '',
      artist: albumData.artist?.trim() || '',
      coverUrl: albumData.coverUrl || '',
      releaseYear: parseInt(albumData.releaseYear) || new Date().getFullYear(),
      genre: Array.isArray(albumData.genre) ? albumData.genre : [albumData.genre || 'Unknown']
    };
  }

  // Convert to plain object for storage
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      artist: this.artist,
      coverUrl: this.coverUrl,
      releaseYear: this.releaseYear,
      genre: this.genre,
      tracks: this.tracks,
      averageRating: this.averageRating,
      totalRatings: this.totalRatings,
      createdAt: this.createdAt
    };
  }

  // Create from stored data
  static fromJSON(data) {
    const album = new Album(data.title, data.artist, data.coverUrl, data.releaseYear, data.genre, data.tracks);
    album.id = data.id;
    album.averageRating = data.averageRating || 0;
    album.totalRatings = data.totalRatings || 0;
    album.createdAt = data.createdAt;
    return album;
  }
}

export class Track {
  constructor(albumId, title, duration, trackNumber) {
    this.id = this.generateId();
    this.albumId = albumId;
    this.title = title;
    this.duration = duration; // in seconds
    this.trackNumber = trackNumber;
  }

  generateId() {
    return 'track_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Format duration as MM:SS
  getFormattedDuration() {
    const minutes = Math.floor(this.duration / 60);
    const seconds = this.duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  static isValidTrack(trackData) {
    return (
      trackData &&
      typeof trackData.title === 'string' &&
      trackData.title.trim().length > 0 &&
      typeof trackData.duration === 'number' &&
      trackData.duration > 0 &&
      typeof trackData.trackNumber === 'number' &&
      trackData.trackNumber > 0
    );
  }

  toJSON() {
    return {
      id: this.id,
      albumId: this.albumId,
      title: this.title,
      duration: this.duration,
      trackNumber: this.trackNumber
    };
  }

  static fromJSON(data) {
    const track = new Track(data.albumId, data.title, data.duration, data.trackNumber);
    track.id = data.id;
    return track;
  }
}

export class Playlist {
  constructor(userId, title, description = '', coverUrl = '', isPublic = true) {
    this.id = this.generateId();
    this.userId = userId;
    this.title = title;
    this.description = description;
    this.coverUrl = coverUrl;
    this.tracks = []; // array of track IDs
    this.isPublic = isPublic;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  generateId() {
    return 'playlist_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  addTrack(trackId) {
    if (!this.tracks.includes(trackId)) {
      this.tracks.push(trackId);
      this.updatedAt = new Date().toISOString();
    }
  }

  removeTrack(trackId) {
    const index = this.tracks.indexOf(trackId);
    if (index > -1) {
      this.tracks.splice(index, 1);
      this.updatedAt = new Date().toISOString();
    }
  }

  reorderTracks(fromIndex, toIndex) {
    const track = this.tracks.splice(fromIndex, 1)[0];
    this.tracks.splice(toIndex, 0, track);
    this.updatedAt = new Date().toISOString();
  }

  static isValidPlaylist(playlistData) {
    return (
      playlistData &&
      typeof playlistData.title === 'string' &&
      playlistData.title.trim().length > 0 &&
      typeof playlistData.userId === 'string' &&
      playlistData.userId.trim().length > 0
    );
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      title: this.title,
      description: this.description,
      coverUrl: this.coverUrl,
      tracks: this.tracks,
      isPublic: this.isPublic,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  static fromJSON(data) {
    const playlist = new Playlist(data.userId, data.title, data.description, data.coverUrl, data.isPublic);
    playlist.id = data.id;
    playlist.tracks = data.tracks || [];
    playlist.createdAt = data.createdAt;
    playlist.updatedAt = data.updatedAt;
    return playlist;
  }
}

export class Review {
  constructor(albumId, userId, userName, rating, reviewText = '') {
    this.id = this.generateId();
    this.albumId = albumId;
    this.userId = userId;
    this.userName = userName;
    this.rating = rating; // 1-5 stars
    this.reviewText = reviewText;
    this.timestamp = new Date().toISOString();
    this.likes = []; // array of user IDs who liked this review
  }

  generateId() {
    return 'review_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  static isValidRating(rating) {
    return typeof rating === 'number' && rating >= 1 && rating <= 5 && Number.isInteger(rating);
  }

  static isValidReview(reviewData) {
    return (
      reviewData &&
      typeof reviewData.albumId === 'string' &&
      typeof reviewData.userId === 'string' &&
      typeof reviewData.userName === 'string' &&
      this.isValidRating(reviewData.rating)
    );
  }

  static sanitizeReviewText(text) {
    if (!text) return '';
    return text.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  }

  toJSON() {
    return {
      id: this.id,
      albumId: this.albumId,
      userId: this.userId,
      userName: this.userName,
      rating: this.rating,
      reviewText: this.reviewText,
      timestamp: this.timestamp,
      likes: this.likes
    };
  }

  static fromJSON(data) {
    const review = new Review(data.albumId, data.userId, data.userName, data.rating, data.reviewText);
    review.id = data.id;
    review.timestamp = data.timestamp;
    review.likes = data.likes || [];
    return review;
  }
}