import { useEffect } from 'react';
import { FaPlay, FaPause, FaStepBackward, FaStepForward, FaVolumeUp, FaRandom, FaRedo, FaTimes, FaExpand } from 'react-icons/fa';
import { useMusic } from '../contexts/MusicContext.jsx';

const MusicPlayer = () => {
  const {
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
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    setVolumeLevel,
    closePlayer,
    setIsPlaying,
    setProgress,
    setDuration,
    setCurrentTime,
  } = useMusic();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      const percentage = (audio.currentTime / audio.duration) * 100;
      setProgress(percentage || 0);
    };

    const updateDuration = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      nextTrack();
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [currentTrackIndex, audioRef, nextTrack, setIsPlaying, setProgress, setDuration, setCurrentTime]);

  const handleSeek = (e) => {
    const value = e.target.value;
    seekTo(value);
  };

  const handleVolumeChange = (e) => {
    const value = e.target.value;
    setVolumeLevel(value);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!isPlayerVisible || !currentTrack) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md relative">
        {/* Audio Element */}
        <audio
          ref={audioRef}
          src={currentTrack.src || currentTrack.previewUrl || "/music/sample.mp3"}
          autoPlay={isPlaying}
        />

        {/* Close Button */}
        <button
          onClick={closePlayer}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <FaTimes size={20} />
        </button>

        {/* Album Art */}
        <div className="text-center mb-6">
          <img
            src={currentTrack.cover || currentTrack.albumCover || "https://via.placeholder.com/300x300/6366f1/ffffff?text=♪"}
            alt={currentTrack.title}
            className="w-64 h-64 mx-auto rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Track Info */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">{currentTrack.title}</h2>
          <p className="text-gray-400 text-lg">{currentTrack.artist}</p>
          {currentTrack.albumTitle && (
            <p className="text-gray-500 text-sm">from {currentTrack.albumTitle}</p>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-sm text-gray-400 mt-2">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <button
            onClick={prevTrack}
            className="text-gray-400 hover:text-white transition-colors p-2"
            title="Previous Track"
            disabled={playlist.length <= 1}
          >
            <FaStepBackward size={20} />
          </button>

          <button
            onClick={togglePlay}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 transition-colors shadow-lg"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <FaPause size={24} /> : <FaPlay size={24} />}
          </button>

          <button
            onClick={nextTrack}
            className="text-gray-400 hover:text-white transition-colors p-2"
            title="Next Track"
            disabled={playlist.length <= 1}
          >
            <FaStepForward size={20} />
          </button>
        </div>

        {/* Secondary Controls */}
        <div className="flex items-center justify-between mb-4">
          <button className="text-gray-400 hover:text-white transition-colors p-2" title="Shuffle">
            <FaRandom size={16} />
          </button>
          
          <div className="flex items-center gap-2 flex-1 mx-4">
            <FaVolumeUp className="text-gray-400" size={16} />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <button className="text-gray-400 hover:text-white transition-colors p-2" title="Repeat">
            <FaRedo size={16} />
          </button>
        </div>

        {/* Playlist Preview */}
        {playlist.length > 1 && (
          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-white font-semibold mb-3">Up Next ({playlist.length} tracks)</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {playlist.map((track, index) => (
                <div
                  key={track.id || index}
                  onClick={() => {
                    // Switch to this track
                    // You can implement track switching here
                  }}
                  className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-colors ${
                    index === currentTrackIndex 
                      ? 'bg-blue-600 text-white' 
                      : 'hover:bg-gray-700 text-gray-300'
                  }`}
                >
                  <img
                    src={track.cover || track.albumCover || "https://via.placeholder.com/32x32/6366f1/ffffff?text=♪"}
                    alt={track.title}
                    className="w-8 h-8 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{track.title}</p>
                    <p className="text-xs opacity-75 truncate">{track.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;