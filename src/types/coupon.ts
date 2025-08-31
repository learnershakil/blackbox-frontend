import type { BaseEntity, PaginationParams } from "./api";

// Coupon Type enum
export type CouponType = "percentage" | "fixed" | "free_shipping";

// Coupon Status enum
export type CouponStatus = "active" | "inactive" | "expired" | "used_up";

// Coupon Usage Restriction
export interface CouponRestrictions {
  minOrderValue?: number;
  maxOrderValue?: number;
  applicableCategories?: string[];
  applicableProducts?: string[];
  excludedCategories?: string[];
  excludedProducts?: string[];
  firstTimeUser?: boolean;
  limitPerUser?: number;
}

// Coupon interface
export interface Coupon extends BaseEntity {
  code: string;
  name: string;
  description?: string;
  type: CouponType;
  value: number; // percentage or fixed amount
  
  // Usage limits
  maxUses?: number;
  usedCount: number;
  maxUsesPerUser?: number;
  
  // Date restrictions
  startDate: string;
  endDate: string;
  
  // Restrictions
  restrictions?: CouponRestrictions;
  
  // Status
  isActive: boolean;
  status: CouponStatus;
  
  // Metadata
  createdBy?: string;
  lastUsedAt?: string;
}

// Coupon request types
export interface CreateCouponRequest {
  code: string;
  name: string;
  description?: string;
  type: CouponType;
  value: number;
  maxUses?: number;
  maxUsesPerUser?: number;
  startDate: string;
  endDate: string;
  restrictions?: CouponRestrictions;
  isActive?: boolean;
}

export interface UpdateCouponRequest extends Partial<CreateCouponRequest> {}

export interface ValidateCouponRequest {
  code: string;
  cartTotal: number;
  productIds: string[];
  userId?: string;
}

// Coupon validation response
export interface CouponValidationResponse {
  coupon: Coupon;
  discountAmount: number;
  finalTotal: number;
  isValid: boolean;
  message?: string;
}

// Coupon query parameters
export interface CouponFilters extends PaginationParams {
  status?: CouponStatus;
  type?: CouponType;
  isActive?: boolean;
  search?: string;
  startDate?: string;
  endDate?: string;
}

// Coupon statistics
export interface CouponStats {
  totalCoupons: number;
  activeCoupons: number;
  expiredCoupons: number;
  totalUsages: number;
  totalDiscountGiven: number;
  topCoupons: Array<{
    coupon: Coupon;
    usageCount: number;
    discountGiven: number;
  }>;
  monthlyTrend: Array<{
    month: string;
    usages: number;
    discountGiven: number;
  }>;
}

// Individual coupon statistics
export interface IndividualCouponStats {
  coupon: Coupon;
  statistics: {
    totalUsages: number;
    uniqueUsers: number;
    totalDiscountGiven: number;
    averageOrderValue: number;
    conversionRate: number;
  };
  monthlyTrend: Array<{
    month: string;
    usages: number;
    discountGiven: number;
    uniqueUsers: number;
  }>;
}