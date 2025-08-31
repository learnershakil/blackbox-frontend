import type { 
  Wishlist,
  Product,
  ApiResponse,
  PaginatedResponse
} from "@/types";
import { api } from "./api";

export const wishlistService = {
  // Get user's wishlist
  getWishlist: async (page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    
    const queryString = params.toString();
    return api.get(`/wishlist${queryString ? `?${queryString}` : ""}`);
  },

  // Add product to wishlist
  addToWishlist: async (productId: string): Promise<ApiResponse<Wishlist>> => {
    return api.post("/wishlist", { productId });
  },

  // Remove product from wishlist
  removeFromWishlist: async (productId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/wishlist/${productId}`);
  },

  // Check if product is in wishlist
  isInWishlist: async (productId: string): Promise<ApiResponse<{ inWishlist: boolean }>> => {
    return api.get(`/wishlist/check/${productId}`);
  },

  // Move wishlist item to cart
  moveToCart: async (productId: string, quantity?: number): Promise<ApiResponse<{ message: string }>> => {
    return api.post(`/wishlist/${productId}/move-to-cart`, { quantity: quantity || 1 });
  },

  // Clear entire wishlist
  clearWishlist: async (): Promise<ApiResponse<{ message: string }>> => {
    return api.delete("/wishlist");
  },

  // Get wishlist count
  getWishlistCount: async (): Promise<ApiResponse<{ count: number }>> => {
    return api.get("/wishlist/count");
  },

  // Share wishlist
  shareWishlist: async (): Promise<ApiResponse<{ shareUrl: string; shareCode: string }>> => {
    return api.post("/wishlist/share");
  },

  // Get shared wishlist
  getSharedWishlist: async (shareCode: string): Promise<ApiResponse<{ owner: string; items: Product[] }>> => {
    return api.get(`/wishlist/shared/${shareCode}`);
  },

  // Update wishlist privacy settings
  updatePrivacySettings: async (isPublic: boolean): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/wishlist/privacy", { isPublic });
  },

  // Get wishlist recommendations based on wishlist items
  getRecommendations: async (limit?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/wishlist/recommendations${queryString}`);
  },

  // Toggle product in wishlist (add if not exists, remove if exists)
  toggleWishlist: async (productId: string): Promise<ApiResponse<{ inWishlist: boolean; message: string }>> => {
    return api.post(`/wishlist/toggle`, { productId });
  },

  // Get multiple products wishlist status
  getWishlistStatus: async (productIds: string[]): Promise<ApiResponse<Record<string, boolean>>> => {
    return api.post("/wishlist/status", { productIds });
  },

  // Sync wishlist with local storage (for guest users)
  syncWishlist: async (productIds: string[]): Promise<ApiResponse<{ message: string; syncedCount: number }>> => {
    return api.post("/wishlist/sync", { productIds });
  },

  // Get wishlist statistics
  getWishlistStats: async (): Promise<ApiResponse<{ totalItems: number; averagePrice: number; totalValue: number }>> => {
    return api.get("/wishlist/stats");
  },

  // Create wishlist collection/folder
  createCollection: async (name: string, description?: string): Promise<ApiResponse<{ id: string; name: string; description?: string }>> => {
    return api.post("/wishlist/collections", { name, description });
  },

  // Get wishlist collections
  getCollections: async (): Promise<ApiResponse<Array<{ id: string; name: string; description?: string; itemCount: number }>>> => {
    return api.get("/wishlist/collections");
  },

  // Add item to collection
  addToCollection: async (productId: string, collectionId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post(`/wishlist/collections/${collectionId}/items`, { productId });
  },

  // Remove item from collection
  removeFromCollection: async (productId: string, collectionId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/wishlist/collections/${collectionId}/items/${productId}`);
  },

  // Get collection items
  getCollectionItems: async (collectionId: string, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    
    const queryString = params.toString();
    return api.get(`/wishlist/collections/${collectionId}/items${queryString ? `?${queryString}` : ""}`);
  },

  // Update collection
  updateCollection: async (collectionId: string, data: { name?: string; description?: string }): Promise<ApiResponse<{ message: string }>> => {
    return api.patch(`/wishlist/collections/${collectionId}`, data);
  },

  // Delete collection
  deleteCollection: async (collectionId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/wishlist/collections/${collectionId}`);
  },
};

export default wishlistService;