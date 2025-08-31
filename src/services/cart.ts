import type { 
  Cart, 
  CartItem, 
  ApiResponse 
} from "@/types";
import { api } from "./api";

export const cartService = {
  // Get user's cart
  getCart: async (): Promise<ApiResponse<Cart>> => {
    return api.get("/cart");
  },

  // Add item to cart
  addToCart: async (productId: string, quantity: number = 1, variant?: string): Promise<ApiResponse<Cart>> => {
    return api.post("/cart/items", {
      productId,
      quantity,
      variant,
    });
  },

  // Update cart item quantity
  updateCartItem: async (itemId: string, quantity: number): Promise<ApiResponse<Cart>> => {
    return api.put(`/cart/items/${itemId}`, { quantity });
  },

  // Remove item from cart
  removeFromCart: async (itemId: string): Promise<ApiResponse<Cart>> => {
    return api.delete(`/cart/items/${itemId}`);
  },

  // Clear entire cart
  clearCart: async (): Promise<ApiResponse<{ message: string }>> => {
    return api.delete("/cart");
  },

  // Apply coupon to cart
  applyCoupon: async (couponCode: string): Promise<ApiResponse<Cart>> => {
    return api.post("/cart/coupon", { couponCode });
  },

  // Remove coupon from cart
  removeCoupon: async (): Promise<ApiResponse<Cart>> => {
    return api.delete("/cart/coupon");
  },

  // Get cart total
  getCartTotal: async (): Promise<ApiResponse<{ total: number; subtotal: number; discount: number; tax: number }>> => {
    return api.get("/cart/total");
  },

  // Sync cart with local storage (for guest users)
  syncCart: async (cartItems: CartItem[]): Promise<ApiResponse<Cart>> => {
    return api.post("/cart/sync", { items: cartItems });
  },

  // Move item to wishlist
  moveToWishlist: async (itemId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post(`/cart/items/${itemId}/move-to-wishlist`);
  },

  // Save for later
  saveForLater: async (itemId: string): Promise<ApiResponse<Cart>> => {
    return api.post(`/cart/items/${itemId}/save-for-later`);
  },

  // Move from saved to cart
  moveToCart: async (itemId: string): Promise<ApiResponse<Cart>> => {
    return api.post(`/cart/items/${itemId}/move-to-cart`);
  },

  // Get saved for later items
  getSavedItems: async (): Promise<ApiResponse<CartItem[]>> => {
    return api.get("/cart/saved-items");
  },

  // Remove saved item
  removeSavedItem: async (itemId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/cart/saved-items/${itemId}`);
  },

  // Validate cart before checkout
  validateCart: async (): Promise<ApiResponse<{ valid: boolean; issues?: string[] }>> => {
    return api.get("/cart/validate");
  },

  // Get shipping options for cart
  getShippingOptions: async (addressId?: string): Promise<ApiResponse<Array<{ id: string; name: string; price: number; estimatedDays: number }>>> => {
    const queryString = addressId ? `?addressId=${addressId}` : "";
    return api.get(`/cart/shipping-options${queryString}`);
  },

  // Calculate shipping cost
  calculateShipping: async (shippingOptionId: string, addressId: string): Promise<ApiResponse<{ cost: number; total: number }>> => {
    return api.post("/cart/calculate-shipping", {
      shippingOptionId,
      addressId,
    });
  },

  // Get available payment methods
  getPaymentMethods: async (): Promise<ApiResponse<Array<{ id: string; name: string; type: string; enabled: boolean }>>> => {
    return api.get("/cart/payment-methods");
  },
};

export default cartService;