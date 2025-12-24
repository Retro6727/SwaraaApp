// Sample music data for development and testing
import { Album, Track } from '../models/Music.js';

export const sampleAlbums = [
  {
    id: 'album_1',
    title: 'Abbey Road',
    artist: 'The Beatles',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 1969,
    genre: ['Rock', 'Pop'],
    averageRating: 4.8,
    totalRatings: 1247,
    tracks: [
      { id: 'track_1', title: 'Come Together', duration: 259, trackNumber: 1 },
      { id: 'track_2', title: 'Something', duration: 183, trackNumber: 2 },
      { id: 'track_3', title: 'Maxwell\'s Silver Hammer', duration: 207, trackNumber: 3 },
      { id: 'track_4', title: 'Oh! Darling', duration: 206, trackNumber: 4 },
      { id: 'track_5', title: 'Here Comes the Sun', duration: 185, trackNumber: 5 }
    ]
  },
  {
    id: 'album_2',
    title: 'Dark Side of the Moon',
    artist: 'Pink Floyd',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop',
    releaseYear: 1973,
    genre: ['Progressive Rock', 'Psychedelic'],
    averageRating: 4.9,
    totalRatings: 2156,
    tracks: [
      { id: 'track_6', title: 'Speak to Me', duration: 90, trackNumber: 1 },
      { id: 'track_7', title: 'Breathe', duration: 163, trackNumber: 2 },
      { id: 'track_8', title: 'On the Run', duration: 216, trackNumber: 3 },
      { id: 'track_9', title: 'Time', duration: 413, trackNumber: 4 },
      { id: 'track_10', title: 'Money', duration: 382, trackNumber: 5 }
    ]
  },
  {
    id: 'album_3',
    title: 'Thriller',
    artist: 'Michael Jackson',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 1982,
    genre: ['Pop', 'R&B'],
    averageRating: 4.7,
    totalRatings: 3421,
    tracks: [
      { id: 'track_11', title: 'Wanna Be Startin\' Somethin\'', duration: 363, trackNumber: 1 },
      { id: 'track_12', title: 'Baby Be Mine', duration: 260, trackNumber: 2 },
      { id: 'track_13', title: 'The Girl Is Mine', duration: 242, trackNumber: 3 },
      { id: 'track_14', title: 'Thriller', duration: 357, trackNumber: 4 },
      { id: 'track_15', title: 'Beat It', duration: 258, trackNumber: 5 }
    ]
  },
  {
    id: 'album_4',
    title: 'Nevermind',
    artist: 'Nirvana',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 1991,
    genre: ['Grunge', 'Alternative Rock'],
    averageRating: 4.6,
    totalRatings: 1876,
    tracks: [
      { id: 'track_16', title: 'Smells Like Teen Spirit', duration: 301, trackNumber: 1 },
      { id: 'track_17', title: 'In Bloom', duration: 254, trackNumber: 2 },
      { id: 'track_18', title: 'Come as You Are', duration: 219, trackNumber: 3 },
      { id: 'track_19', title: 'Breed', duration: 183, trackNumber: 4 },
      { id: 'track_20', title: 'Lithium', duration: 257, trackNumber: 5 }
    ]
  },
  {
    id: 'album_5',
    title: 'Back to Black',
    artist: 'Amy Winehouse',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 2006,
    genre: ['Soul', 'R&B'],
    averageRating: 4.5,
    totalRatings: 987,
    tracks: [
      { id: 'track_21', title: 'Rehab', duration: 213, trackNumber: 1 },
      { id: 'track_22', title: 'You Know I\'m No Good', duration: 257, trackNumber: 2 },
      { id: 'track_23', title: 'Me & Mr Jones', duration: 152, trackNumber: 3 },
      { id: 'track_24', title: 'Just Friends', duration: 193, trackNumber: 4 },
      { id: 'track_25', title: 'Back to Black', duration: 240, trackNumber: 5 }
    ]
  },
  {
    id: 'album_6',
    title: 'Random Access Memories',
    artist: 'Daft Punk',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 2013,
    genre: ['Electronic', 'Disco'],
    averageRating: 4.4,
    totalRatings: 1543,
    tracks: [
      { id: 'track_26', title: 'Give Life Back to Music', duration: 274, trackNumber: 1 },
      { id: 'track_27', title: 'The Game of Love', duration: 321, trackNumber: 2 },
      { id: 'track_28', title: 'Giorgio by Moroder', duration: 544, trackNumber: 3 },
      { id: 'track_29', title: 'Within', duration: 228, trackNumber: 4 },
      { id: 'track_30', title: 'Get Lucky', duration: 247, trackNumber: 5 }
    ]
  },
  {
    id: 'album_7',
    title: 'Kind of Blue',
    artist: 'Miles Davis',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 1959,
    genre: ['Jazz', 'Modal Jazz'],
    averageRating: 4.8,
    totalRatings: 756,
    tracks: [
      { id: 'track_31', title: 'So What', duration: 562, trackNumber: 1 },
      { id: 'track_32', title: 'Freddie Freeloader', duration: 578, trackNumber: 2 },
      { id: 'track_33', title: 'Blue in Green', duration: 337, trackNumber: 3 },
      { id: 'track_34', title: 'All Blues', duration: 691, trackNumber: 4 },
      { id: 'track_35', title: 'Flamenco Sketches', duration: 562, trackNumber: 5 }
    ]
  },
  {
    id: 'album_8',
    title: 'The Chronic',
    artist: 'Dr. Dre',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    releaseYear: 1992,
    genre: ['Hip Hop', 'G-Funk'],
    averageRating: 4.3,
    totalRatings: 1234,
    tracks: [
      { id: 'track_36', title: 'The Chronic (Intro)', duration: 115, trackNumber: 1 },
      { id: 'track_37', title: 'Fuck wit Dre Day', duration: 293, trackNumber: 2 },
      { id: 'track_38', title: 'Let Me Ride', duration: 263, trackNumber: 3 },
      { id: 'track_39', title: 'The Day the Niggaz Took Over', duration: 299, trackNumber: 4 },
      { id: 'track_40', title: 'Nuthin\' but a \'G\' Thang', duration: 238, trackNumber: 5 }
    ]
  }
];

// Function to get sample albums
export const getSampleAlbums = () => {
  return sampleAlbums.map(albumData => Album.fromJSON(albumData));
};

// Function to get albums by genre
export const getAlbumsByGenre = (genre) => {
  return sampleAlbums
    .filter(album => album.genre.some(g => g.toLowerCase().includes(genre.toLowerCase())))
    .map(albumData => Album.fromJSON(albumData));
};

// Function to search albums
export const searchAlbums = (query) => {
  const searchTerm = query.toLowerCase();
  return sampleAlbums
    .filter(album => 
      album.title.toLowerCase().includes(searchTerm) ||
      album.artist.toLowerCase().includes(searchTerm) ||
      album.genre.some(g => g.toLowerCase().includes(searchTerm))
    )
    .map(albumData => Album.fromJSON(albumData));
};

// Function to get featured albums (highest rated)
export const getFeaturedAlbums = (limit = 6) => {
  return sampleAlbums
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, limit)
    .map(albumData => Album.fromJSON(albumData));
};

// Function to get new releases (most recent)
export const getNewReleases = (limit = 6) => {
  return sampleAlbums
    .sort((a, b) => b.releaseYear - a.releaseYear)
    .slice(0, limit)
    .map(albumData => Album.fromJSON(albumData));
};