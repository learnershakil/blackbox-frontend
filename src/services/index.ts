// API Client
export { api, apiClient, setAuthToken, clearAuthToken, getAuthToken, uploadFile, healthCheck } from "./api";

// Service Modules
import authService from "./auth";
import productsService from "./products";
import cartService from "./cart";
import ordersService from "./orders";
import wishlistService from "./wishlist";
import usersService from "./users";
import adminService from "./admin";

export { authService, productsService, cartService, ordersService, wishlistService, usersService, adminService };

// Re-export for convenience
export const services = {
  auth: authService,
  products: productsService,
  cart: cartService,
  orders: ordersService,
  wishlist: wishlistService,
  users: usersService,
  admin: adminService,
} as const;

export default services;