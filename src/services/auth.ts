import type { 
  User, 
  LoginRequest, 
  RegisterRequest, 
  ForgotPasswordRequest, 
  ResetPasswordRequest,
  ChangePasswordRequest,
  UpdateProfileRequest,
  ApiResponse 
} from "@/types";
import { api } from "./api";

export const authService = {
  // Register new user
  register: async (data: RegisterRequest): Promise<ApiResponse<{ user: User; token: string }>> => {
    return api.post("/auth/register", data);
  },

  // Login user
  login: async (data: LoginRequest): Promise<ApiResponse<{ user: User; token: string }>> => {
    return api.post("/auth/login", data);
  },

  // Logout user
  logout: async (): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/auth/logout");
  },

  // Get current user profile
  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return api.get("/auth/me");
  },

  // Update user profile
  updateProfile: async (data: UpdateProfileRequest): Promise<ApiResponse<User>> => {
    return api.patch("/auth/profile", data);
  },

  // Refresh auth token
  refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
    return api.post("/auth/refresh");
  },

  // Forgot password
  forgotPassword: async (data: ForgotPasswordRequest): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/auth/forgot-password", data);
  },

  // Reset password
  resetPassword: async (data: ResetPasswordRequest): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/auth/reset-password", data);
  },

  // Change password (authenticated user)
  changePassword: async (data: ChangePasswordRequest): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/auth/change-password", data);
  },

  // Verify email
  verifyEmail: async (token: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/auth/verify-email", { token });
  },

  // Resend email verification
  resendVerification: async (email: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post("/auth/resend-verification", { email });
  },

  // Social login (Google, Facebook, etc.)
  socialLogin: async (provider: string, token: string): Promise<ApiResponse<{ user: User; token: string }>> => {
    return api.post(`/auth/social/${provider}`, { token });
  },

  // Check if email exists
  checkEmail: async (email: string): Promise<ApiResponse<{ exists: boolean }>> => {
    return api.get(`/auth/check-email?email=${encodeURIComponent(email)}`);
  },

  // Validate reset token
  validateResetToken: async (token: string): Promise<ApiResponse<{ valid: boolean }>> => {
    return api.get(`/auth/validate-reset-token?token=${encodeURIComponent(token)}`);
  },
};

export default authService;