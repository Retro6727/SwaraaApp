// Spotify API Service for fetching real music data
class SpotifyService {
  constructor() {
    this.baseUrl = 'https://api.spotify.com/v1';
    this.tokenUrl = 'https://accounts.spotify.com/api/token';
    this.token = null;
    this.tokenExpiry = null;
  }

  // Get access token
  async getAccessToken() {
    // Check if token is still valid
    if (this.token && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.token;
    }

    const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
    const clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      console.warn('Spotify credentials not configured. Using sample data.');
      return null;
    }

    try {
      const response = await fetch(this.tokenUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${btoa(`${clientId}:${clientSecret}`)}`
        },
        body: 'grant_type=client_credentials'
      });

      const data = await response.json();
      this.token = data.access_token;
      this.tokenExpiry = Date.now() + (data.expires_in * 1000);
      return this.token;
    } catch (error) {
      console.error('Error getting Spotify token:', error);
      return null;
    }
  }

  // Search for albums
  async searchAlbums(query, limit = 20) {
    const token = await this.getAccessToken();
    if (!token) return [];

    try {
      const response = await fetch(
        `${this.baseUrl}/search?q=${encodeURIComponent(query)}&type=album&limit=${limit}`,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      );

      const data = await response.json();
      return this.formatAlbums(data.albums.items);
    } catch (error) {
      console.error('Error searching albums:', error);
      return [];
    }
  }

  // Get album details
  async getAlbum(albumId) {
    const token = await this.getAccessToken();
    if (!token) return null;

    try {
      const response = await fetch(
        `${this.baseUrl}/albums/${albumId}`,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      );

      const data = await response.json();
      return this.formatAlbum(data);
    } catch (error) {
      console.error('Error getting album:', error);
      return null;
    }
  }

  // Get new releases
  async getNewReleases(limit = 20) {
    const token = await this.getAccessToken();
    if (!token) return [];

    try {
      const response = await fetch(
        `${this.baseUrl}/browse/new-releases?limit=${limit}`,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      );

      const data = await response.json();
      return this.formatAlbums(data.albums.items);
    } catch (error) {
      console.error('Error getting new releases:', error);
      return [];
    }
  }

  // Get featured playlists
  async getFeaturedPlaylists(limit = 20) {
    const token = await this.getAccessToken();
    if (!token) return [];

    try {
      const response = await fetch(
        `${this.baseUrl}/browse/featured-playlists?limit=${limit}`,
        {
          headers: { 'Authorization': `Bearer ${token}` }
        }
      );

      const data = await response.json();
      return data.playlists.items;
    } catch (error) {
      console.error('Error getting featured playlists:', error);
      return [];
    }
  }

  // Format album data to match your app's structure
  formatAlbum(spotifyAlbum) {
    return {
      id: spotifyAlbum.id,
      title: spotifyAlbum.name,
      artist: spotifyAlbum.artists.map(a => a.name).join(', '),
      coverUrl: spotifyAlbum.images[0]?.url || '',
      releaseYear: new Date(spotifyAlbum.release_date).getFullYear(),
      genre: spotifyAlbum.genres || [],
      averageRating: 0,
      totalRatings: 0,
      tracks: spotifyAlbum.tracks?.items?.map((track, index) => ({
        id: track.id,
        title: track.name,
        duration: Math.floor(track.duration_ms / 1000),
        trackNumber: index + 1,
        previewUrl: track.preview_url
      })) || []
    };
  }

  formatAlbums(spotifyAlbums) {
    return spotifyAlbums.map(album => this.formatAlbum(album));
  }
}

export default new SpotifyService();
