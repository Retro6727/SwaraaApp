import { createContext, useContext, useState, useRef } from 'react';

const MusicContext = createContext();

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

export const MusicProvider = ({ children }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(50);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);

  // Play a specific track
  const playTrack = (track, trackList = []) => {
    setCurrentTrack(track);
    setPlaylist(trackList.length > 0 ? trackList : [track]);
    setCurrentTrackIndex(0);
    setIsPlayerVisible(true);
    setIsPlaying(true);
  };

  // Play an album
  const playAlbum = (album) => {
    if (album.tracks && album.tracks.length > 0) {
      const trackList = album.tracks.map(track => ({
        ...track,
        albumTitle: album.title,
        artist: album.artist,
        cover: album.coverUrl
      }));
      playTrack(trackList[0], trackList);
    }
  };

  // Toggle play/pause
  const togglePlay = () => {
    if (!audioRef.current || !currentTrack) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error => {
        console.error('Error playing audio:', error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  // Next track
  const nextTrack = () => {
    if (playlist.length === 0) return;
    const nextIndex = (currentTrackIndex + 1) % playlist.length;
    setCurrentTrackIndex(nextIndex);
    setCurrentTrack(playlist[nextIndex]);
  };

  // Previous track
  const prevTrack = () => {
    if (playlist.length === 0) return;
    const prevIndex = currentTrackIndex === 0 ? playlist.length - 1 : currentTrackIndex - 1;
    setCurrentTrackIndex(prevIndex);
    setCurrentTrack(playlist[prevIndex]);
  };

  // Seek to position
  const seekTo = (percentage) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = (percentage / 100) * audioRef.current.duration;
    setProgress(percentage);
  };

  // Set volume
  const setVolumeLevel = (level) => {
    setVolume(level);
    if (audioRef.current) {
      audioRef.current.volume = level / 100;
    }
  };

  // Close player
  const closePlayer = () => {
    setIsPlayerVisible(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  // Minimize player (keep playing but hide full interface)
  const minimizePlayer = () => {
    setIsPlayerVisible(false);
  };

  const value = {
    // State
    isPlaying,
    currentTrack,
    playlist,
    currentTrackIndex,
    progress,
    volume,
    duration,
    currentTime,
    isPlayerVisible,
    audioRef,

    // Actions
    playTrack,
    playAlbum,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    setVolumeLevel,
    closePlayer,
    minimizePlayer,
    setIsPlaying,
    setProgress,
    setDuration,
    setCurrentTime,
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
};