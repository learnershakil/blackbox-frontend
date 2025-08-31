import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User, LoginRequest, RegisterRequest, UpdateProfileRequest } from "@/types";
import { authService } from "@/services";
import { setAuthToken, clearAuthToken } from "@/services/api";
import toast from "react-hot-toast";

// Auth store state interface
interface AuthState {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (credentials: LoginRequest) => Promise<boolean>;
  register: (userData: RegisterRequest) => Promise<boolean>;
  logout: () => void;
  refreshToken: () => Promise<boolean>;
  getCurrentUser: () => Promise<void>;
  clearError: () => void;
  updateUser: (userData: Partial<User>) => void;
  updateProfile: (profileData: UpdateProfileRequest) => Promise<boolean>;

  // Password reset actions
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (token: string, password: string) => Promise<boolean>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;

  // Utility actions
  checkAuthStatus: () => boolean;
  hasRole: (role: string) => boolean;
  isEmailVerified: () => boolean;
}

// Create the auth store
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login action
      login: async (credentials: LoginRequest): Promise<boolean> => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.login(credentials);
          
          if (response.success && response.data) {
            const { user, token } = response.data;
            
            // Set auth token in API client
            setAuthToken(token);
            
            // Update store state
            set({
              user,
              token,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });

            toast.success(`Welcome back, ${user.name}!`);
            return true;
          } else {
            throw new Error(response.message || "Login failed");
          }
        } catch (error: any) {
          const errorMessage = error.message || "An error occurred during login";
          set({
            isLoading: false,
            error: errorMessage,
            isAuthenticated: false,
            user: null,
            token: null,
          });
          
          toast.error(errorMessage);
          return false;
        }
      },

      // Register action
      register: async (userData: RegisterRequest): Promise<boolean> => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.register(userData);
          
          if (response.success && response.data) {
            const { user, token } = response.data;
            
            // Set auth token in API client
            setAuthToken(token);
            
            // Update store state
            set({
              user,
              token,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });

            toast.success(`Welcome to BlackBox Commerce, ${user.name}!`);
            return true;
          } else {
            throw new Error(response.message || "Registration failed");
          }
        } catch (error: any) {
          const errorMessage = error.message || "An error occurred during registration";
          set({
            isLoading: false,
            error: errorMessage,
            isAuthenticated: false,
            user: null,
            token: null,
          });
          
          toast.error(errorMessage);
          return false;
        }
      },

      // Logout action
      logout: () => {
        // Call logout API (fire and forget)
        authService.logout().catch(() => {
          // Ignore errors, we're logging out anyway
        });

        // Clear auth token from API client
        clearAuthToken();

        // Reset store state
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });

        toast.success("Logged out successfully");
      },

      // Refresh token action
      refreshToken: async (): Promise<boolean> => {
        const { token: currentToken } = get();
        
        if (!currentToken) {
          return false;
        }

        try {
          const response = await authService.refreshToken();
          
          if (response.success && response.data) {
            const { token: newToken } = response.data;
            
            // Set new auth token in API client
            setAuthToken(newToken);
            
            // Update store state
            set({ token: newToken });
            
            return true;
          } else {
            // Refresh failed, logout user
            get().logout();
            return false;
          }
        } catch (error) {
          // Refresh failed, logout user
          get().logout();
          return false;
        }
      },

      // Get current user action
      getCurrentUser: async (): Promise<void> => {
        const { token, isAuthenticated } = get();
        
        if (!token || !isAuthenticated) {
          return;
        }

        set({ isLoading: true });

        try {
          const response = await authService.getCurrentUser();
          
          if (response.success && response.data) {
            set({
              user: response.data,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error(response.message || "Failed to get user data");
          }
        } catch (error: any) {
          set({
            isLoading: false,
            error: error.message || "Failed to get user data",
          });
          
          // If user fetch fails, might be token expired
          get().logout();
        }
      },

      // Clear error action
      clearError: () => {
        set({ error: null });
      },

      // Update user action
      updateUser: (userData: Partial<User>) => {
        const { user } = get();
        
        if (user) {
          set({
            user: { ...user, ...userData },
          });
        }
      },

      // Update profile action
      updateProfile: async (profileData: UpdateProfileRequest): Promise<boolean> => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.updateProfile(profileData);
          
          if (response.success && response.data) {
            // Update user in store
            get().updateUser(response.data);
            set({ isLoading: false });
            return true;
          } else {
            throw new Error(response.message || "Failed to update profile");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to update profile";
          set({
            isLoading: false,
            error: errorMessage,
          });
          
          return false;
        }
      },

      // Forgot password action
      forgotPassword: async (email: string): Promise<boolean> => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.forgotPassword({ email });
          
          if (response.success) {
            set({ isLoading: false });
            toast.success("Password reset email sent. Please check your inbox.");
            return true;
          } else {
            throw new Error(response.message || "Failed to send reset email");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to send reset email";
          set({
            isLoading: false,
            error: errorMessage,
          });
          
          toast.error(errorMessage);
          return false;
        }
      },

      // Reset password action
      resetPassword: async (resetToken: string, password: string): Promise<boolean> => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.resetPassword({ token: resetToken, password });
          
          if (response.success) {
            set({ isLoading: false });
            toast.success("Password reset successfully. Please log in with your new password.");
            return true;
          } else {
            throw new Error(response.message || "Failed to reset password");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to reset password";
          set({
            isLoading: false,
            error: errorMessage,
          });
          
          toast.error(errorMessage);
          return false;
        }
      },

      // Change password action
      changePassword: async (currentPassword: string, newPassword: string): Promise<boolean> => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.changePassword({
            currentPassword,
            newPassword,
          });
          
          if (response.success) {
            set({ isLoading: false });
            toast.success("Password changed successfully");
            return true;
          } else {
            throw new Error(response.message || "Failed to change password");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to change password";
          set({
            isLoading: false,
            error: errorMessage,
          });
          
          toast.error(errorMessage);
          return false;
        }
      },

      // Check auth status utility
      checkAuthStatus: (): boolean => {
        const { token, isAuthenticated } = get();
        return !!(token && isAuthenticated);
      },

      // Check user role utility
      hasRole: (role: string): boolean => {
        const { user } = get();
        return user?.role === role;
      },

      // Check if email is verified
      isEmailVerified: (): boolean => {
        const { user } = get();
        return user?.isEmailVerified || false;
      },
    }),
    {
      name: "auth-storage", // Storage key
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        // Set auth token on rehydration if available
        if (state?.token) {
          setAuthToken(state.token);
        }
      },
    }
  )
);

// Auth hook for easy access
export const useAuth = () => {
  const store = useAuthStore();
  
  return {
    // State
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    error: store.error,
    
    // Actions
    login: store.login,
    register: store.register,
    logout: store.logout,
    refreshToken: store.refreshToken,
    getCurrentUser: store.getCurrentUser,
    clearError: store.clearError,
    updateUser: store.updateUser,
    forgotPassword: store.forgotPassword,
    resetPassword: store.resetPassword,
    changePassword: store.changePassword,
    
    // Utilities
    checkAuthStatus: store.checkAuthStatus,
    hasRole: store.hasRole,
    isEmailVerified: store.isEmailVerified,
    isAdmin: () => store.hasRole("admin"),
    isUser: () => store.hasRole("user"),
  };
};

export default useAuthStore;