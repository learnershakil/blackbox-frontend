import type { BaseEntity, PaginationParams } from "./api";
import type { User } from "./auth";
import type { Product } from "./product";

// Review interface
export interface Review extends BaseEntity {
  user: User | string;
  product: Product | string;
  rating: number; // 1-5
  title: string;
  comment: string;
  isVerifiedPurchase?: boolean;
  isApproved?: boolean;
  helpfulCount?: number;
  isHelpful?: boolean; // For current user
  images?: string[];
  response?: {
    text: string;
    respondedBy: string;
    respondedAt: string;
  };
}

// Review request types
export interface CreateReviewRequest {
  productId: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
}

export interface UpdateReviewRequest {
  rating?: number;
  title?: string;
  comment?: string;
  images?: string[];
}

export interface ModerateReviewRequest {
  action: "approve" | "reject";
  reason?: string;
}

export interface ReviewResponseRequest {
  text: string;
}

// Review query parameters
export interface ReviewFilters extends PaginationParams {
  productId?: string;
  userId?: string;
  rating?: number;
  isApproved?: boolean;
  isVerifiedPurchase?: boolean;
  search?: string;
  sortBy?: "newest" | "oldest" | "rating_high" | "rating_low" | "helpful";
}

// Review statistics
export interface ReviewStats {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

// Helpful response
export interface ReviewHelpfulResponse {
  helpfulCount: number;
  isHelpful: boolean;
}