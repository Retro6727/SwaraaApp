import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

const STORAGE_KEY = 'swaraa_user_session';

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user session on mount
  useEffect(() => {
    const loadUserSession = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const userData = JSON.parse(stored);
          setUser(userData);
        }
      } catch (error) {
        console.error('Error loading user session:', error);
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setLoading(false);
      }
    };

    loadUserSession();
  }, []);

  // Save user session
  const saveUserSession = (userData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user session:', error);
    }
  };

  // Login function
  const login = async (email) => {
    try {
      // Simulate API call - in real app, this would be an actual API request
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in real app, this would come from the server
      const userData = {
        id: `user_${Date.now()}`,
        email,
        name: email.split('@')[0],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=6366f1&color=fff`,
        joinDate: new Date().toISOString(),
        musicPreferences: {
          favoriteGenres: [],
          followedArtists: [],
          totalRatings: 0,
          totalReviews: 0,
          totalPlaylists: 0
        },
        settings: {
          emailNotifications: true,
          publicProfile: true,
          showActivity: true
        }
      };

      setUser(userData);
      saveUserSession(userData);
      return { success: true, user: userData };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      const newUser = {
        id: `user_${Date.now()}`,
        email: userData.email,
        name: userData.name || userData.email.split('@')[0],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name || userData.email.split('@')[0])}&background=6366f1&color=fff`,
        joinDate: new Date().toISOString(),
        musicPreferences: {
          favoriteGenres: userData.favoriteGenres || [],
          followedArtists: [],
          totalRatings: 0,
          totalReviews: 0,
          totalPlaylists: 0
        },
        settings: {
          emailNotifications: true,
          publicProfile: true,
          showActivity: true
        }
      };

      setUser(newUser);
      saveUserSession(newUser);
      return { success: true, user: newUser };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  // Update user profile
  const updateProfile = (updates) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      ...updates,
      musicPreferences: {
        ...user.musicPreferences,
        ...(updates.musicPreferences || {})
      },
      settings: {
        ...user.settings,
        ...(updates.settings || {})
      }
    };

    setUser(updatedUser);
    saveUserSession(updatedUser);
  };

  // Update music stats
  const updateMusicStats = (statType, increment = 1) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      musicPreferences: {
        ...user.musicPreferences,
        [statType]: (user.musicPreferences[statType] || 0) + increment
      }
    };

    setUser(updatedUser);
    saveUserSession(updatedUser);
  };

  // Add favorite genre
  const addFavoriteGenre = (genre) => {
    if (!user || user.musicPreferences.favoriteGenres.includes(genre)) return;

    const updatedUser = {
      ...user,
      musicPreferences: {
        ...user.musicPreferences,
        favoriteGenres: [...user.musicPreferences.favoriteGenres, genre]
      }
    };

    setUser(updatedUser);
    saveUserSession(updatedUser);
  };

  // Remove favorite genre
  const removeFavoriteGenre = (genre) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      musicPreferences: {
        ...user.musicPreferences,
        favoriteGenres: user.musicPreferences.favoriteGenres.filter(g => g !== genre)
      }
    };

    setUser(updatedUser);
    saveUserSession(updatedUser);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    updateMusicStats,
    addFavoriteGenre,
    removeFavoriteGenre,
    isAuthenticated: !!user
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};