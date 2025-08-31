import type { BaseEntity } from "./api";

// User Role enum
export type UserRole = "user" | "admin";

// User interface
export interface User extends BaseEntity {
  name: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  isActive?: boolean;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  bio?: string;
  addresses?: Address[];
  wishlist?: string[]; // Product IDs
  cart?: string[]; // Product IDs
}

// Address interface
export interface Address extends BaseEntity {
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

// Auth request types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  avatar?: string;
  dateOfBirth?: string;
  bio?: string;
}

// Auth response types
export interface AuthResponse {
  user: User;
  token: string;
}

export interface ProfileResponse {
  user: User;
}

// Address request types
export interface CreateAddressRequest {
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface UpdateAddressRequest extends Partial<CreateAddressRequest> {}

// User stats for admin
export interface UserStats {
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderDate?: string;
}