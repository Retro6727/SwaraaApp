import React, { useState, useEffect } from 'react';
import { FaUserPlus, FaUserMinus, FaCheck } from 'react-icons/fa';
import { MusicService } from '../services/MusicService.js';

const UserFollowButton = ({ 
  currentUserId = 'user1', 
  targetUserId, 
  targetUserName = `User_${targetUserId}`,
  size = 'medium', // 'small', 'medium', 'large'
  variant = 'primary' // 'primary', 'secondary', 'minimal'
}) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    checkFollowStatus();
  }, [currentUserId, targetUserId]);

  const checkFollowStatus = () => {
    if (!currentUserId || !targetUserId || currentUserId === targetUserId) {
      return;
    }

    try {
      const follows = MusicService.getUserFollows(currentUserId);
      setIsFollowing(follows.includes(targetUserId));
    } catch (error) {
      console.error('Error checking follow status:', error);
    }
  };

  const handleFollowToggle = async () => {
    if (!currentUserId || !targetUserId || currentUserId === targetUserId) {
      return;
    }

    setIsLoading(true);
    try {
      let success;
      if (isFollowing) {
        success = MusicService.unfollowUser(currentUserId, targetUserId);
      } else {
        success = MusicService.followUser(currentUserId, targetUserId);
      }

      if (success) {
        setIsFollowing(!isFollowing);
        
        // Show confirmation for new follows
        if (!isFollowing) {
          setShowConfirmation(true);
          setTimeout(() => setShowConfirmation(false), 2000);
        }

        // Add activity for following
        if (!isFollowing) {
          MusicService.addUserActivity(currentUserId, 'user_followed', {
            targetUserId,
            targetUserName
          });
        }
      }
    } catch (error) {
      console.error('Error toggling follow:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Don't show button for self
  if (!targetUserId || currentUserId === targetUserId) {
    return null;
  }

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'px-2 py-1 text-xs';
      case 'large':
        return 'px-6 py-3 text-base';
      default:
        return 'px-4 py-2 text-sm';
    }
  };

  const getVariantClasses = () => {
    if (showConfirmation) {
      return 'bg-green-600 text-white border-green-600 hover:bg-green-700';
    }

    if (isFollowing) {
      switch (variant) {
        case 'secondary':
          return 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300';
        case 'minimal':
          return 'bg-transparent text-gray-600 border-gray-300 hover:text-red-600 hover:border-red-300';
        default:
          return 'bg-blue-100 text-blue-700 border-blue-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300';
      }
    } else {
      switch (variant) {
        case 'secondary':
          return 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50';
        case 'minimal':
          return 'bg-transparent text-blue-600 border-blue-300 hover:bg-blue-50';
        default:
          return 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700';
      }
    }
  };

  const getButtonContent = () => {
    if (showConfirmation) {
      return (
        <>
          <FaCheck className="w-3 h-3" />
          <span>Following!</span>
        </>
      );
    }

    if (isFollowing) {
      return (
        <>
          <FaUserMinus className="w-3 h-3" />
          <span>Unfollow</span>
        </>
      );
    } else {
      return (
        <>
          <FaUserPlus className="w-3 h-3" />
          <span>Follow</span>
        </>
      );
    }
  };

  return (
    <button
      onClick={handleFollowToggle}
      disabled={isLoading}
      className={`
        inline-flex items-center space-x-2 font-medium rounded-lg border transition-all duration-200
        ${getSizeClasses()}
        ${getVariantClasses()}
        ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
      `}
      aria-label={isFollowing ? `Unfollow ${targetUserName}` : `Follow ${targetUserName}`}
    >
      {isLoading ? (
        <>
          <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </>
      ) : (
        getButtonContent()
      )}
    </button>
  );
};

export default UserFollowButton;