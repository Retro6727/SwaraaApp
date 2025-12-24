import React, { useState, useEffect } from 'react';
import { FaUsers, FaStream, FaSearch, FaUser } from 'react-icons/fa';
import SocialFeed from '../components/SocialFeed.jsx';
import UserFollowButton from '../components/UserFollowButton.jsx';
import UserProfile from '../components/UserProfile.jsx';
import { MusicService } from '../services/MusicService.js';

const Social = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [currentUserId] = useState('user1'); // In real app, get from auth context
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const [followingUsers, setFollowingUsers] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadSocialData();
  }, [currentUserId]);

  const loadSocialData = () => {
    try {
      // Get users the current user is following
      const following = MusicService.getUserFollows(currentUserId);
      setFollowingUsers(following);

      // Generate suggested users (simulate discovery)
      const allUserIds = ['user2', 'user3', 'user4', 'user5', 'user6', 'user7', 'user8'];
      const suggested = allUserIds
        .filter(id => id !== currentUserId && !following.includes(id))
        .slice(0, 5);
      setSuggestedUsers(suggested);
    } catch (error) {
      console.error('Error loading social data:', error);
    }
  };

  const handleUserClick = (userId) => {
    setSelectedProfile(userId);
  };

  const closeProfile = () => {
    setSelectedProfile(null);
  };

  const generateUserActivity = (userId) => {
    // Simulate some activity for demo users
    const activities = [
      { type: 'rating', albumTitle: 'Random Album', rating: Math.floor(Math.random() * 5) + 1 },
      { type: 'review', albumTitle: 'Another Album', rating: 4, reviewText: 'Great music!' },
      { type: 'playlist_created', playlistTitle: 'My Favorites', description: 'Best songs ever' }
    ];
    
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    MusicService.addUserActivity(userId, randomActivity.type, randomActivity);
  };

  // Generate some demo activity for suggested users
  useEffect(() => {
    suggestedUsers.forEach(userId => {
      if (Math.random() > 0.7) { // 30% chance to generate activity
        generateUserActivity(userId);
      }
    });
  }, [suggestedUsers]);

  if (selectedProfile) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <UserProfile
          userId={selectedProfile}
          currentUserId={currentUserId}
          onClose={closeProfile}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Hub</h1>
        <p className="text-gray-600">Connect with music lovers and discover new sounds together</p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {[
            { key: 'feed', label: 'Activity Feed', icon: FaStream },
            { key: 'discover', label: 'Discover Users', icon: FaUsers },
            { key: 'following', label: 'Following', icon: FaUser }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {activeTab === 'feed' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Your Activity Feed</h2>
                <button
                  onClick={() => window.location.reload()}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Refresh
                </button>
              </div>
              <SocialFeed userId={currentUserId} limit={20} />
            </div>
          )}

          {activeTab === 'discover' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">Discover Music Lovers</h2>
                
                {/* Search Users */}
                <div className="relative mb-4">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Suggested Users */}
              <div className="space-y-4">
                {suggestedUsers.map(userId => (
                  <div key={userId} className="bg-white rounded-lg p-4 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {userId.slice(-1)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">User_{userId}</h3>
                          <p className="text-sm text-gray-500">
                            Music enthusiast • {Math.floor(Math.random() * 50) + 10} ratings
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleUserClick(userId)}
                          className="px-3 py-1 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          View Profile
                        </button>
                        <UserFollowButton
                          currentUserId={currentUserId}
                          targetUserId={userId}
                          size="small"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {suggestedUsers.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">👥</div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">No New Users</h3>
                    <p className="text-gray-500">Check back later for new music lovers to follow!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'following' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold">Following ({followingUsers.length})</h2>
              </div>

              <div className="space-y-4">
                {followingUsers.map(userId => (
                  <div key={userId} className="bg-white rounded-lg p-4 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {userId.slice(-1)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">User_{userId}</h3>
                          <p className="text-sm text-gray-500">Following since recently</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleUserClick(userId)}
                          className="px-3 py-1 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          View Profile
                        </button>
                        <UserFollowButton
                          currentUserId={currentUserId}
                          targetUserId={userId}
                          size="small"
                          variant="secondary"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {followingUsers.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">👥</div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">Not Following Anyone Yet</h3>
                    <p className="text-gray-500 mb-4">
                      Start following other music lovers to see their activity in your feed.
                    </p>
                    <button
                      onClick={() => setActiveTab('discover')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Discover Users
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg p-4 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-3">Your Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Following</span>
                <span className="font-semibold">{followingUsers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Activity Items</span>
                <span className="font-semibold">{MusicService.getUserActivity(currentUserId).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Playlists</span>
                <span className="font-semibold">{MusicService.getUserPlaylists(currentUserId).length}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity Summary */}
          <div className="bg-white rounded-lg p-4 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-3">Recent Activity</h3>
            <div className="space-y-2 text-sm">
              {MusicService.getUserActivity(currentUserId).slice(0, 3).map((activity, index) => (
                <div key={index} className="text-gray-600">
                  {activity.type === 'rating' && `Rated ${activity.data.albumTitle}`}
                  {activity.type === 'review' && `Reviewed ${activity.data.albumTitle}`}
                  {activity.type === 'playlist_created' && `Created ${activity.data.playlistTitle}`}
                </div>
              ))}
              {MusicService.getUserActivity(currentUserId).length === 0 && (
                <p className="text-gray-500 italic">No recent activity</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg p-4 shadow-sm border">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => window.location.href = '/albums'}
                className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded transition-colors"
              >
                Browse Albums
              </button>
              <button
                onClick={() => window.location.href = '/playlists'}
                className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded transition-colors"
              >
                Manage Playlists
              </button>
              <button
                onClick={() => setActiveTab('discover')}
                className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded transition-colors"
              >
                Find New Users
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Social;