import type { 
  User, 
  Address,
  UpdateProfileRequest,
  ApiResponse,
  PaginatedResponse
} from "@/types";
import { api } from "./api";

export const usersService = {
  // Get current user profile
  getProfile: async (): Promise<ApiResponse<User>> => {
    return api.get("/users/profile");
  },

  // Update user profile
  updateProfile: async (data: UpdateProfileRequest): Promise<ApiResponse<User>> => {
    return api.patch("/users/profile", data);
  },

  // Upload profile avatar
  uploadAvatar: async (file: File): Promise<ApiResponse<{ avatarUrl: string }>> => {
    const formData = new FormData();
    formData.append("avatar", file);
    
    return api.post("/users/avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Delete profile avatar
  deleteAvatar: async (): Promise<ApiResponse<{ message: string }>> => {
    return api.delete("/users/avatar");
  },

  // Get user addresses
  getAddresses: async (): Promise<ApiResponse<Address[]>> => {
    return api.get("/users/addresses");
  },

  // Add new address
  addAddress: async (address: Omit<Address, "_id" | "createdAt" | "updatedAt">): Promise<ApiResponse<Address>> => {
    return api.post("/users/addresses", address);
  },

  // Update address
  updateAddress: async (addressId: string, address: Partial<Address>): Promise<ApiResponse<Address>> => {
    return api.patch(`/users/addresses/${addressId}`, address);
  },

  // Delete address
  deleteAddress: async (addressId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/users/addresses/${addressId}`);
  },

  // Set default address
  setDefaultAddress: async (addressId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.patch(`/users/addresses/${addressId}/default`);
  },

  // Get user preferences
  getPreferences: async (): Promise<ApiResponse<{ emailNotifications: boolean; smsNotifications: boolean; newsletter: boolean; language: string; currency: string }>> => {
    return api.get("/users/preferences");
  },

  // Update user preferences
  updatePreferences: async (preferences: { emailNotifications?: boolean; smsNotifications?: boolean; newsletter?: boolean; language?: string; currency?: string }): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/users/preferences", preferences);
  },

  // Deactivate account
  deactivateAccount: async (password: string, reason?: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/users/deactivate", { password, reason });
  },

  // Reactivate account
  reactivateAccount: async (token: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/users/reactivate", { token });
  },

  // Delete account permanently
  deleteAccount: async (password: string, confirmText: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete("/users/account", { data: { password, confirmText } });
  },

  // Get account security info
  getSecurityInfo: async (): Promise<ApiResponse<{ twoFactorEnabled: boolean; lastPasswordChange: string; activeSessions: number; loginAttempts: number }>> => {
    return api.get("/users/security");
  },

  // Enable two-factor authentication
  enableTwoFactor: async (): Promise<ApiResponse<{ qrCode: string; backupCodes: string[] }>> => {
    return api.post("/users/2fa/enable");
  },

  // Verify and activate two-factor authentication
  verifyTwoFactor: async (code: string): Promise<ApiResponse<{ message: string; backupCodes: string[] }>> => {
    return api.post("/users/2fa/verify", { code });
  },

  // Disable two-factor authentication
  disableTwoFactor: async (password: string, code: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/users/2fa/disable", { password, code });
  },

  // Get active sessions
  getActiveSessions: async (): Promise<ApiResponse<Array<{ id: string; device: string; location: string; lastActive: string; current: boolean }>>> => {
    return api.get("/users/sessions");
  },

  // Revoke session
  revokeSession: async (sessionId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/users/sessions/${sessionId}`);
  },

  // Revoke all sessions except current
  revokeAllSessions: async (): Promise<ApiResponse<{ message: string; revokedCount: number }>> => {
    return api.delete("/users/sessions");
  },

  // Get login history
  getLoginHistory: async (page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<{ timestamp: string; device: string; location: string; ipAddress: string; success: boolean }>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    
    const queryString = params.toString();
    return api.get(`/users/login-history${queryString ? `?${queryString}` : ""}`);
  },

  // Export user data (GDPR compliance)
  exportData: async (): Promise<ApiResponse<{ downloadUrl: string; expiresAt: string }>> => {
    return api.post("/users/export-data");
  },

  // Download exported data
  downloadData: async (token: string): Promise<Blob> => {
    const response = await api.get(`/users/export-data/download?token=${token}`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Update email address
  updateEmail: async (newEmail: string, password: string): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/users/email", { newEmail, password });
  },

  // Verify new email address
  verifyNewEmail: async (token: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/users/verify-new-email", { token });
  },

  // Update phone number
  updatePhone: async (phoneNumber: string, password: string): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/users/phone", { phoneNumber, password });
  },

  // Verify phone number
  verifyPhone: async (code: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/users/verify-phone", { code });
  },

  // Get notification settings
  getNotificationSettings: async (): Promise<ApiResponse<{ orderUpdates: boolean; promotions: boolean; newsletter: boolean; reviews: boolean; wishlist: boolean }>> => {
    return api.get("/users/notification-settings");
  },

  // Update notification settings
  updateNotificationSettings: async (settings: { orderUpdates?: boolean; promotions?: boolean; newsletter?: boolean; reviews?: boolean; wishlist?: boolean }): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/users/notification-settings", settings);
  },

  // Get user statistics
  getUserStats: async (): Promise<ApiResponse<{ totalOrders: number; totalSpent: number; wishlistItems: number; reviewsWritten: number; memberSince: string; loyaltyPoints: number }>> => {
    return api.get("/users/stats");
  },

  // Get loyalty points history
  getLoyaltyHistory: async (page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<{ type: string; points: number; description: string; date: string; orderId?: string }>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    
    const queryString = params.toString();
    return api.get(`/users/loyalty-history${queryString ? `?${queryString}` : ""}`);
  },

  // Redeem loyalty points
  redeemPoints: async (points: number, type: string): Promise<ApiResponse<{ message: string; couponCode?: string }>> => {
    return api.post("/users/redeem-points", { points, type });
  },
};

export default usersService;