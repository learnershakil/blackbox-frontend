import type { 
  User,
  Product,
  Order,
  Category,
  Banner,
  Coupon,
  AdminDashboardStats,
  CreateProductRequest,
  UpdateProductRequest,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  CreateBannerRequest,
  UpdateBannerRequest,
  CreateCouponRequest,
  UpdateCouponRequest,
  UpdateUserRoleRequest,
  ApiResponse,
  PaginatedResponse,
  OrderStatus
} from "@/types";
import { api } from "./api";

export const adminService = {
  // Dashboard & Analytics
  getDashboardStats: async (): Promise<ApiResponse<AdminDashboardStats>> => {
    return api.get("/admin/dashboard/stats");
  },

  getSalesAnalytics: async (period: "7d" | "30d" | "90d" | "1y"): Promise<ApiResponse<{ sales: Array<{ date: string; revenue: number; orders: number }> }>> => {
    return api.get(`/admin/analytics/sales?period=${period}`);
  },

  getTopProducts: async (limit?: number): Promise<ApiResponse<Array<{ product: Product; sales: number; revenue: number }>>> => {
    const queryString = limit ? `?limit=${limit}` : "";
    return api.get(`/admin/analytics/top-products${queryString}`);
  },

  // User Management
  getUsers: async (page?: number, limit?: number, role?: string, status?: string): Promise<ApiResponse<PaginatedResponse<User>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    if (role) params.append("role", role);
    if (status) params.append("status", status);
    
    const queryString = params.toString();
    return api.get(`/admin/users${queryString ? `?${queryString}` : ""}`);
  },

  getUser: async (userId: string): Promise<ApiResponse<User>> => {
    return api.get(`/admin/users/${userId}`);
  },

  updateUserRole: async (userId: string, data: UpdateUserRoleRequest): Promise<ApiResponse<User>> => {
    return api.patch(`/admin/users/${userId}/role`, data);
  },

  banUser: async (userId: string, reason?: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post(`/admin/users/${userId}/ban`, { reason });
  },

  unbanUser: async (userId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.post(`/admin/users/${userId}/unban`);
  },

  deleteUser: async (userId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/admin/users/${userId}`);
  },

  // Product Management
  getProducts: async (page?: number, limit?: number, category?: string, status?: string): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    if (category) params.append("category", category);
    if (status) params.append("status", status);
    
    const queryString = params.toString();
    return api.get(`/admin/products${queryString ? `?${queryString}` : ""}`);
  },

  getProduct: async (productId: string): Promise<ApiResponse<Product>> => {
    return api.get(`/admin/products/${productId}`);
  },

  createProduct: async (data: CreateProductRequest): Promise<ApiResponse<Product>> => {
    return api.post("/admin/products", data);
  },

  updateProduct: async (productId: string, data: UpdateProductRequest): Promise<ApiResponse<Product>> => {
    return api.patch(`/admin/products/${productId}`, data);
  },

  deleteProduct: async (productId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/admin/products/${productId}`);
  },

  toggleProductStatus: async (productId: string): Promise<ApiResponse<Product>> => {
    return api.patch(`/admin/products/${productId}/toggle-status`);
  },

  bulkDeleteProducts: async (productIds: string[]): Promise<ApiResponse<{ deletedCount: number }>> => {
    return api.delete("/admin/products/bulk", { data: { productIds } });
  },

  // Category Management
  getCategories: async (): Promise<ApiResponse<Category[]>> => {
    return api.get("/admin/categories");
  },

  getCategory: async (categoryId: string): Promise<ApiResponse<Category>> => {
    return api.get(`/admin/categories/${categoryId}`);
  },

  createCategory: async (data: CreateCategoryRequest): Promise<ApiResponse<Category>> => {
    return api.post("/admin/categories", data);
  },

  updateCategory: async (categoryId: string, data: UpdateCategoryRequest): Promise<ApiResponse<Category>> => {
    return api.patch(`/admin/categories/${categoryId}`, data);
  },

  deleteCategory: async (categoryId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/admin/categories/${categoryId}`);
  },

  // Order Management
  getOrders: async (page?: number, limit?: number, status?: OrderStatus, dateFrom?: string, dateTo?: string): Promise<ApiResponse<PaginatedResponse<Order>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    if (status) params.append("status", status);
    if (dateFrom) params.append("dateFrom", dateFrom);
    if (dateTo) params.append("dateTo", dateTo);
    
    const queryString = params.toString();
    return api.get(`/admin/orders${queryString ? `?${queryString}` : ""}`);
  },

  getOrder: async (orderId: string): Promise<ApiResponse<Order>> => {
    return api.get(`/admin/orders/${orderId}`);
  },

  updateOrderStatus: async (orderId: string, status: OrderStatus, note?: string): Promise<ApiResponse<Order>> => {
    return api.patch(`/admin/orders/${orderId}/status`, { status, note });
  },

  processRefund: async (orderId: string, amount?: number, reason?: string): Promise<ApiResponse<{ message: string; refundId: string }>> => {
    return api.post(`/admin/orders/${orderId}/refund`, { amount, reason });
  },

  // Banner Management
  getBanners: async (): Promise<ApiResponse<Banner[]>> => {
    return api.get("/admin/banners");
  },

  getBanner: async (bannerId: string): Promise<ApiResponse<Banner>> => {
    return api.get(`/admin/banners/${bannerId}`);
  },

  createBanner: async (data: CreateBannerRequest): Promise<ApiResponse<Banner>> => {
    return api.post("/admin/banners", data);
  },

  updateBanner: async (bannerId: string, data: UpdateBannerRequest): Promise<ApiResponse<Banner>> => {
    return api.patch(`/admin/banners/${bannerId}`, data);
  },

  deleteBanner: async (bannerId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/admin/banners/${bannerId}`);
  },

  toggleBannerStatus: async (bannerId: string): Promise<ApiResponse<Banner>> => {
    return api.patch(`/admin/banners/${bannerId}/toggle-status`);
  },

  // Coupon Management
  getCoupons: async (page?: number, limit?: number, status?: string): Promise<ApiResponse<PaginatedResponse<Coupon>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    if (status) params.append("status", status);
    
    const queryString = params.toString();
    return api.get(`/admin/coupons${queryString ? `?${queryString}` : ""}`);
  },

  getCoupon: async (couponId: string): Promise<ApiResponse<Coupon>> => {
    return api.get(`/admin/coupons/${couponId}`);
  },

  createCoupon: async (data: CreateCouponRequest): Promise<ApiResponse<Coupon>> => {
    return api.post("/admin/coupons", data);
  },

  updateCoupon: async (couponId: string, data: UpdateCouponRequest): Promise<ApiResponse<Coupon>> => {
    return api.patch(`/admin/coupons/${couponId}`, data);
  },

  deleteCoupon: async (couponId: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/admin/coupons/${couponId}`);
  },

  toggleCouponStatus: async (couponId: string): Promise<ApiResponse<Coupon>> => {
    return api.patch(`/admin/coupons/${couponId}/toggle-status`);
  },

  // File Management
  uploadFile: async (file: File, folder?: string): Promise<ApiResponse<{ url: string; filename: string; size: number }>> => {
    const formData = new FormData();
    formData.append("file", file);
    if (folder) formData.append("folder", folder);
    
    return api.post("/admin/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  deleteFile: async (filename: string): Promise<ApiResponse<{ message: string }>> => {
    return api.delete(`/admin/files/${encodeURIComponent(filename)}`);
  },

  // System Settings
  getSettings: async (): Promise<ApiResponse<Record<string, any>>> => {
    return api.get("/admin/settings");
  },

  updateSettings: async (settings: Record<string, any>): Promise<ApiResponse<{ message: string }>> => {
    return api.patch("/admin/settings", settings);
  },

  // Reports
  generateSalesReport: async (startDate: string, endDate: string, format: "pdf" | "csv"): Promise<ApiResponse<{ reportUrl: string }>> => {
    return api.post("/admin/reports/sales", {
      startDate,
      endDate,
      format,
    });
  },

  generateProductReport: async (format: "pdf" | "csv"): Promise<ApiResponse<{ reportUrl: string }>> => {
    return api.post("/admin/reports/products", { format });
  },

  generateUserReport: async (format: "pdf" | "csv"): Promise<ApiResponse<{ reportUrl: string }>> => {
    return api.post("/admin/reports/users", { format });
  },

  // Inventory Management
  updateInventory: async (productId: string, quantity: number, operation: "set" | "add" | "subtract"): Promise<ApiResponse<{ message: string; newQuantity: number }>> => {
    return api.patch(`/admin/inventory/${productId}`, { quantity, operation });
  },

  getLowStockProducts: async (threshold?: number): Promise<ApiResponse<Product[]>> => {
    const queryString = threshold ? `?threshold=${threshold}` : "";
    return api.get(`/admin/inventory/low-stock${queryString}`);
  },

  getInventoryHistory: async (productId: string, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<{ operation: string; quantity: number; previousQuantity: number; timestamp: string; reason?: string }>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    
    const queryString = params.toString();
    return api.get(`/admin/inventory/${productId}/history${queryString ? `?${queryString}` : ""}`);
  },
};

export default adminService;