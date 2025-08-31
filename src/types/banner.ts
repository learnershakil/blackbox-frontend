import type { BaseEntity, PaginationParams } from "./api";

// Banner Position enum
export type BannerPosition = "hero" | "featured" | "category" | "sidebar" | "footer" | "popup";

// Banner Type enum
export type BannerType = "image" | "video" | "carousel" | "text";

// Banner Target enum
export type BannerTarget = "_self" | "_blank";

// Banner interface
export interface Banner extends BaseEntity {
  title: string;
  description?: string;
  type: BannerType;
  position: BannerPosition;
  
  // Content
  imageUrl?: string;
  videoUrl?: string;
  altText?: string;
  
  // Link
  linkUrl?: string;
  linkText?: string;
  target: BannerTarget;
  
  // Display settings
  isActive: boolean;
  order: number;
  priority?: number;
  
  // Scheduling
  startDate?: string;
  endDate?: string;
  
  // Targeting
  targetAudience?: string[];
  deviceType?: ("desktop" | "mobile" | "tablet")[];
  
  // Styling
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
  customCss?: string;
  
  // Analytics
  impressions?: number;
  clicks?: number;
  clickThroughRate?: number;
  
  // Metadata
  createdBy?: string;
  tags?: string[];
}

// Banner request types
export interface CreateBannerRequest {
  title: string;
  description?: string;
  type: BannerType;
  position: BannerPosition;
  imageUrl?: string;
  videoUrl?: string;
  altText?: string;
  linkUrl?: string;
  linkText?: string;
  target?: BannerTarget;
  isActive?: boolean;
  order?: number;
  priority?: number;
  startDate?: string;
  endDate?: string;
  targetAudience?: string[];
  deviceType?: ("desktop" | "mobile" | "tablet")[];
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
  customCss?: string;
  tags?: string[];
}

export interface UpdateBannerRequest extends Partial<CreateBannerRequest> {}

export interface ReorderBannersRequest {
  bannerOrders: Array<{
    id: string;
    order: number;
  }>;
}

// Banner query parameters
export interface BannerFilters extends PaginationParams {
  position?: BannerPosition;
  type?: BannerType;
  isActive?: boolean;
  search?: string;
  tags?: string[];
  startDate?: string;
  endDate?: string;
}

// Banner analytics
export interface BannerAnalytics {
  totalBanners: number;
  activeBanners: number;
  totalImpressions: number;
  totalClicks: number;
  averageCtr: number;
  
  performanceByPosition: Record<BannerPosition, {
    banners: number;
    impressions: number;
    clicks: number;
    ctr: number;
  }>;
  
  topPerformingBanners: Array<{
    banner: Banner;
    impressions: number;
    clicks: number;
    ctr: number;
  }>;
  
  monthlyTrend: Array<{
    month: string;
    impressions: number;
    clicks: number;
    ctr: number;
  }>;
}

// Banner interaction
export interface BannerInteraction {
  bannerId: string;
  action: "view" | "click";
  timestamp: string;
  userAgent?: string;
  ipAddress?: string;
  userId?: string;
}