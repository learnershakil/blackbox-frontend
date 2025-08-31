import { useEffect, useCallback } from "react";
import { useAuth } from "@/stores/authStore";

// Token refresh interval (in milliseconds)
const TOKEN_REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes
const TOKEN_EXPIRY_CHECK_INTERVAL = 60 * 1000; // 1 minute

// Hook to handle automatic token refresh and auth persistence
export const useAuthPersistence = () => {
  const { 
    isAuthenticated, 
    token, 
    refreshToken, 
    getCurrentUser, 
    logout 
  } = useAuth();

  // Function to check if token needs refresh
  const checkTokenExpiry = useCallback(async () => {
    if (!token || !isAuthenticated) {
      return;
    }

    try {
      // Decode JWT to check expiry (basic implementation)
      const base64Url = token.split('.')[1];
      if (!base64Url) {
        logout();
        return;
      }

      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const decoded = JSON.parse(jsonPayload);
      const currentTime = Date.now() / 1000;

      // If token expires in the next 5 minutes, refresh it
      if (decoded.exp && decoded.exp - currentTime < 300) {
        const success = await refreshToken();
        if (!success) {
          logout();
        }
      }
    } catch (error) {
      // If we can't decode the token, it's probably invalid
      console.error('Error checking token expiry:', error);
      logout();
    }
  }, [token, isAuthenticated, refreshToken, logout]);

  // Function to refresh user data
  const refreshUserData = useCallback(async () => {
    if (isAuthenticated && token) {
      try {
        await getCurrentUser();
      } catch (error) {
        console.error('Error refreshing user data:', error);
      }
    }
  }, [isAuthenticated, token, getCurrentUser]);

  // Set up automatic token refresh
  useEffect(() => {
    if (!isAuthenticated || !token) {
      return;
    }

    // Initial check
    checkTokenExpiry();

    // Set up interval for token expiry checks
    const expiryInterval = setInterval(checkTokenExpiry, TOKEN_EXPIRY_CHECK_INTERVAL);

    // Set up interval for token refresh
    const refreshInterval = setInterval(async () => {
      if (isAuthenticated && token) {
        await refreshToken();
      }
    }, TOKEN_REFRESH_INTERVAL);

    // Cleanup intervals
    return () => {
      clearInterval(expiryInterval);
      clearInterval(refreshInterval);
    };
  }, [isAuthenticated, token, checkTokenExpiry, refreshToken]);

  // Refresh user data on mount if authenticated
  useEffect(() => {
    refreshUserData();
  }, [refreshUserData]);

  // Handle visibility change (when user comes back to tab)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && isAuthenticated && token) {
        checkTokenExpiry();
        refreshUserData();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isAuthenticated, token, checkTokenExpiry, refreshUserData]);

  // Handle online/offline events
  useEffect(() => {
    const handleOnline = () => {
      if (isAuthenticated && token) {
        checkTokenExpiry();
        refreshUserData();
      }
    };

    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, [isAuthenticated, token, checkTokenExpiry, refreshUserData]);

  return {
    isAuthenticated,
    token,
    checkTokenExpiry,
    refreshUserData,
  };
};

export default useAuthPersistence;