// Common types
export interface BaseEntity {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface PaginationMeta {
  page: number;
  currentPage: number;
  totalPages: number;
  totalProducts?: number;
  totalItems?: number;
  limit: number;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<{
  items?: T[];
  products?: T[];
  orders?: T[];
  users?: T[];
  reviews?: T[];
  categories?: T[];
  coupons?: T[];
  banners?: T[];
  pagination: PaginationMeta;
}> {}

export interface ApiError {
  success: false;
  message: string;
  error?: string;
  statusCode?: number;
}

// Query and Filter types
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface SortParams {
  sort?: string; // e.g., "createdAt", "-price"
}

export interface SearchParams {
  search?: string;
  q?: string;
}