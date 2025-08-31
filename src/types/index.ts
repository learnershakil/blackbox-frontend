// Re-export all types for easy importing
export * from "./api";
export * from "./auth";
export * from "./product";
export * from "./cart";
export * from "./order";
export * from "./review";
export * from "./coupon";
export * from "./banner";
export * from "./admin";
export * from "./common";
export * from "./payment";

// Commonly used type combinations
export type { User, Address } from "./auth";
export type { Product, Category } from "./product";
export type { Cart, Wishlist } from "./cart";
export type { Order } from "./order";
export type { Review } from "./review";
export type { Coupon } from "./coupon";
export type { Banner } from "./banner";

export type {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
} from "./order";

export type {
  UserRole,
} from "./auth";

export type {
  CouponType,
} from "./coupon";

export type {
  BannerPosition,
  BannerType,
} from "./banner";

export type {
  ApiResponse,
  PaginatedResponse,
  ApiError,
  PaginationMeta,
} from "./api";