import type { 
  Product, 
  ProductFilters, 
  ApiResponse, 
  PaginatedResponse,
  Review,
  Category
} from "@/types";
import { api } from "./api";

export const productsService = {
  // Get all products with filters and pagination
  getProducts: async (filters?: ProductFilters): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          if (Array.isArray(value)) {
            value.forEach(item => params.append(key, item.toString()));
          } else {
            params.append(key, value.toString());
          }
        }
      });
    }

    const queryString = params.toString();
    return api.get(`/products${queryString ? `?${queryString}` : ""}`);
  },

  // Get single product by ID
  getProduct: async (id: string): Promise<ApiResponse<Product>> => {
    return api.get(`/products/${id}`);
  },

  // Get product by slug
  getProductBySlug: async (slug: string): Promise<ApiResponse<Product>> => {
    return api.get(`/products/slug/${slug}`);
  },

  // Get featured products
  getFeaturedProducts: async (limit?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/products/featured${queryString}`);
  },

  // Get products on sale
  getSaleProducts: async (limit?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/products/sale${queryString}`);
  },

  // Get new arrivals
  getNewArrivals: async (limit?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/products/new-arrivals${queryString}`);
  },

  // Get best sellers
  getBestSellers: async (limit?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/products/best-sellers${queryString}`);
  },

  // Get related products
  getRelatedProducts: async (productId: string, limit?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/products/${productId}/related${queryString}`);
  },

  // Search products
  searchProducts: async (query: string, filters?: ProductFilters): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams({ q: query });
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          if (Array.isArray(value)) {
            value.forEach(item => params.append(key, item.toString()));
          } else {
            params.append(key, value.toString());
          }
        }
      });
    }

    return api.get(`/products/search?${params.toString()}`);
  },

  // Get products by category
  getProductsByCategory: async (categoryId: string, filters?: ProductFilters): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          if (Array.isArray(value)) {
            value.forEach(item => params.append(key, item.toString()));
          } else {
            params.append(key, value.toString());
          }
        }
      });
    }

    const queryString = params.toString();
    return api.get(`/products/category/${categoryId}${queryString ? `?${queryString}` : ""}`);
  },

  // Get products by brand
  getProductsByBrand: async (brand: string, filters?: ProductFilters): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams({ brand });
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          if (Array.isArray(value)) {
            value.forEach(item => params.append(key, item.toString()));
          } else {
            params.append(key, value.toString());
          }
        }
      });
    }

    return api.get(`/products/brand?${params.toString()}`);
  },

  // Get product reviews
  getProductReviews: async (productId: string, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Review>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    
    const queryString = params.toString();
    return api.get(`/products/${productId}/reviews${queryString ? `?${queryString}` : ""}`);
  },

  // Get product categories
  getCategories: async (): Promise<ApiResponse<Category[]>> => {
    return api.get("/categories");
  },

  // Get category by ID
  getCategory: async (id: string): Promise<ApiResponse<Category>> => {
    return api.get(`/categories/${id}`);
  },

  // Get brands
  getBrands: async (): Promise<ApiResponse<string[]>> => {
    return api.get("/products/brands");
  },

  // Get price range for filters
  getPriceRange: async (categoryId?: string): Promise<ApiResponse<{ min: number; max: number }>> => {
    const queryString = categoryId ? `?categoryId=${categoryId}` : "";
    return api.get(`/products/price-range${queryString}`);
  },

  // Get product attributes for filters
  getProductAttributes: async (categoryId?: string): Promise<ApiResponse<Record<string, string[]>>> => {
    const queryString = categoryId ? `?categoryId=${categoryId}` : "";
    return api.get(`/products/attributes${queryString}`);
  },

  // Create product review (authenticated)
  createReview: async (productId: string, reviewData: { rating: number; comment: string }): Promise<ApiResponse<Review>> => {
    return api.post(`/products/${productId}/reviews`, reviewData);
  },

  // Update product review (authenticated)
  updateReview: async (productId: string, reviewId: string, reviewData: { rating: number; comment: string }): Promise<ApiResponse<Review>> => {
    return api.put(`/products/${productId}/reviews/${reviewId}`, reviewData);
  },

  // Delete product review (authenticated)
  deleteReview: async (productId: string, reviewId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/products/${productId}/reviews/${reviewId}`);
  },

  // Check if user can review product (authenticated)
  canReviewProduct: async (productId: string): Promise<ApiResponse<{ canReview: boolean; reason?: string }>> => {
    return api.get(`/products/${productId}/can-review`);
  },
};

export default productsService;