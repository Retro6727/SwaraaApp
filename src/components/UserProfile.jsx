import React, { useState, useEffect } from 'react';
import { FaUser, FaMusic, FaHeart, FaStar, FaList, FaUsers, FaCalendar } from 'react-icons/fa';
import { MusicService } from '../services/MusicService.js';
import UserFollowButton from './UserFollowButton.jsx';
import SocialFeed from './SocialFeed.jsx';

const UserProfile = ({ 
  userId, 
  currentUserId = 'user1',
  onClose 
}) => {
  const [userStats, setUserStats] = useState({
    totalRatings: 0,
    totalReviews: 0,
    totalPlaylists: 0,
    averageRating: 0,
    followersCount: 0,
    followingCount: 0,
    joinDate: new Date().toISOString()
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [activeTab, setActiveTab] = useState('activity');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadUserProfile();
    }
  }, [userId]);

  const loadUserProfile = async () => {
    setLoading(true);
    try {
      // Get user statistics
      const activity = MusicService.getUserActivity(userId);
      const playlists = MusicService.getUserPlaylists(userId);
      const follows = MusicService.getUserFollows(userId);
      
      // Calculate stats from activity
      const ratings = activity.filter(a => a.type === 'rating');
      const reviews = activity.filter(a => a.type === 'review');
      const avgRating = ratings.length > 0 
        ? ratings.reduce((sum, r) => sum + r.data.rating, 0) / ratings.length 
        : 0;

      // Count followers (users who follow this user)
      let followersCount = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('twixtalks_follows_')) {
          const userFollows = JSON.parse(localStorage.getItem(key) || '[]');
          if (userFollows.includes(userId)) {
            followersCount++;
          }
        }
      }

      setUserStats({
        totalRatings: ratings.length,
        totalReviews: reviews.length,
        totalPlaylists: playlists.length,
        averageRating: Math.round(avgRating * 10) / 10,
        followersCount,
        followingCount: follows.length,
        joinDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
      });

      setRecentActivity(activity.slice(0, 10));
    } catch (error) {
      console.error('Error loading user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatJoinDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 animate-pulse">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-gray-300 rounded-full"></div>
          <div className="flex-1 space-y-2">
            <div className="h-6 bg-gray-300 rounded w-1/3"></div>
            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="text-center">
              <div className="h-8 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <FaUser className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">User_{userId}</h2>
              <p className="text-blue-100 flex items-center">
                <FaCalendar className="w-4 h-4 mr-2" />
                Joined {formatJoinDate(userStats.joinDate)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <UserFollowButton
              currentUserId={currentUserId}
              targetUserId={userId}
              targetUserName={`User_${userId}`}
              variant="secondary"
            />
            {onClose && (
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 text-xl"
                aria-label="Close profile"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="p-6 border-b">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mx-auto mb-2">
              <FaStar className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{userStats.totalRatings}</div>
            <div className="text-sm text-gray-500">Ratings</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-2">
              <FaMusic className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{userStats.totalReviews}</div>
            <div className="text-sm text-gray-500">Reviews</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-2">
              <FaList className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{userStats.totalPlaylists}</div>
            <div className="text-sm text-gray-500">Playlists</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-2">
              <FaHeart className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{userStats.averageRating}</div>
            <div className="text-sm text-gray-500">Avg Rating</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mx-auto mb-2">
              <FaUsers className="w-6 h-6 text-indigo-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{userStats.followersCount}</div>
            <div className="text-sm text-gray-500">Followers</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-lg mx-auto mb-2">
              <FaUsers className="w-6 h-6 text-pink-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{userStats.followingCount}</div>
            <div className="text-sm text-gray-500">Following</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="flex space-x-8 px-6">
          {[
            { key: 'activity', label: 'Recent Activity', count: recentActivity.length },
            { key: 'playlists', label: 'Playlists', count: userStats.totalPlaylists },
            { key: 'reviews', label: 'Reviews', count: userStats.totalReviews }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-2 bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'activity' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            {recentActivity.length > 0 ? (
              <SocialFeed userId={userId} limit={10} />
            ) : (
              <div className="text-center py-8">
                <div className="text-gray-400 text-4xl mb-2">🎵</div>
                <p className="text-gray-500">No recent activity</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'playlists' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Public Playlists</h3>
            <div className="text-center py-8">
              <div className="text-gray-400 text-4xl mb-2">🎵</div>
              <p className="text-gray-500">Playlist view coming soon</p>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Reviews</h3>
            <div className="text-center py-8">
              <div className="text-gray-400 text-4xl mb-2">📝</div>
              <p className="text-gray-500">Review history coming soon</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;