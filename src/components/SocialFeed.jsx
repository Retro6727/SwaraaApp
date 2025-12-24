import React, { useState, useEffect } from 'react';
import { FaHeart, FaComment, FaShare, FaUser, FaMusic, FaList, FaStar } from 'react-icons/fa';
import { MusicService } from '../services/MusicService.js';

const SocialFeed = ({ userId = 'user1', limit = 20 }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [likedActivities, setLikedActivities] = useState(new Set());

  useEffect(() => {
    loadActivityFeed();
  }, [userId]);

  const loadActivityFeed = async () => {
    setLoading(true);
    try {
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 500));
      const feed = MusicService.getUserActivityFeed(userId, limit);
      setActivities(feed);
    } catch (error) {
      console.error('Error loading activity feed:', error);
      setActivities([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = (activityId) => {
    const newLiked = new Set(likedActivities);
    if (newLiked.has(activityId)) {
      newLiked.delete(activityId);
    } else {
      newLiked.add(activityId);
    }
    setLikedActivities(newLiked);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'rating':
        return <FaStar className="text-yellow-500" />;
      case 'review':
        return <FaComment className="text-blue-500" />;
      case 'playlist_created':
        return <FaList className="text-green-500" />;
      case 'playlist_updated':
        return <FaMusic className="text-purple-500" />;
      default:
        return <FaUser className="text-gray-500" />;
    }
  };

  const getActivityText = (activity) => {
    const { type, data } = activity;
    const userName = `User_${activity.userId}`;

    switch (type) {
      case 'rating':
        return (
          <span>
            <strong>{userName}</strong> rated{' '}
            <strong>{data.albumTitle}</strong> {data.rating} stars
          </span>
        );
      case 'review':
        return (
          <span>
            <strong>{userName}</strong> reviewed{' '}
            <strong>{data.albumTitle}</strong>
          </span>
        );
      case 'playlist_created':
        return (
          <span>
            <strong>{userName}</strong> created playlist{' '}
            <strong>{data.playlistTitle}</strong>
          </span>
        );
      case 'playlist_updated':
        return (
          <span>
            <strong>{userName}</strong> updated playlist{' '}
            <strong>{data.playlistTitle}</strong>
          </span>
        );
      default:
        return <span><strong>{userName}</strong> had some activity</span>;
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm border animate-pulse">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🎵</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No Activity Yet</h3>
        <p className="text-gray-500">
          Follow other users to see their music activity in your feed.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="bg-white rounded-lg p-4 shadow-sm border hover:shadow-md transition-shadow">
          <div className="flex items-start space-x-3">
            {/* Activity Icon */}
            <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              {getActivityIcon(activity.type)}
            </div>

            {/* Activity Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-900">
                  {getActivityText(activity)}
                </p>
                <span className="text-xs text-gray-500">
                  {formatTimestamp(activity.timestamp)}
                </span>
              </div>

              {/* Activity Details */}
              {activity.type === 'review' && activity.data.reviewText && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700 italic">
                    "{activity.data.reviewText}"
                  </p>
                  <div className="flex items-center mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        className={`w-3 h-3 ${
                          i < activity.data.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activity.type === 'playlist_created' && activity.data.description && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    {activity.data.description}
                  </p>
                </div>
              )}

              {/* Interaction Buttons */}
              <div className="flex items-center space-x-4 mt-3">
                <button
                  onClick={() => handleLike(activity.id)}
                  className={`flex items-center space-x-1 text-sm transition-colors ${
                    likedActivities.has(activity.id)
                      ? 'text-red-500 hover:text-red-600'
                      : 'text-gray-500 hover:text-red-500'
                  }`}
                >
                  <FaHeart className={likedActivities.has(activity.id) ? 'fill-current' : ''} />
                  <span>Like</span>
                </button>

                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-500 transition-colors">
                  <FaComment />
                  <span>Comment</span>
                </button>

                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-green-500 transition-colors">
                  <FaShare />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SocialFeed;