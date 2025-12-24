import React, { useState, useEffect } from 'react';
import { FaPlay, FaHeart, FaShare, FaPlus, FaArrowRight, FaMusic, FaUsers, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { MusicService } from '../services/MusicService.js';
import AlbumCard from '../components/AlbumCard.jsx';
import SocialFeed from '../components/SocialFeed.jsx';
import AlbumDetail from '../components/AlbumDetail.jsx';
import { useUser } from '../contexts/UserContext.jsx';

const MusicHomepage = () => {
  const [featuredAlbums, setFeaturedAlbums] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [trendingAlbums, setTrendingAlbums] = useState([]);
  const [musicStats, setMusicStats] = useState({});
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, updateMusicStats } = useUser();
  const currentUserId = user?.id || 'guest';

  useEffect(() => {
    loadHomepageData();
  }, []);

  const loadHomepageData = async () => {
    setLoading(true);
    try {
      // Simulate loading delay for better UX
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Load different album sections
      const featured = MusicService.getFeaturedAlbums(6);
      const newAlbums = MusicService.getNewReleases(6);
      const trending = MusicService.getSortedAlbums('popularity').slice(0, 6);
      const stats = MusicService.getMusicStats();

      setFeaturedAlbums(featured);
      setNewReleases(newAlbums);
      setTrendingAlbums(trending);
      setMusicStats(stats);
    } catch (error) {
      console.error('Error loading homepage data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAlbumClick = (album) => {
    setSelectedAlbum(album);
  };

  const closeAlbumDetail = () => {
    setSelectedAlbum(null);
  };

  const handleQuickRate = (albumId, rating) => {
    try {
      MusicService.rateAlbum(albumId, currentUserId, rating);
      // Update user stats
      if (user) {
        updateMusicStats('totalRatings');
      }
      // Refresh data to show updated ratings
      loadHomepageData();
    } catch (error) {
      console.error('Error rating album:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto p-6">
          {/* Loading Hero */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 animate-pulse">
            <div className="h-12 bg-gray-300 rounded w-1/3 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-2/3 mb-6"></div>
            <div className="flex space-x-4">
              <div className="h-10 bg-gray-300 rounded w-32"></div>
              <div className="h-10 bg-gray-300 rounded w-32"></div>
            </div>
          </div>

          {/* Loading Sections */}
          {Array.from({ length: 3 }).map((_, sectionIndex) => (
            <div key={sectionIndex} className="mb-12">
              <div className="h-8 bg-gray-300 rounded w-1/4 mb-6 animate-pulse"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm animate-pulse">
                    <div className="w-full h-48 bg-gray-300 rounded mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl shadow-xl text-white p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Discover Your Next Favorite Album
              </h1>
              <p className="text-xl text-blue-100 mb-6">
                Explore thousands of albums, connect with music lovers, and build your perfect playlists.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/browse"
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  <FaMusic className="mr-2" />
                  Browse Albums
                </Link>
                <Link
                  to="/social"
                  className="inline-flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-400 transition-colors"
                >
                  <FaUsers className="mr-2" />
                  Join Community
                </Link>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-transparent bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">{musicStats.totalAlbums || 0}</div>
                <div className="text-blue-100">Albums</div>
              </div>
              <div className="bg-transparent bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">{musicStats.totalTracks || 0}</div>
                <div className="text-blue-100">Tracks</div>
              </div>
              <div className="bg-transparent bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">{musicStats.totalRatings || 0}</div>
                <div className="text-blue-100">Ratings</div>
              </div>
              <div className="bg-transparent bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">{musicStats.averageAlbumRating?.toFixed(1) || '0.0'}</div>
                <div className="text-blue-100">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Albums Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Albums</h2>
              <p className="text-gray-600">Handpicked favorites from our community</p>
            </div>
            <Link
              to="/albums"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All <FaArrowRight className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {featuredAlbums.map(album => (
              <AlbumCard
                key={album.id}
                album={album}
                onAlbumClick={handleAlbumClick}
                onQuickRate={handleQuickRate}
                showQuickActions={true}
              />
            ))}
          </div>
        </section>

        {/* New Releases Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">New Releases</h2>
              <p className="text-gray-600">Fresh music just added to our catalog</p>
            </div>
            <Link
              to="/browse?sort=year"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All <FaArrowRight className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {newReleases.map(album => (
              <AlbumCard
                key={album.id}
                album={album}
                onAlbumClick={handleAlbumClick}
                onQuickRate={handleQuickRate}
                showQuickActions={true}
              />
            ))}
          </div>
        </section>

        {/* Trending Albums Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
              <p className="text-gray-600">Most popular albums this week</p>
            </div>
            <Link
              to="/browse?sort=popularity"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All <FaArrowRight className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {trendingAlbums.map(album => (
              <AlbumCard
                key={album.id}
                album={album}
                onAlbumClick={handleAlbumClick}
                onQuickRate={handleQuickRate}
                showQuickActions={true}
              />
            ))}
          </div>
        </section>

        {/* Social Feed Section */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Social Feed */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Community Activity</h2>
                  <p className="text-gray-600">See what music lovers are discovering</p>
                </div>
                <Link
                  to="/social"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                >
                  View All <FaArrowRight className="ml-2" />
                </Link>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <SocialFeed userId={currentUserId} limit={5} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    to="/playlists"
                    className="flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <FaPlus className="text-blue-600 mr-3" />
                    <span className="font-medium text-gray-900">Create Playlist</span>
                  </Link>
                  <Link
                    to="/browse"
                    className="flex items-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <FaMusic className="text-green-600 mr-3" />
                    <span className="font-medium text-gray-900">Discover Music</span>
                  </Link>
                  <Link
                    to="/social"
                    className="flex items-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <FaUsers className="text-purple-600 mr-3" />
                    <span className="font-medium text-gray-900">Find Friends</span>
                  </Link>
                </div>
              </div>

              {/* Top Genres */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Popular Genres</h3>
                <div className="space-y-2">
                  {['Rock', 'Pop', 'Hip-Hop', 'Electronic', 'Jazz'].map(genre => (
                    <Link
                      key={genre}
                      to={`/browse?genre=${genre}`}
                      className="block p-2 text-gray-700 hover:bg-gray-50 rounded transition-colors"
                    >
                      {genre}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Activity</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  {MusicService.getUserActivity(currentUserId).slice(0, 3).map((activity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <FaStar className="text-yellow-500 flex-shrink-0" />
                      <span>
                        {activity.type === 'rating' && `Rated ${activity.data.albumTitle}`}
                        {activity.type === 'review' && `Reviewed ${activity.data.albumTitle}`}
                        {activity.type === 'playlist_created' && `Created ${activity.data.playlistTitle}`}
                      </span>
                    </div>
                  ))}
                  {MusicService.getUserActivity(currentUserId).length === 0 && (
                    <p className="text-gray-500 italic">No recent activity</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Dive Deeper?
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Join thousands of music enthusiasts sharing their passion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/registration"
              className="inline-flex items-center px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              to="/browse"
              className="inline-flex items-center px-8 py-3 bg-gray-100 text-gray-900 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              Explore Albums
            </Link>
          </div>
        </section>
      </div>

      {/* Album Detail Modal */}
      {selectedAlbum && (
        <AlbumDetail
          album={selectedAlbum}
          onClose={closeAlbumDetail}
          onRate={handleQuickRate}
        />
      )}
    </div>
  );
};

export default MusicHomepage;